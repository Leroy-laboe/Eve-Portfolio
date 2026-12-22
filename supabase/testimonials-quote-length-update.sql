-- À exécuter une fois dans Supabase si la table `testimonials` existe déjà avec quote entre 1 et 160 caractères.
-- Alignement avec le formulaire : minimum 20 caractères (après trim), maximum 160.

alter table public.testimonials drop constraint if exists testimonials_quote_check;

alter table public.testimonials
  add constraint testimonials_quote_length_check
  check (char_length(trim(quote)) between 20 and 160);
