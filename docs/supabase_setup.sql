-- PhysioWorks HEP: shared access codes. RETIRED 2026-12-23: codes now live in Cloudflare KV (/api/hep).
-- Kept for the record and because the keep-awake monitor calls get_program. Do not run it on a new project.
-- Paste all of this into Supabase > SQL Editor > New query, then click Run. Safe to run again.
--
-- Stores only the scrubbed share payload (the same text the QR code and share link carry).
-- No patient fields. Row level security is on with no policies, so the browser cannot list
-- or read the table. It can only call the two functions below.

create table if not exists public.programs (
  code text primary key check (code ~ '^PW-[A-Z0-9]{4,8}$'),
  payload text not null check (length(payload) < 20000),
  edit_token text not null check (length(edit_token) between 16 and 128),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.programs enable row level security;
revoke all on table public.programs from anon, authenticated;

-- Read one program by its exact code.
create or replace function public.get_program(p_code text)
returns text language sql stable security definer set search_path = public as $$
  select payload from public.programs where code = upper(p_code);
$$;

-- Save a program. The computer that first saved a code gets a secret edit token;
-- only that token can update it later. Returns false when another device owns the code.
create or replace function public.save_program(p_code text, p_payload text, p_token text)
returns boolean language plpgsql security definer set search_path = public as $$
begin
  insert into public.programs (code, payload, edit_token)
  values (upper(p_code), p_payload, p_token)
  on conflict (code) do update
    set payload = excluded.payload, updated_at = now()
    where programs.edit_token = excluded.edit_token;
  return found;
end;
$$;

revoke all on function public.get_program(text) from public;
revoke all on function public.save_program(text, text, text) from public;
grant execute on function public.get_program(text) to anon;
grant execute on function public.save_program(text, text, text) to anon;
