# LINGUA

Primeira versão responsiva da LINGUA, com interface em português brasileiro e cursos de inglês, alemão, russo e japonês. Mantém a identidade visual escura com roxo e cartões arredondados.

## Rodar localmente

```sh
npm install
npm run dev
```

O `.env.local` local aponta para o projeto Supabase da LINGUA. Para outra instalação, copie `.env.example` para `.env.local` e configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_PUBLISHABLE_KEY`. Nunca envie `.env.local` ao Git.

## Escopo funcional

- Onboarding de primeira visita para escolher idioma e faixa inicial: iniciante (A1), intermediário (B1) ou avançado (C1). A trilha avança pelas faixas CEFR.
- Doze etapas por idioma: duas etapas por faixa (A1–C2), cinco questões cada. São 48 etapas no total; 44 são novas em relação às quatro lições A1 já existentes.
- A segunda etapa traz 120 questões originais de prática (5 × 6 faixas × 4 idiomas), separadas do banco de nivelamento. O primeiro banco também contém 120 questões. As alternativas são embaralhadas por sessão e as posições corretas ficam distribuídas entre as opções.
- Etapas, respostas, XP e histórico ficam salvos localmente por conta/dispositivo; a etapa atual pode ser retomada após recarregar. Repetir etapa concluída não duplica XP nem conclusão. Etapas concluídas podem ser revisadas.
- O nivelamento seleciona 4 entre 5 questões disponíveis por faixa (24 no total), apresenta resultado por faixa/competência e permite conferir resposta e explicação. É uma estimativa interna baseada em múltipla escolha; não mede fala, escuta ou escrita e não é certificado.
- Autenticação Supabase por e-mail e senha. Após aplicar a migration abaixo, as conclusões das etapas podem sincronizar por UUID real de lição. XP detalhado, histórico diário, tentativas de nivelamento e respostas continuam locais; sem conexão ou sincronização, o app avisa e preserva o progresso local.

## Supabase

O banco consultado tinha quatro cursos e quatro lições A1 (uma por idioma), com RLS ativa. As políticas de `lesson_progress` e `placement_results` restringem as linhas ao usuário autenticado por `auth.uid()`. A chave estrangeira de `lesson_progress.lesson_id` aponta para `lessons.id`; por isso o app não envia IDs artificiais.

A migration `supabase/migrations/20261217000000_add_cefr_learning_stages.sql` adiciona uma chave estável e cria apenas as linhas estruturais de curso/unidade/lição ausentes para as 44 etapas. Ela é idempotente e não apaga progresso. Os IDs são criados pelo default `gen_random_uuid()` no banco, e as perguntas permanecem no banco de conteúdo do app; os novos registros não simulam itens em `exercise_items`.

Para aplicar: abra o SQL Editor do projeto Supabase correto, revise e execute o arquivo da migration. A migration não foi aplicada por este trabalho. Depois, recarregue o app e confirme que `lessons.stage_key` contém as chaves `en|de|ru|ja:A1|A2|B1|B2|C1|C2:1|2`. Até lá, etapas sem UUID remoto seguem apenas locais.

## Limites conhecidos

- Não há testes automatizados no `package.json`; o build TypeScript/Vite é a verificação executável disponível.
- A qualidade dos bancos e a regra de estimativa CEFR ainda não foram validadas psicometricamente.
- Fala com microfone é uma funcionalidade separada e não está implementada. Uma próxima etapa possível é uma prática de fala com consentimento de microfone após clique, gravação local, reprodução da própria voz, transcrição opcional via reconhecimento de fala do navegador e nova tentativa. Transcrição não mede pronúncia; disponibilidade varia por navegador, idioma e conexão. Para avaliar pronúncia será necessário um serviço/modelo de áudio dedicado, configuração de credenciais e avaliação separada antes da implementação.
