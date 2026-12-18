# STE S2HZ SARL – site web

## Structure
- `index.html` : page unique
- `css/style.css` : styles (mode clair/sombre, RTL/LTR)
- `js/data.js` : textes AR/FR/EN, équipe, documents
- `js/app.js` : interface (langues, thème, modales, équipe, documents)
- `js/projects.js` : chantiers et photos via Supabase
- `js/config.js` : URL et clé publique Supabase
- `supabase/schema.sql` : table, stockage et règles de sécurité
- `assets/adil.jpg` : photo d’Adil

## Mise en place de Supabase
1. Sur supabase.com (adresse saisie à la main), créez un projet.
2. SQL Editor > New query : collez `supabase/schema.sql` puis Run.
3. Authentication > Users > Add user : créez le compte administrateur (e-mail + mot de passe).
4. Authentication > Sign In / Providers > Email : désactivez l’inscription libre (Allow new users to sign up), pour que personne d’autre ne puisse créer de compte.
5. Project Settings > API : copiez « Project URL » et la clé « anon public » dans `js/config.js`. Ne copiez jamais la clé `service_role`.
6. Mettez tout le dossier en ligne (Netlify Drop, Cloudflare Pages…).

## Utilisation
Tout le monde voit les chantiers. En bas de page, « Espace administrateur » permet de se connecter ; le bouton « Ajouter un chantier » apparaît alors, avec photos, ville, rôle, date de début et montant. Les photos vont dans le bucket `chantiers`.
