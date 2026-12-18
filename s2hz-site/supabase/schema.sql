-- À exécuter dans Supabase : SQL Editor > New query > Run
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  city text not null,
  description text,
  role text,
  start_date date,
  amount text,
  photos text[] not null default '{}',
  created_at timestamptz not null default now()
);
alter table public.projects enable row level security;
create policy "lecture publique" on public.projects for select using (true);
create policy "ecriture admin" on public.projects for all to authenticated using (true) with check (true);

insert into storage.buckets (id, name, public) values ('chantiers','chantiers',true) on conflict (id) do nothing;
create policy "photos lecture" on storage.objects for select using (bucket_id = 'chantiers');
create policy "photos ajout" on storage.objects for insert to authenticated with check (bucket_id = 'chantiers');
create policy "photos suppression" on storage.objects for delete to authenticated using (bucket_id = 'chantiers');
