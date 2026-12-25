# Portfolio professionnel — Fodé Kaba Sylla

Portfolio bilingue (FR/EN) construit avec Next.js (App Router), TypeScript,
Tailwind CSS, next-intl, Framer Motion et Lucide React.

## Liens

- Dépôt GitHub : https://github.com/fodekabasylla/portfolio
- Site en production : https://portfolio-nine-ruddy-485k6twbuy.vercel.app
- Version française : https://portfolio-nine-ruddy-485k6twbuy.vercel.app/fr
- Version anglaise : https://portfolio-nine-ruddy-485k6twbuy.vercel.app/en

## État actuel

**Étape 8 — GitHub et déploiement Vercel (terminée). Projet livré.**

Le dépôt public `fodekabasylla/portfolio` est sur la branche `main`.
Le projet Vercel `portfolio` est connecté à ce dépôt : chaque push sur `main`
redéploie automatiquement la production. La protection d'authentification
Vercel a été désactivée pour que le portfolio soit accessible à tous.
Google Analytics reste désactivé (aucun identifiant fourni).

L'étape 4 (À propos, Compétences, Expériences, Formation) est validée. Le site est
disponible sur `/fr` et `/en`. Le sélecteur d'apparence en haut à droite propose
trois modes : clair, sombre (par défaut) et système (suit le réglage de
l'appareil, y compris ses changements en direct). Le choix est mémorisé dans
`localStorage` et appliqué avant l'hydratation pour éviter tout flash. Le
sélecteur FR/EN conserve l'ancre courante.

La section Hero affiche la photo de profil, le titre, les boutons CV et projets.

Le CV a été redesigné à partir du CV original. Source éditable :
`tools/cv/cv.html`. Pour régénérer le PDF après modification :

```powershell
& "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe" --headless=new --disable-gpu --no-pdf-header-footer --user-data-dir="$env:TEMP\edge-cv" --print-to-pdf="$PWD\public\documents\CV-Fode-Kaba-Sylla.pdf" "file:///$($PWD.ToString().Replace('\','/'))/tools/cv/cv.html"
```

Les coordonnées réelles (email, téléphone, LinkedIn, GitHub, deux WhatsApp) sont
dans `src/data/site.ts`. L'objectif du CV est volontairement générique.

Les sections À propos, Compétences, Expériences et Formation sont alimentées par
`src/data/about.ts`, `skills.ts`, `experience.ts` et `education.ts`. Chaque
compétence affiche une icône : logos Python et React, et icônes génériques pour
les autres notions (aucune technologie non déclarée n'est suggérée).

La galerie de projets est alimentée par `src/data/projects.ts`. Elle contient
les 8 projets communiqués par Fodé auxquels s'ajoute WhatsAuto, avec 4 filtres
(Tous, Data & analyse, SaaS, Applications web). Les fiches affichent le nom, la
catégorie et le statut déclaré. Six projets (StockPilot, WhatsAuto, SchoolPay,
TeamClock, Kuma, Sigui) ont une description et une liste de technologies prises
dans leurs README, `package.json` et `requirements.txt` sur le Bureau. Les liens
publics vérifiés sont ceux de Kuma et Sigui ; les dépôts GitHub privés et les URL
tunnel temporaires ne sont pas publiés. Six visuels réels sont affichés depuis
`public\images\projects\` : maquette StockPilot (fournie dans le projet),
captures des sites publics Kuma et Sigui (page Bibliothèque), et captures des
tableaux de bord WhatsAuto, SchoolPay et TeamClock prises en local (données de
démonstration). LeadFlow n'a pas de capture disponible et garde une icône
générique.

La section Contact (`src/sections/Contact.tsx`) affiche les coordonnées réelles
et un formulaire traduit FR/EN avec validation côté navigateur (nom, email,
sujet, message) et deux mesures anti-spam locales : un champ honeypot invisible
et un délai minimal de 2 secondes. Après validation, un lien `mailto:` pré-rempli
ouvre l'application email du visiteur. **Aucun message n'est envoyé depuis le
site** : l'envoi se fait depuis la boîte mail du visiteur, et l'interface le dit
explicitement.

L'étape 7 ajoute les métadonnées Open Graph/Twitter, les liens `hreflang`, les
directives `robots`, un `sitemap.xml`, un `robots.txt`, un JSON-LD `Person`, un
lien « Aller au contenu principal », une page 404 traduite FR/EN et un focus
clavier global. Les animations sont réduites si le système demande
`prefers-reduced-motion`.

Variables d'environnement à définir sur Vercel :

- `NEXT_PUBLIC_SITE_URL` : URL publique du site. Définie sur Vercel (Production)
  à `https://portfolio-nine-ruddy-485k6twbuy.vercel.app`. Sans valeur, l'URL
  Vercel automatique est utilisée, puis localhost en dev.
- `NEXT_PUBLIC_GA_ID` : identifiant Google Analytics. Tant qu'il est absent,
  aucun script Analytics n'est chargé.

Un domaine personnalisé pourra être ajouté plus tard, une fois enregistré chez
un registrar : il faudra alors le déclarer dans Vercel, configurer ses DNS et
mettre à jour `NEXT_PUBLIC_SITE_URL`.

## Points encore à confirmer

- **Employeurs et dates des 3 expériences** : volontairement vides et non
  affichés. Les anciennes valeurs du CV sont conservées en commentaire dans
  `src/data/experience.ts`, sans être publiées.
- **Langue et Civilisation arabes** : pas intégrée comme diplôme confirmé ;
  seule la langue arabe figure dans les langues, avec niveau « À confirmer ».
- **Certification en comptabilité** : exclue.
- **Niveaux de compétences** : seuls les niveaux déclarés sont affichés
  (Python, Excel, Mandarin) dans `src/data/education.ts`. Tous les autres
  champs `level` restent vides.
- **Méthode d'envoi du formulaire** : `mailto:` pré-rempli (ouvre l'application
  email du visiteur). Aucun envoi serveur. Si tu veux un envoi direct depuis le
  site plus tard, il faudra ajouter un service (Formspree/Resend) ou une route
  API avec validation et anti-spam côté serveur.
- **Détails des projets** : StockPilot, WhatsAuto, SchoolPay, TeamClock, Kuma et
  Sigui sont documentés. LeadFlow reste sans description (aucun dossier trouvé).
  Les liens des dépôts privés restent à fournir (dépôts privés, non publiés). Les
  statuts « En cours / In progress » sont ceux déclarés par Fodé ; seuls Kuma et
  Sigui affichent un lien public vérifié.

Technologies installées : Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3,
Tailwind CSS 4.3.5, next-intl 4.17.4, Framer Motion 15.0.3, Lucide React 1.94.0,
React Icons 5.7.0 (logos Gmail, WhatsApp, LinkedIn et GitHub dans le contact et
le pied de page).

## Commandes utiles (PowerShell, depuis ce dossier)

```powershell
npm install
npm run dev
npm run build
npm run lint
npm run typecheck
```

Le site de développement est disponible sur http://localhost:3000.

## Arborescence prévue

```
src/
  app/          Routes et layouts (App Router)
  components/   Composants réutilisables
  sections/     Grandes sections de la page
  data/         Données éditoriales (projets, expériences, compétences)
  i18n/         Configuration et traductions
  hooks/        Hooks React personnalisés
  lib/          Utilitaires et logique métier
  types/        Types TypeScript partagés
public/
  images/       Photo de profil et captures de projets
  documents/    CV PDF
  icons/        Favicons et icônes
```

## Étapes

1. ✅ Analyse, architecture et installation des dépendances
2. ✅ Design system, internationalisation et navigation
3. ✅ Section Accueil (Hero) et CV redesigné
4. ✅ À propos, Compétences, Expériences, Formation
5. ✅ Galerie de projets avec filtres
6. ✅ Formulaire de contact et anti-spam (mailto pré-rempli)
7. ✅ SEO, accessibilité, 404 et Analytics optionnel (inactif sans ID)
8. ✅ GitHub et déploiement Vercel
