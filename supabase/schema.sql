-- SQL commands that I ran in the SQL Editor on Supabase

create table if not exists public.movies (
  id           bigint generated always as identity primary key,
  title        text   not null check (char_length(trim(title)) > 0),
  actors       text[] not null default '{}',
  release_year int    not null check (release_year between 1888 and 2100),
  created_at   timestamptz not null default now()
);

alter table public.movies enable row level security;

-- No login in this assignment, so anyone with the anon key can read and write
create policy "Anyone can read movies"   on public.movies for select using (true);
create policy "Anyone can add movies"    on public.movies for insert with check (true);
create policy "Anyone can edit movies"   on public.movies for update using (true) with check (true);
create policy "Anyone can delete movies" on public.movies for delete using (true);

insert into public.movies (title, actors, release_year) values
  ('Inception',     array['Leonardo DiCaprio', 'Elliot Page'], 2010),
  ('The Matrix',    array['Keanu Reeves', 'Carrie-Anne Moss'], 1999),
  ('Spirited Away', array['Rumi Hiiragi', 'Miyu Irino'],       2001);