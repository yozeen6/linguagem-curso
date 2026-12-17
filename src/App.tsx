import { useEffect, useMemo, useRef, useState, type CSSProperties, type FormEvent } from 'react'
import {
  BarChart3, BookOpen, Check, ChevronDown, ChevronLeft, ChevronRight,
  CircleHelp, Flame, Globe2, GraduationCap, Headphones, Home, Languages,
  LogIn, LogOut, Menu, MessageCircle, RotateCcw, Settings, ShieldCheck,
  Sparkles, Target, Trophy, X, Zap,
} from 'lucide-react'
import { demoLessonIds, languages, levels, type Question } from './content'
import { createPlacementSession, type CefrLevel, type PlacementQuestion } from './placementContent'
import { supabase } from './lib/supabase'
import './placement.css'
import { completedStageIds, createPracticeSession, learningStageId, learningStages, nextLearningStage, trackStartLevel, type LearningTrack } from './learningContent'

type Page = 'onboarding' | 'home' | 'courses' | 'lesson' | 'placement' | 'result' | 'reviews' | 'profile'
type StudyDay = { date: string; minutes: number }
type SavedStats = { xp: number; completed: number; completedLessonIds: string[]; learningTrack: LearningTrack; goal: number; lastStudyDate: string | null; history: StudyDay[]; daysStudied: number; studyMinutesToday: number; languageProgress: Record<string, number> }
const emptyStats: SavedStats = { xp: 0, completed: 0, completedLessonIds: [], learningTrack: 'beginner', goal: 15, lastStudyDate: null, history: [], daysStudied: 0, studyMinutesToday: 0, languageProgress: {} }

function getLanguageProgress(completedLessonIds: string[], learningTrack: LearningTrack) {
  const startLevel = trackStartLevel[learningTrack]
  const stages = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].slice(['A1', 'A2', 'B1', 'B2', 'C1', 'C2'].indexOf(startLevel))
  return Object.fromEntries(Object.keys(demoLessonIds).map((code) => {
    const done = stages.filter((level) => completedLessonIds.includes(learningStageId(code, level as CefrLevel))).length
    return [code, Math.round(done / stages.length * 100)]
  }))
}

function readStats(): SavedStats {
  try {
    const saved = JSON.parse(localStorage.getItem('lingua-stats') || '{}') as Partial<SavedStats>
    const history = Array.isArray(saved.history) ? saved.history.filter((item): item is StudyDay => !!item && typeof item === 'object' && 'date' in item && 'minutes' in item) : []
    // Migrate legacy per-attempt progress into one completion per known lesson.
    const legacyLessonIds = Object.entries(demoLessonIds)
      .filter(([code]) => Number(saved.languageProgress?.[code]) > 0)
      .map(([, lessonId]) => lessonId)
    const learningTrack = ['beginner', 'intermediate', 'advanced'].includes(String(saved.learningTrack)) ? saved.learningTrack as LearningTrack : 'beginner'
    const validStageIds = Object.keys(demoLessonIds).flatMap((code) => completedStageIds(code))
    const completedLessonIds = [...new Set([
      ...(Array.isArray(saved.completedLessonIds) ? saved.completedLessonIds.filter((id): id is string => typeof id === 'string' && validStageIds.includes(id)) : []),
      ...legacyLessonIds,
    ])]
    return { ...emptyStats, ...saved, learningTrack, completedLessonIds, completed: completedLessonIds.length, history, languageProgress: getLanguageProgress(completedLessonIds, learningTrack), studyMinutesToday: saved.lastStudyDate === new Date().toISOString().slice(0, 10) ? saved.studyMinutesToday || 0 : 0 }
  }
  catch { return emptyStats }
}

export default function App() {
  const [hasOnboarded, setHasOnboarded] = useState(() => localStorage.getItem('lingua-onboarding-complete') === 'true')
  const [page, setPage] = useState<Page>(() => localStorage.getItem('lingua-onboarding-complete') === 'true' ? 'home' : 'onboarding')
  const [mobileNav, setMobileNav] = useState(false)
  const [language, setLanguage] = useState(() => languages.find((item) => item.code === localStorage.getItem('lingua-language')) || languages[0])
  const [stats, setStats] = useState(readStats)
  const [authUser, setAuthUser] = useState<{ id: string; email?: string } | null>(null)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login')
  const [authBusy, setAuthBusy] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [dbLanguages, setDbLanguages] = useState(false)
  const [lessonQuiz, setLessonQuiz] = useState<Question[]>([])
  const [currentLessonId, setCurrentLessonId] = useState('')
  const [currentLessonLevel, setCurrentLessonLevel] = useState<CefrLevel>('A1')
  const [currentLessonStep, setCurrentLessonStep] = useState(1)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState('')
  const [answered, setAnswered] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const lessonCompletionInFlight = useRef(false)
  const [placementAnswers, setPlacementAnswers] = useState<string[]>([])
  const [placementQuestions, setPlacementQuestions] = useState<PlacementQuestion[]>([])
  const [placementLanguageCode, setPlacementLanguageCode] = useState(language.code)
  const [placementScore, setPlacementScore] = useState<number | null>(null)
  const [placementLevel, setPlacementLevel] = useState<CefrLevel>('A1')
  const [notice, setNotice] = useState('')

  const currentQuestion = lessonQuiz[questionIndex]
  const languageProgress = useMemo(() => Math.min(100, stats.languageProgress[language.code] || 0), [stats.languageProgress, language.code])

  useEffect(() => {
    localStorage.setItem('lingua-stats', JSON.stringify(stats))
  }, [stats])

  useEffect(() => {
    if (!supabase) return
    supabase.from('languages').select('code').eq('is_active', true).then(({ data, error }) => {
      if (!error && data?.length === 4) setDbLanguages(true)
    })
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setAuthUser({ id: data.user.id, email: data.user.email })
    })
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setAuthUser(session?.user ? { id: session.user.id, email: session.user.email } : null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  useEffect(() => {
    if (!supabase || !authUser) return
    let cancelled = false
    supabase.from('lesson_progress').select('lesson_id,score').eq('user_id', authUser.id).eq('status', 'completed').then(({ data }) => {
      if (cancelled || !data) return
      const knownStageIds = Object.keys(demoLessonIds).flatMap((code) => completedStageIds(code))
      const remoteLessonIds: string[] = []
      let remoteXp = 0
      for (const row of data) {
        if (knownStageIds.includes(row.lesson_id)) remoteLessonIds.push(row.lesson_id)
        remoteXp += Math.round((row.score || 0) / 2)
      }
      setStats((current) => {
        const completedLessonIds = [...new Set([...current.completedLessonIds, ...remoteLessonIds])]
        return { ...current, xp: Math.max(current.xp, remoteXp), completed: completedLessonIds.length, completedLessonIds, languageProgress: getLanguageProgress(completedLessonIds, current.learningTrack) }
      })
    })
    return () => { cancelled = true }
  }, [authUser])

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3600)
    return () => window.clearTimeout(timer)
  }, [notice])

  function navigate(next: Page) {
    setPage(next)
    setMobileNav(false)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function changeLanguage(code: string) {
    const next = languages.find((item) => item.code === code)
    if (next) { setLanguage(next); localStorage.setItem('lingua-language', next.code) }
  }

  function startLesson() {
    const stage = nextLearningStage(language.code, stats.completedLessonIds, stats.learningTrack)
    const stageId = learningStageId(language.code, stage.level)
    setCurrentLessonId(stageId)
    setCurrentLessonLevel(stage.level)
    setCurrentLessonStep(learningStages.findIndex((item) => item.level === stage.level) + 1)
    setLessonQuiz(createPracticeSession(language.code, stage.level))
    lessonCompletionInFlight.current = false
    setQuestionIndex(0)
    setCorrectCount(0)
    setSelectedAnswer('')
    setAnswered(false)
    navigate('lesson')
  }

  function checkAnswer() {
    if (!selectedAnswer || answered) return
    const isCorrect = selectedAnswer === currentQuestion.answer
    setAnswered(true)
    if (isCorrect) setCorrectCount((value) => value + 1)
  }

  async function nextQuestion() {
    if (questionIndex < lessonQuiz.length - 1) {
      setQuestionIndex((value) => value + 1)
      setSelectedAnswer('')
      setAnswered(false)
      return
    }
    if (lessonCompletionInFlight.current) return
    lessonCompletionInFlight.current = true
    const lessonId = currentLessonId
    const alreadyCompleted = stats.completedLessonIds.includes(lessonId)
    // checkAnswer already added the final correct answer to correctCount.
    const gainedXp = alreadyCompleted ? 0 : correctCount * 10
    const today = new Date().toISOString().slice(0, 10)
    setStats((value) => {
      const isNewDay = value.lastStudyDate !== today
      const newMinutes = (isNewDay ? 0 : value.studyMinutesToday) + 5
      const history = [...value.history]
      const latest = history.at(-1)
      if (latest?.date === today) history[history.length - 1] = { date: today, minutes: latest.minutes + 5 }
      else history.push({ date: today, minutes: 5 })
      const completedLessonIds = alreadyCompleted ? value.completedLessonIds : [...value.completedLessonIds, lessonId]
      return { ...value, xp: value.xp + gainedXp, completed: completedLessonIds.length, completedLessonIds, daysStudied: value.daysStudied + (isNewDay ? 1 : 0), studyMinutesToday: newMinutes, lastStudyDate: today, history: history.slice(-30), languageProgress: getLanguageProgress(completedLessonIds, value.learningTrack) }
    })
    let synced = false
    if (supabase && authUser && !alreadyCompleted && lessonId === demoLessonIds[language.code]) {
      const { error } = await supabase.from('lesson_progress').upsert({
        user_id: authUser.id,
        lesson_id: lessonId,
        status: 'completed',
        score: Math.round((correctCount / lessonQuiz.length) * 100),
        completed_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      }, { onConflict: 'user_id,lesson_id' })
      synced = !error
      if (error) setNotice('Lição concluída. O progresso ficou salvo neste dispositivo, mas não sincronizou com sua conta.')
    }
    setNotice(alreadyCompleted
      ? 'Fase revisada. O XP e o progresso desta fase já foram contabilizados.'
      : `Fase concluída! Você ganhou ${gainedXp} XP.${synced ? ' Progresso sincronizado.' : authUser ? ' Progresso salvo neste dispositivo.' : ''}`)
    navigate('home')
  }

  function beginPlacement() {
    setPlacementQuestions(createPlacementSession(language.code))
    setPlacementLanguageCode(language.code)
    setQuestionIndex(0)
    setPlacementAnswers([])
    setPlacementScore(null)
    setSelectedAnswer('')
    setAnswered(false)
    navigate('placement')
  }

  function completeOnboarding(selectedLanguage: string, selectedTrack: LearningTrack) {
    changeLanguage(selectedLanguage)
    setStats((current) => ({ ...current, learningTrack: selectedTrack, languageProgress: getLanguageProgress(current.completedLessonIds, selectedTrack) }))
    localStorage.setItem('lingua-onboarding-complete', 'true')
    setHasOnboarded(true)
    navigate('home')
  }

  async function submitAuth(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setAuthMessage('')
    const form = new FormData(event.currentTarget)
    const email = String(form.get('email') || '').trim()
    const password = String(form.get('password') || '')
    const name = String(form.get('name') || '').trim()
    if (!supabase) {
      setAuthMessage('Configure as variáveis do Supabase para ativar as contas. Você ainda pode explorar no modo demonstração.')
      return
    }
    setAuthBusy(true)
    const response = authMode === 'signup'
      ? await supabase.auth.signUp({ email, password, options: { data: { display_name: name } } })
      : await supabase.auth.signInWithPassword({ email, password })
    setAuthBusy(false)
    if (response.error) { setAuthMessage(response.error.message); return }
    if (authMode === 'signup' && !response.data.session) {
      setAuthMessage('Conta criada. Confira seu e-mail para confirmar o cadastro e depois entre.')
      return
    }
    const user = response.data.user
    if (user) {
      setAuthUser({ id: user.id, email: user.email })
      if (authMode === 'signup') {
        const { error: profileError } = await supabase.from('profiles').upsert({ id: user.id, display_name: authMode === 'signup' ? name : String(user.user_metadata?.display_name || user.email?.split('@')[0] || '') }, { onConflict: 'id', ignoreDuplicates: true })
        if (profileError) setNotice('Conta conectada, mas não foi possível criar o perfil agora.')
      }
    }
    setAuthOpen(false)
    setNotice(authMode === 'signup' ? 'Conta criada. Bem-vindo à LINGUA!' : 'Você entrou na sua conta.')
  }

  async function signOut() {
    if (supabase) await supabase.auth.signOut()
    setAuthUser(null)
    setNotice('Você saiu da conta.')
  }

  const navItems = [
    { id: 'home' as Page, icon: Home, label: 'Início' },
    { id: 'courses' as Page, icon: BookOpen, label: 'Cursos' },
    { id: 'placement' as Page, icon: GraduationCap, label: 'Nivelamento' },
    { id: 'reviews' as Page, icon: RotateCcw, label: 'Revisões' },
    { id: 'profile' as Page, icon: BarChart3, label: 'Meu progresso' },
  ]

    return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileNav ? 'sidebar-open' : ''}`}>
        <div className="brand"><span className="brand-mark"><Globe2 size={23} /></span><span>LINGUA<small>LEARN WITHOUT LIMITS</small></span></div>
        <div className="workspace-label">SEU ESPAÇO</div>
        <nav className="side-nav" aria-label="Navegação principal">
          {navItems.map(({ id, icon: Icon, label }) => <button key={id} className={`nav-item ${page === id ? 'active' : ''}`} onClick={() => navigate(id)}><Icon size={18} /><span>{label}</span>{id === 'reviews' && stats.completed > 0 && <i className="nav-dot" />}</button>)}
        </nav>
        <div className="sidebar-course">
          <div className="sidebar-course-label">IDIOMA ATIVO</div>
          <select value={language.code} onChange={(event) => changeLanguage(event.target.value)} aria-label="Idioma ativo">
            {languages.map((item) => <option value={item.code} key={item.code}>{item.flag} {item.name}</option>)}
          </select>
          <div className="course-mini-progress"><span><i style={{ width: `${languageProgress}%` }} /></span><small>{languageProgress}% da trilha</small></div>
        </div>
        <div className="sidebar-bottom">
          <button className="nav-item" onClick={() => setNotice('Configurações de conta e notificações serão adicionadas em uma próxima etapa.')}><Settings size={18} /><span>Configurações</span></button>
          {authUser ? <button className="nav-item" onClick={signOut}><LogOut size={18} /><span>Sair da conta</span></button> : <button className="nav-item" onClick={() => { setAuthOpen(true); setAuthMode('login') }}><LogIn size={18} /><span>Entrar</span></button>}
          <div className="sidebar-note"><ShieldCheck size={15} /> Seu progresso fica salvo neste dispositivo.</div>
        </div>
      </aside>
      {mobileNav && <button className="mobile-scrim" aria-label="Fechar menu" onClick={() => setMobileNav(false)} />}

      <main className="main-area">
        <header className="topbar">
          <button className="icon-button mobile-menu" onClick={() => setMobileNav(true)} aria-label="Abrir menu"><Menu size={20} /></button>
          <div className="breadcrumb">Workspace <ChevronRight size={14} /> <strong>{pageTitle(page)}</strong></div>
          <div className="topbar-actions">
            <div className="connection-pill"><span className={dbLanguages ? 'status-led online' : 'status-led'} />{dbLanguages ? 'Sincronizado' : 'Modo demonstração'}</div>
            <button className="profile-chip" onClick={() => authUser ? navigate('profile') : setAuthOpen(true)}><span className="avatar-small">{authUser?.email?.[0]?.toUpperCase() || 'L'}</span><span>{authUser?.email?.split('@')[0] || 'Visitante'}</span><ChevronDown size={14} /></button>
          </div>
        </header>

        <div className="page-content">
          {!hasOnboarded && <Onboarding language={language} track={stats.learningTrack} onComplete={completeOnboarding} />}
          {page === 'home' && <Dashboard language={language} stats={stats} progress={languageProgress} signedIn={!!authUser} onStart={startLesson} onCourses={() => navigate('courses')} onPlacement={beginPlacement} onLanguage={changeLanguage} onAuth={() => setAuthOpen(true)} />}
          {page === 'courses' && <Courses language={language} progress={languageProgress} onLanguage={changeLanguage} onStart={startLesson} currentLevel={nextLearningStage(language.code, stats.completedLessonIds, stats.learningTrack).level} completedLevels={levels.filter((item) => stats.completedLessonIds.includes(learningStageId(language.code, item.code as CefrLevel))).map((item) => item.code)} />}
          {page === 'lesson' && currentQuestion && <Lesson language={language} question={currentQuestion} level={currentLessonLevel} step={currentLessonStep} index={questionIndex} total={lessonQuiz.length} selected={selectedAnswer} answered={answered} onSelect={setSelectedAnswer} onCheck={checkAnswer} onNext={nextQuestion} onBack={() => navigate('courses')} />}
          {page === 'placement' && placementQuestions[questionIndex] && <Placement language={languages.find((item) => item.code === placementLanguageCode) || language} question={placementQuestions[questionIndex]} index={questionIndex} total={placementQuestions.length} selected={selectedAnswer} answers={placementAnswers} onSelect={setSelectedAnswer} onNext={() => {
            if (!selectedAnswer) return
            const nextAnswers = [...placementAnswers, selectedAnswer]
            setPlacementAnswers(nextAnswers)
            if (questionIndex < placementQuestions.length - 1) { setQuestionIndex((value) => value + 1); setSelectedAnswer('') }
            else { void submitPlacementWith(nextAnswers) }
          }} onCancel={() => navigate('home')} />}
          {page === 'result' && placementScore !== null && <Result language={languages.find((item) => item.code === placementLanguageCode) || language} score={placementScore} answers={placementAnswers} questions={placementQuestions} estimatedLevel={placementLevel} onCourses={() => navigate('courses')} onRetake={beginPlacement} />}
          {page === 'reviews' && <Reviews language={language} onStart={startLesson} />}
          {page === 'profile' && <Profile language={language} stats={stats} progress={languageProgress} onPlacement={beginPlacement} />}
        </div>
        <footer className="footer"><span>LINGUA <i>•</i> Aprender um pouco todos os dias faz diferença.</span><span>Português (Brasil) <ChevronDown size={13} /></span></footer>
      </main>
      {notice && <div className="toast" role="status"><Check size={16} />{notice}<button aria-label="Fechar aviso" onClick={() => setNotice('')}><X size={15} /></button></div>}
      {authOpen && <AuthModal mode={authMode} busy={authBusy} message={authMessage} onClose={() => setAuthOpen(false)} onMode={setAuthMode} onSubmit={submitAuth} />}
    </div>
  )

  async function submitPlacementWith(answers: string[]) {
    const score = answers.reduce((sum, answer, index) => sum + (answer === placementQuestions[index].answer ? 1 : 0), 0)
    const overall = estimateCefrLevel(placementQuestions, answers)
    setPlacementAnswers(answers)
    setPlacementScore(score)
    setPlacementLevel(overall)
    if (supabase && authUser) {
      const skills = ['Vocabulary', 'Grammar', 'Reading'] as const
      const skillScores: Record<string, number | null> = { Listening: null, Writing: null, Speaking: null }
      for (const skill of skills) {
        const indexes = placementQuestions.map((item, i) => item.skill === skill ? i : -1).filter((i) => i >= 0)
        if (indexes.length) skillScores[skill] = Math.round(indexes.filter((i) => answers[i] === placementQuestions[i].answer).length / indexes.length * 100)
      }
      const perLevel = Object.fromEntries(levels.map(({ code }) => {
        const indexes = placementQuestions.map((item, i) => item.level === code ? i : -1).filter((i) => i >= 0)
        return [code, { correct: indexes.filter((i) => answers[i] === placementQuestions[i].answer).length, total: indexes.length }]
      }))
      const { error } = await supabase.from('placement_results').insert({
        user_id: authUser.id, language_code: placementLanguageCode, overall_level: overall,
        skill_scores: skillScores,
        report: { correct_answers: score, total_questions: placementQuestions.length, per_level: perLevel, assessment_type: 'placement_v2_multiple_choice_screening' },
      })
      if (error) setNotice('Resultado calculado. Não foi possível sincronizar com a conta agora.')
    }
    navigate('result')
  }
}

function pageTitle(page: Page) {
  return ({ onboarding: 'Começar', home: 'Início', courses: 'Cursos', lesson: 'Lição', placement: 'Teste de nível', result: 'Resultado', reviews: 'Revisões', profile: 'Meu progresso' })[page]
}

function Onboarding({ language, track, onComplete }: { language: typeof languages[number]; track: LearningTrack; onComplete: (languageCode: string, selectedTrack: LearningTrack) => void }) {
  const [languageCode, setLanguageCode] = useState(language.code)
  const [selectedTrack, setSelectedTrack] = useState<LearningTrack>(track)
  const choices: { id: LearningTrack; title: string; level: string; description: string }[] = [
    { id: 'beginner', title: 'Iniciante', level: 'A1', description: 'Estou começando ou conheço o básico.' },
    { id: 'intermediate', title: 'Intermediário', level: 'B1', description: 'Consigo me comunicar em situações comuns.' },
    { id: 'advanced', title: 'Avançado', level: 'C1', description: 'Entendo conteúdos complexos e me expresso com confiança.' },
  ]
  return <div className="onboarding-backdrop"><section className="onboarding-card"><div className="brand onboarding-brand"><span className="brand-mark"><Globe2 size={23} /></span><span>LINGUA<small>LEARN WITHOUT LIMITS</small></span></div><div className="eyebrow">SEU PONTO DE PARTIDA</div><h1>Vamos preparar sua trilha.</h1><p>Escolha um idioma e o nível que melhor representa você hoje. As lições começam nessa faixa e seguem para as próximas.</p><h2>Qual idioma você quer estudar?</h2><div className="onboarding-languages">{languages.map((item) => <button key={item.code} className={`onboarding-language ${languageCode === item.code ? 'selected' : ''}`} onClick={() => setLanguageCode(item.code)}><span>{item.flag}</span>{item.name}</button>)}</div><h2>Como você se considera?</h2><div className="onboarding-levels">{choices.map((item) => <button key={item.id} className={`onboarding-level ${selectedTrack === item.id ? 'selected' : ''}`} onClick={() => setSelectedTrack(item.id)}><span className="level-badge">{item.level}</span><span><strong>{item.title}</strong><small>{item.description}</small></span><span className="onboarding-radio" /></button>)}</div><button className="button button-primary onboarding-submit" onClick={() => onComplete(languageCode, selectedTrack)}>Montar minha trilha <ChevronRight size={17} /></button><small className="onboarding-footnote">Você poderá fazer o teste de nivelamento depois. Esta escolha só define por onde começar.</small></section></div>
}

function estimateCefrLevel(items: PlacementQuestion[], answers: string[]): CefrLevel {
  const codes = levels.map(({ code }) => code as CefrLevel)
  let estimated: CefrLevel = 'A1'
  for (const code of codes) {
    const indexes = items.map((item, index) => item.level === code ? index : -1).filter((index) => index >= 0)
    const correct = indexes.filter((index) => answers[index] === items[index].answer).length
    // Require at least 3/4 correct at each preceding band before moving up.
    if (indexes.length === 0 || correct / indexes.length < 0.75) break
    estimated = code
  }
  return estimated
}

function Dashboard({ language, stats, progress, signedIn, onStart, onCourses, onPlacement, onLanguage, onAuth }: {
  language: typeof languages[number]; stats: SavedStats; progress: number; signedIn: boolean; onStart: () => void; onCourses: () => void; onPlacement: () => void; onLanguage: (code: string) => void; onAuth: () => void
}) {
  const greeting = new Date().getHours() < 12 ? 'Bom dia' : new Date().getHours() < 18 ? 'Boa tarde' : 'Boa noite'
  return <>
    <div className="welcome-row"><div><div className="eyebrow"><Sparkles size={14} /> SUA JORNADA DE IDIOMAS</div><h1>{greeting}, estudante <span className="wave">✦</span></h1><p>Um passo de cada vez. Vamos aprender algo novo hoje?</p></div>{!signedIn && <button className="button button-outline" onClick={onAuth}><LogIn size={16} />{stats.xp ? 'Criar conta para sincronizar' : 'Criar conta'}</button>}</div>
    <section className="hero-card">
      <div className="hero-copy"><div className="hero-chip"><span className="live-dot" /> SUA TRILHA ATIVA <span className="chip-separator">/</span> {language.flag} {language.name}</div><h2>Pequenas lições.<br /><span>Grandes possibilidades.</span></h2><p>Continue sua trilha de {language.name} com uma lição rápida e prática.</p><button className="button button-primary" onClick={onStart}>Continuar aprendendo <ChevronRight size={17} /></button><div className="hero-meta"><span><Zap size={14} /> Etapas de 5 questões</span><span><Target size={14} /> A partir de {trackStartLevel[stats.learningTrack]}</span></div></div>
      <div className="hero-art" aria-hidden="true"><div className="orbit orbit-one" /><div className="orbit orbit-two" /><span className="hero-planet">✦</span><div className="floating-card floating-card-top"><Languages size={15} /><span>Palavras novas</span><strong>+{stats.completed * 5}</strong></div><div className="mascot"><div className="mascot-ear" /><div className="mascot-head"><span className="eye" /><span className="eye" /><span className="mouth" /></div><div className="mascot-body"><span className="mascot-core">✦</span></div><div className="mascot-arm arm-left" /><div className="mascot-arm arm-right" /><div className="mascot-foot foot-left" /><div className="mascot-foot foot-right" /></div><div className="floating-card floating-card-bottom"><span className="streak-icon">✦</span><span>Seu ritmo de hoje</span><strong>{stats.completed ? 'Você consegue!' : 'Comece agora'}</strong></div><div className="spark spark-a">✧</div><div className="spark spark-b">✦</div></div>
      <div className="hero-progress"><div><span>PROGRESSO DA TRILHA</span><b>{progress}%</b></div><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div>
    </section>
    <div className="stats-grid"><Stat icon={Zap} label="XP conquistados" value={stats.xp.toLocaleString('pt-BR')} tone="violet" /><Stat icon={Flame} label="Dias estudados" value={`${stats.daysStudied}`} tone="orange" /><Stat icon={BookOpen} label="Lições concluídas" value={String(stats.completed)} tone="mint" /><Stat icon={Target} label="Meta diária" value={`${stats.studyMinutesToday}/${stats.goal} min`} tone="blue" /></div>
    <div className="section-heading"><div><div className="eyebrow">ESCOLHA SUA PRÓXIMA ETAPA</div><h2>Seus idiomas</h2></div><button className="text-button" onClick={onCourses}>Ver trilhas <ChevronRight size={15} /></button></div>
    <div className="language-grid">{languages.map((item) => <button key={item.code} className={`language-card ${item.tint} ${item.code === language.code ? 'selected' : ''}`} onClick={() => onLanguage(item.code)}><span className="language-flag">{item.flag}</span><span className="language-info"><strong>{item.name}</strong><small>{item.native}</small></span><span className="language-level">{item.code === language.code ? `${trackStartLevel[stats.learningTrack]} · ${progress}%` : `Começar ${trackStartLevel[stats.learningTrack]}`}</span><span className="language-arrow"><ChevronRight size={16} /></span></button>)}</div>
    <div className="bottom-grid"><section className="panel daily-panel"><div className="panel-title"><div className="panel-icon"><Target size={18} /></div><div><h3>Sua meta de hoje</h3><p>Aprender também é aparecer por você.</p></div></div><div className="goal-row"><div className="goal-progress"><div className="goal-ring" style={{ '--progress': `${Math.min(100, stats.studyMinutesToday / stats.goal * 100)}%` } as CSSProperties}><span>{stats.studyMinutesToday}<small>/{stats.goal} min</small></span></div></div><div><strong>{stats.studyMinutesToday >= stats.goal ? 'Meta concluída!' : 'Você está começando'}</strong><p>{stats.studyMinutesToday >= stats.goal ? 'Ótimo trabalho. Amanhã tem mais.' : 'Uma lição já é um ótimo começo.'}</p></div></div><button className="button button-soft" onClick={onStart}>Fazer uma lição <ChevronRight size={15} /></button></section>
      <section className="panel placement-panel"><div className="placement-copy"><div className="eyebrow">AVALIAÇÃO RÁPIDA</div><h3>Descubra seu<br />ponto de partida.</h3><p>Responda algumas questões e veja uma estimativa inicial do seu nível.</p><button className="button button-primary" onClick={onPlacement}>Fazer teste <ChevronRight size={16} /></button></div><div className="placement-art"><div className="clipboard"><div className="clip-top" /><div className="clip-line checked"><Check size={12} /></div><div className="clip-line checked"><Check size={12} /></div><div className="clip-line"><i /></div><div className="clip-line"><i /></div></div><div className="placement-orbit" /></div><div className="placement-foot"><CircleHelp size={14} /> Teste rápido de prática, não é certificação.</div></section></div>
    <div className="content-note"><ShieldCheck size={16} /> Seus dados pessoais e resultados sincronizam apenas quando você entrar na sua conta. As lições de demonstração funcionam sem cadastro.</div>
  </>
}

function Stat({ icon: Icon, label, value, tone }: { icon: typeof Zap; label: string; value: string; tone: string }) {
  return <div className="stat-card"><span className={`stat-icon ${tone}`}><Icon size={17} /></span><span className="stat-copy"><small>{label}</small><strong>{value}</strong></span><span className="stat-detail">LINGUA</span></div>
}

function Courses({ language, progress, onLanguage, onStart, currentLevel, completedLevels }: { language: typeof languages[number]; progress: number; onLanguage: (code: string) => void; onStart: () => void; currentLevel: CefrLevel; completedLevels: string[] }) {
  return <>
    <div className="page-intro"><div className="eyebrow"><BookOpen size={14} /> SUA TRILHA DE APRENDIZADO</div><h1>Cursos e níveis</h1><p>Escolha um idioma para ver sua jornada. Cada trilha segue a referência CEFR.</p></div>
    <div className="course-switcher">{languages.map((item) => <button key={item.code} className={`course-language ${item.code === language.code ? 'active' : ''}`} onClick={() => onLanguage(item.code)}><span>{item.flag}</span>{item.name}</button>)}</div>
    <section className={`course-banner ${language.tint}`}><span className="course-flag">{language.flag}</span><div><small>CURSO DE {language.name.toUpperCase()}</small><h2>{language.native}</h2><p>{language.description}</p></div><div className="course-banner-progress"><span>SEU PROGRESSO</span><strong>{progress}%</strong><div className="progress-track"><i style={{ width: `${progress}%` }} /></div></div></section>
    <div className="section-heading course-level-heading"><div><div className="eyebrow">6 ETAPAS PROGRESSIVAS</div><h2>Trilha CEFR</h2></div><span className="outline-badge"><GraduationCap size={15} /> A1 — C2</span></div>
    <div className="level-list">{levels.map((item) => {
      const active = item.code === currentLevel
      const completed = completedLevels.includes(item.code)
      const unlocked = active || completed
      return <div key={item.code} className={`level-row ${active ? 'current' : ''} ${!unlocked ? 'locked' : ''}`}><div className={`level-badge ${active ? 'badge-current' : ''}`}>{item.code}</div><div className="level-copy"><h3>{item.name}</h3><p>{item.detail}</p></div><div className="level-row-meta">{active ? <><span className="level-progress-label">{progress}% da trilha</span><div className="tiny-progress"><i style={{ width: `${progress}%` }} /></div></> : <span className="lock-label">{completed ? 'Concluído' : 'Bloqueado'}</span>}</div>{active ? <button className="button button-primary level-action" onClick={onStart}>Continuar trilha <ChevronRight size={15} /></button> : completed ? <Check className="lock-symbol" size={17} /> : <span className="lock-symbol">⌑</span>}</div>
    })}</div>
    <div className="content-note"><ShieldCheck size={16} /> No MVP, a lição inicial é uma demonstração interativa. Os cursos completos serão cadastrados no painel de conteúdo.</div>
  </>
}

function Lesson({ language, question, level, step, index, total, selected, answered, onSelect, onCheck, onNext, onBack }: {
  language: typeof languages[number]; question: Question; level: CefrLevel; step: number; index: number; total: number; selected: string; answered: boolean; onSelect: (answer: string) => void; onCheck: () => void; onNext: () => void; onBack: () => void
}) {
  return <div className="lesson-wrap"><button className="back-link" onClick={onBack}><ChevronLeft size={16} /> Voltar para cursos</button><div className="lesson-topline"><span>{language.flag} {language.name} <i>/</i> {level} <i>/</i> Etapa {step} da trilha</span><span>{index + 1} de {total}</span></div><div className="lesson-progress"><i style={{ width: `${((index + 1) / total) * 100}%` }} /></div><div className="lesson-card"><div className="lesson-card-top"><span className="question-tag">{question.skill === 'Vocabulary' ? 'VOCABULÁRIO' : question.skill === 'Grammar' ? 'GRAMÁTICA' : 'LEITURA'}</span><span className="lesson-points"><Zap size={14} /> +10 XP</span></div><div className="lesson-center"><div className="lesson-orb"><BookOpen size={26} /></div><p className="lesson-instruction">{level} · ETAPA {step} · ESCOLHA A RESPOSTA CORRETA</p><h1>{question.prompt}</h1><div className="answer-options">{question.options.map((option, i) => <button key={option} className={`answer-option ${selected === option ? 'selected' : ''} ${answered && option === question.answer ? 'correct' : ''} ${answered && selected === option && !lastCorrectStyle(option, selected, question.answer) ? 'incorrect' : ''}`} onClick={() => !answered && onSelect(option)}><span className="option-index">{String.fromCharCode(65 + i)}</span>{option}{answered && option === question.answer && <Check className="option-check" size={17} />}</button>)}</div>{answered && <div className={`answer-feedback ${selected === question.answer ? 'good' : 'try-again'}`}><span>{selected === question.answer ? 'Muito bem!' : 'Quase lá!'}</span><p>{question.explanation}</p></div>}</div><div className="lesson-card-bottom"><span><Headphones size={15} /> Ouça, leia e pratique</span>{answered ? <button className="button button-primary" onClick={onNext}>{index + 1 === total ? 'Concluir etapa' : 'Continuar'} <ChevronRight size={16} /></button> : <button className="button button-primary" disabled={!selected} onClick={onCheck}>Verificar resposta <ChevronRight size={16} /></button>}</div></div><div className="lesson-help"><CircleHelp size={15} /> Conclua as cinco questões para avançar para a próxima etapa.</div></div>
}

function lastCorrectStyle(option: string, selected: string, answer: string) { return option === answer || selected !== option && selected !== answer }

function Placement({ language, question, index, total, selected, answers, onSelect, onNext, onCancel }: {
  language: typeof languages[number]; question: PlacementQuestion; index: number; total: number; selected: string; answers: string[]; onSelect: (answer: string) => void; onNext: () => void; onCancel: () => void
}) {
  return <div className="placement-page"><div className="placement-page-head"><div><div className="eyebrow">NIVELAMENTO <span className="eyebrow-divider">·</span> {language.flag} {language.name} <span className="eyebrow-divider">·</span> {question.level}</div><h1>Vamos encontrar seu nível.</h1><p>São 24 questões, com dificuldade crescente de A1 a C2. Responda sem consultar materiais.</p></div><button className="icon-button" onClick={onCancel} aria-label="Sair do teste"><X size={19} /></button></div><div className="placement-progress-meta"><span>Questão {index + 1} de {total}</span><span>{Math.round((index / total) * 100)}%</span></div><div className="progress-track placement-track"><i style={{ width: `${(index / total) * 100}%` }} /></div><div className="placement-question panel"><div className="question-label"><span className="question-mark">{question.skill === 'Vocabulary' ? <Languages size={17} /> : question.skill === 'Grammar' ? <BookOpen size={17} /> : <MessageCircle size={17} />}</span><span>{question.skill === 'Vocabulary' ? 'Vocabulário' : question.skill === 'Grammar' ? 'Gramática' : 'Leitura'}</span><span className="question-count">{answers.length} respondidas</span></div><h2>{question.prompt}</h2><div className="answer-options placement-options">{question.options.map((option, i) => <button key={option} className={`answer-option ${selected === option ? 'selected' : ''}`} onClick={() => onSelect(option)}><span className="option-index">{String.fromCharCode(65 + i)}</span>{option}</button>)}</div><div className="placement-question-footer"><span><ShieldCheck size={15} /> Respostas e explicações aparecem no resultado.</span><button className="button button-primary" disabled={!selected} onClick={onNext}>{index + 1 === total ? 'Ver meu resultado' : 'Próxima questão'} <ChevronRight size={16} /></button></div></div><div className="assessment-limit"><CircleHelp size={16} /><p>O banco seleciona 4 questões por nível. Este rastreio avalia somente leitura, gramática e vocabulário; <strong>não mede listening, escrita ou fala e não é certificação oficial.</strong></p></div></div>
}

function Result({ language, score, answers, questions: items, estimatedLevel, onCourses, onRetake }: { language: typeof languages[number]; score: number; answers: string[]; questions: PlacementQuestion[]; estimatedLevel: CefrLevel; onCourses: () => void; onRetake: () => void }) {
  const total = items.length
  const level = levels.find((item) => item.code === estimatedLevel) || levels[0]
  const readiness = score >= total * 0.8 ? 'Você teve bom desempenho geral nas questões objetivas deste rastreio.' : score >= total * 0.5 ? 'Seu desempenho variou entre as faixas; observe os resultados por nível e habilidade.' : 'As questões iniciais também merecem revisão antes de avançar na trilha.'
  const levelScores = levels.map(({ code, name }) => {
    const indexes = items.map((item, index) => item.level === code ? index : -1).filter((index) => index >= 0)
    const correct = indexes.filter((index) => answers[index] === items[index].answer).length
    return { code, name, correct, total: indexes.length, passed: indexes.length > 0 && correct / indexes.length >= 0.75 }
  })
  return <div className="result-page">
    <div className="eyebrow">AVALIAÇÃO CONCLUÍDA <span className="eyebrow-divider">·</span> {language.flag} {language.name}</div>
    <h1>Seu nível estimado</h1><p className="result-lead">Estimativa baseada em 24 questões de múltipla escolha e em faixas progressivas de dificuldade.</p>
    <div className="result-main-card"><div className="result-trophy"><Trophy size={35} /></div><span>NÍVEL DE PARTIDA SUGERIDO</span><strong className="result-level">{level.code}</strong><h2>{level.name}</h2><div className="result-score">{score} de {total} respostas corretas</div><div className="result-score-track"><i style={{ width: `${(score / total) * 100}%` }} /></div><p className="result-readiness">{readiness}</p><div className="result-disclaimer"><ShieldCheck size={15} /> Para sugerir cada faixa, o teste exige ao menos 3/4 acertos nela e em todas as anteriores. É um rastreio interno de múltipla escolha, não uma certificação CEFR.</div></div>
    <div className="result-skills"><div className="section-heading"><div><div className="eyebrow">DIFICULDADE</div><h2>Desempenho por nível</h2></div></div>
      <div className="level-score-grid">{levelScores.map((item) => <div className="skill-result" key={item.code}><span>{item.code} · {item.name}</span><strong>{item.correct}/{item.total} {item.passed ? '✓' : ''}</strong><div className="tiny-progress"><i style={{ width: `${item.total ? item.correct / item.total * 100 : 0}%` }} /></div></div>)}</div>
    </div>
    <div className="result-skills"><div className="section-heading"><div><div className="eyebrow">HABILIDADES</div><h2>O que este teste avaliou</h2></div></div>
      <div className="skill-result-grid">{(['Reading', 'Grammar', 'Vocabulary'] as const).map((skill) => {
        const indexes = items.map((item, index) => item.skill === skill ? index : -1).filter((index) => index >= 0)
        const points = indexes.filter((index) => answers[index] === items[index].answer).length
        const percent = indexes.length ? Math.round((points / indexes.length) * 100) : 0
        return <div className="skill-result" key={skill}><span>{skill === 'Reading' ? 'Leitura' : skill === 'Grammar' ? 'Gramática' : 'Vocabulário'}</span><strong>{percent}%</strong><div className="tiny-progress"><i style={{ width: `${percent}%` }} /></div></div>
      })}<div className="skill-not-rated"><Headphones size={16} /><span>Listening, escrita e fala</span><small>Não avaliados neste teste</small></div></div>
    </div>
    <div className="result-actions"><button className="button button-primary" onClick={onCourses}>Ver minha trilha <ChevronRight size={16} /></button><button className="button button-outline" onClick={onRetake}><RotateCcw size={15} /> Refazer teste</button></div>
  </div>
}

function Reviews({ language, onStart }: { language: typeof languages[number]; onStart: () => void }) {
  return <><div className="page-intro"><div className="eyebrow"><RotateCcw size={14} /> FIXAR O QUE APRENDEU</div><h1>Revisões</h1><p>Revisar em intervalos ajuda a manter as palavras na memória.</p></div><section className="panel review-empty"><div className="review-art"><div className="review-cube"><RotateCcw size={31} /></div><Sparkles size={20} className="review-spark" /></div><span className="eyebrow">{language.flag} {language.name}</span><h2>Seu caderno está começando.</h2><p>Conclua uma lição para criar sua primeira lista de palavras e revisar o que aprendeu.</p><button className="button button-primary" onClick={onStart}>Começar uma lição <ChevronRight size={16} /></button></section></>
}

function Profile({ language, stats, progress, onPlacement }: { language: typeof languages[number]; stats: SavedStats; progress: number; onPlacement: () => void }) {
  const daily = Array.from({ length: 7 }, (_, index) => {
    const date = new Date()
    date.setUTCHours(0, 0, 0, 0)
    date.setUTCDate(date.getUTCDate() - (6 - index))
    const dateKey = date.toISOString().slice(0, 10)
    return { date: dateKey, minutes: stats.history.find((day) => day.date === dateKey)?.minutes || 0 }
  })
  return <>
    <div className="page-intro"><div className="eyebrow"><BarChart3 size={14} /> SUA EVOLUÇÃO</div><h1>Meu progresso</h1><p>Acompanhe seus hábitos de estudo e seus avanços.</p></div>
    <div className="profile-summary panel"><div className="profile-avatar">✦</div><div className="profile-summary-copy"><span className="eyebrow">ESTUDANTE LINGUA</span><h2>Seu perfil de aprendizagem</h2><p>Você está construindo sua jornada de {language.name}.</p></div><div className="profile-summary-stat"><span>{stats.xp.toLocaleString('pt-BR')}</span><small>XP total</small></div></div>
    <div className="stats-grid profile-stats"><Stat icon={Zap} label="XP conquistados" value={stats.xp.toLocaleString('pt-BR')} tone="violet" /><Stat icon={BookOpen} label="Etapas concluídas" value={String(stats.completed)} tone="mint" /><Stat icon={Flame} label="Dias estudados" value={String(stats.daysStudied)} tone="orange" /><Stat icon={Target} label="Progresso da trilha" value={`${progress}%`} tone="blue" /></div>
    <section className="panel evolution-panel"><div className="section-heading"><div><div className="eyebrow">ÚLTIMOS 7 DIAS</div><h2>Minutos de estudo</h2></div><span className="outline-badge"><span className="status-led online" /> Neste dispositivo</span></div>
      {stats.history.length ? <div className="chart-wrap"><div className="chart-y-labels"><span>30 min</span><span>20 min</span><span>10 min</span><span>0</span></div><div className="chart-area"><div className="chart-gridline line-one" /><div className="chart-gridline line-two" /><div className="chart-gridline line-three" /><div className="chart-bars">{daily.map(({ date, minutes }) => <div className="chart-bar-item" key={date}><div className="chart-bar-track"><i style={{ height: `${Math.min(100, minutes / 30 * 100)}%` }} /></div><span>{new Intl.DateTimeFormat('pt-BR', { weekday: 'short', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`)).replace('.', '')}</span></div>)}</div></div></div> : <div className="chart-empty">Sua atividade aparecerá aqui depois da primeira lição.</div>}
    </section>
    <section className="panel profile-assessment"><div><div className="eyebrow">SEU PRÓXIMO MARCO</div><h3>Faça um nivelamento rápido</h3><p>Descubra um ponto de partida para {language.name}. O teste indica apenas as habilidades que consegue avaliar.</p></div><button className="button button-primary" onClick={onPlacement}>Fazer teste <ChevronRight size={16} /></button></section>
  </>
}

function AuthModal({ mode, busy, message, onClose, onMode, onSubmit }: { mode: 'login' | 'signup'; busy: boolean; message: string; onClose: () => void; onMode: (mode: 'login' | 'signup') => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void }) {
  return <div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()}><section className="auth-modal" role="dialog" aria-modal="true" aria-labelledby="auth-title"><button className="icon-button modal-close" aria-label="Fechar" onClick={onClose}><X size={18} /></button><div className="brand modal-brand"><span className="brand-mark"><Globe2 size={22} /></span><span>LINGUA<small>LEARN WITHOUT LIMITS</small></span></div><div className="eyebrow">SUA CONTA LINGUA</div><h2 id="auth-title">{mode === 'login' ? 'Bom ter você de volta.' : 'Vamos começar sua jornada.'}</h2><p>{mode === 'login' ? 'Entre para sincronizar seu progresso.' : 'Crie uma conta para guardar seus resultados.'}</p><form onSubmit={onSubmit}>{mode === 'signup' && <label>Nome<input name="name" placeholder="Seu nome" autoComplete="name" required /></label>}<label>E-mail<input name="email" type="email" placeholder="voce@email.com" autoComplete="email" required /></label><label>Senha<input name="password" type="password" placeholder="Mínimo de 6 caracteres" minLength={6} autoComplete={mode === 'login' ? 'current-password' : 'new-password'} required /></label>{message && <div className="auth-message" role="status">{message}</div>}<button className="button button-primary auth-submit" disabled={busy}>{busy ? 'Aguarde…' : mode === 'login' ? 'Entrar' : 'Criar conta'} <ChevronRight size={16} /></button></form><div className="auth-switch">{mode === 'login' ? 'Ainda não tem conta?' : 'Já tem uma conta?'} <button onClick={() => { onMode(mode === 'login' ? 'signup' : 'login') }}>{mode === 'login' ? 'Cadastre-se' : 'Entre'}</button></div><div className="auth-secure"><ShieldCheck size={14} /> Autenticação protegida pelo Supabase.</div></section></div>
}
