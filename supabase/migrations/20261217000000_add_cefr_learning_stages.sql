-- Adds stable database records for all client-side learning stages.
-- Non-destructive and idempotent; does not seed exercise answers or alter user progress.
alter table public.lessons add column if not exists stage_key text;
create unique index if not exists lessons_stage_key_unique on public.lessons (stage_key) where stage_key is not null;

-- Tag the four existing A1 starter lessons with stable keys.
update public.lessons l
set stage_key = c.language_code || ':A1:1'
from public.units u, public.courses c
where l.unit_id = u.id and u.course_id = c.id
  and c.cefr_level = 'A1' and l.sort_order = 0 and l.stage_key is null;

do $$
declare
  lang text;
  lang_name text;
  lang_native text;
  v_course_id uuid;
  target_unit_id uuid;
  lvl text;
  phase integer;
  lesson_title text;
  lesson_order smallint;
begin
  foreach lang in array array['en','de','ru','ja'] loop
    lang_name := case lang when 'en' then 'Inglês' when 'de' then 'Alemão' when 'ru' then 'Russo' else 'Japonês' end;
    lang_native := case lang when 'en' then 'English' when 'de' then 'Deutsch' when 'ru' then 'Русский' else '日本語' end;
    foreach lvl in array array['A1','A2','B1','B2','C1','C2'] loop
      insert into public.courses (language_code, cefr_level, title, description, sort_order, is_published)
      values (lang, lvl, 'Trilha ' || lvl, 'Etapas de prática CEFR ' || lvl || ' para ' || lang_name, array_position(array['A1','A2','B1','B2','C1','C2'], lvl)::smallint, true)
      on conflict (language_code, cefr_level) do nothing;
      select c.id into v_course_id from public.courses c where c.language_code = lang and c.cefr_level = lvl;

      insert into public.units (course_id, title, description, sort_order)
      values (v_course_id, lang_native || ' · ' || lvl, 'Duas etapas de prática com cinco questões cada.', 0)
      on conflict (course_id, sort_order) do nothing;
      select u.id into target_unit_id from public.units u where u.course_id = v_course_id and u.sort_order = 0;

      for phase in 1..2 loop
        if lvl = 'A1' and phase = 1 then continue; end if;
        lesson_order := ((array_position(array['A1','A2','B1','B2','C1','C2'], lvl) - 1) * 2 + phase - 1)::smallint;
        lesson_title := lvl || ' · Etapa ' || phase;
        insert into public.lessons (unit_id, title, description, objectives, sort_order, is_published, stage_key)
        values (target_unit_id, lesson_title, 'Cinco questões originais de prática. O conteúdo é mantido no app.', array['Vocabulário','Gramática','Leitura'], lesson_order, true, lang || ':' || lvl || ':' || phase)
        on conflict (stage_key) where stage_key is not null do nothing;
      end loop;
    end loop;
  end loop;
end $$;
