-- Bucket + RLS pour les photos des témoignages (Supabase Storage).
-- Ré-exécutable sans DROP : évite l’avertissement « destructive » du SQL Editor sur les policies.
--
-- Si Supabase affiche encore un avis du type « large access » pour anon/authenticated :
-- c’est voulu pour ce portfolio (upload public comme pour les INSERT sur `testimonials`).
-- Le scope reste limité au seul bucket `testimonial-avatars`.

insert into storage.buckets (id, name, public)
values ('testimonial-avatars', 'testimonial-avatars', true)
on conflict (id) do update set public = excluded.public;

do $$
begin
  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'Public read testimonial avatars'
  ) then
    create policy "Public read testimonial avatars"
      on storage.objects
      for select
      to anon, authenticated
      using (bucket_id = 'testimonial-avatars');
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'storage'
      and tablename = 'objects'
      and policyname = 'Anyone insert testimonial avatars'
  ) then
    create policy "Anyone insert testimonial avatars"
      on storage.objects
      for insert
      to anon, authenticated
      with check (bucket_id = 'testimonial-avatars');
  end if;
end $$;
