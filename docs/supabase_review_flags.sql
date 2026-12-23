-- PhysioWorks HEP: "Flag for review" notes from inside the builder.
-- Paste all of this into Supabase > SQL Editor > New query, then click Run. Safe to run again.
--
-- Clinicians flag an exercise (or the app in general) and type what needs review. Notes collect
-- here until the clinic director works through them. Notes are about exercises, never patients:
-- the app strips names, dates, phone numbers and similar before saving.
-- Row level security is on with no policies, so the browser can only use the functions below.

create table if not exists public.review_flags (
  id bigint generated always as identity primary key,
  exercise_id text check (exercise_id is null or length(exercise_id) <= 120),
  exercise_name text check (exercise_name is null or length(exercise_name) <= 200),
  note text not null check (length(note) between 3 and 2000),
  reporter text check (reporter is null or length(reporter) <= 60),
  status text not null default 'open' check (status in ('open', 'done')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

alter table public.review_flags enable row level security;
revoke all on table public.review_flags from anon, authenticated;

-- Add a flag. Returns its id. A simple guard stops runaway scripts (300 new flags an hour).
create or replace function public.add_review_flag(p_exercise_id text, p_exercise_name text, p_note text, p_reporter text)
returns bigint language plpgsql security definer set search_path = public as $$
declare new_id bigint;
begin
  if (select count(*) from public.review_flags where created_at > now() - interval '1 hour') >= 300 then
    raise exception 'too many review flags in the last hour';
  end if;
  insert into public.review_flags (exercise_id, exercise_name, note, reporter)
  values (nullif(trim(p_exercise_id), ''), nullif(trim(p_exercise_name), ''), trim(p_note), nullif(trim(p_reporter), ''))
  returning id into new_id;
  return new_id;
end;
$$;

-- List flags, newest first. Open ones only unless p_include_done is true.
create or replace function public.list_review_flags(p_include_done boolean)
returns table (id bigint, exercise_id text, exercise_name text, note text, reporter text, status text, created_at timestamptz, resolved_at timestamptz)
language sql stable security definer set search_path = public as $$
  select f.id, f.exercise_id, f.exercise_name, f.note, f.reporter, f.status, f.created_at, f.resolved_at
  from public.review_flags f
  where p_include_done or f.status = 'open'
  order by f.created_at desc
  limit 1000;
$$;

-- Mark a flag done, or reopen it.
create or replace function public.set_review_flag_status(p_id bigint, p_status text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  if p_status not in ('open', 'done') then return false; end if;
  update public.review_flags
     set status = p_status, resolved_at = case when p_status = 'done' then now() else null end
   where id = p_id;
  return found;
end;
$$;

revoke all on function public.add_review_flag(text, text, text, text) from public;
revoke all on function public.list_review_flags(boolean) from public;
revoke all on function public.set_review_flag_status(bigint, text) from public;
grant execute on function public.add_review_flag(text, text, text, text) to anon;
grant execute on function public.list_review_flags(boolean) to anon;
grant execute on function public.set_review_flag_status(bigint, text) to anon;

-- The three exercises the December 2026 audit left for review.
insert into public.review_flags (exercise_id, exercise_name, note, reporter)
select v.id, v.name, v.note, 'Clinical audit'
from (values
  ('heavy-band-neck-4-way', 'Heavy Band Neck Strengthening, 4-Way', 'AI review: may not be safe as a general home exercise. Confirm the load, supervision, and stop rules.'),
  ('self-epley', 'Self-Epley Maneuver', 'The ear side and canal are not recorded. Assign only with the written handout after a clinic trial.'),
  ('liberatory-maneuver', 'Liberatory (Semont) Maneuver, Posterior Canal', 'The ear side and canal are not recorded. Assign only with the written handout after a clinic trial.')
) as v(id, name, note)
where not exists (select 1 from public.review_flags f where f.exercise_id = v.id and f.reporter = 'Clinical audit');
