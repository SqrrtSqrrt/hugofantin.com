# Portfolio hugofantin.com Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Un site portfolio statique en anglais sur `hugofantin.com`, qui montre aux recruteurs cyber qui est Hugo Fantin, ses projets et ses certifications.

**Architecture:** Site Astro statique. Les projets et les certifications sont des collections de contenu en Markdown, avec un schéma Zod qui fait échouer le build en cas d'erreur. Les tests lisent le HTML produit dans `dist/` avec `node:test`. GitHub Actions construit le site, lance les tests et le déploie sur GitHub Pages.

**Tech Stack:** Astro 7, `@astrojs/sitemap`, Node 22, `node:test`, CSS écrit à la main, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-08-portfolio-design.md` (copié dans le repo à la tâche 1).

## Global Constraints

- Site entièrement en anglais. Domaine `hugofantin.com`, HTTPS.
- Aucun script, police, iframe ou pisteur tiers. Aucun JavaScript côté client, sauf besoin réel.
- Adresse de contact affichée : `contact@hugofantin.com`. Aucune adresse Gmail ne doit apparaître dans le repo.
- LinkedIn : `https://www.linkedin.com/in/hugo-fantin-5a11ba374`. GitHub : `https://github.com/SqrrtSqrrt`.
- Accroche : « Master of Cyber Security student · Griffith University » puis « Graduate role in defensive security (SOC, incident response) · Brisbane / Gold Coast · from July 2028 ».
- Statuts de certification, exactement : `earned`, `in-progress`, `planned`, affichés « Earned », « In progress », « Planned », dans cet ordre.
- Pas d'intro animée, pas d'écran de chargement, pas d'esthétique « terminal de hacker ». Thème sombre sobre qui suit `prefers-color-scheme`.
- Pas de flags ni de solutions de CTF, pas de lien vers un repo privé.
- Commits en Conventional Commits.

## Review Focus

1. Pas encore de `public/resume.pdf` : le bouton Resume ne doit pas s'afficher (pas de lien mort). → test en tâche 3.
2. Une certification `planned` sans date ni lien : la carte s'affiche quand même, sans « undefined » ni champ vide. → test en tâche 4.
3. Un projet `draft: true` : ni carte ni page dans `dist/`. → test en tâche 5.
4. Écran de téléphone de 360 px : rien ne déborde horizontalement. → vérification en tâche 6.
5. Requêtes vers des tiers (polices, iframe YouTube, analytics) : aucune dans le HTML généré. → test en tâche 6.

---

### Task 1: Squelette Astro, tests et déploiement

**Files:**
- Create: `package.json`, `astro.config.mjs`, `tsconfig.json`, `.gitignore`, `public/CNAME`, `public/robots.txt`, `src/layouts/Base.astro`, `src/pages/index.astro`, `tests/helpers.mjs`, `tests/site.test.mjs`, `.github/workflows/deploy.yml`, `README.md`, `docs/superpowers/specs/2026-12-08-portfolio-design.md`, `docs/superpowers/plans/2026-12-08-portfolio-plan.md`

**Interfaces:**
- Produces: `Base.astro` avec les props `{ title: string; description: string; path: string }`. Il rend `<html lang="en">`, le `<head>` (title, meta description, canonical `https://hugofantin.com${path}`, balises Open Graph) et un `<slot/>` entre l'en-tête et le pied de page.
- Produces: `tests/helpers.mjs` exporte `readPage(route: string): string`, qui lit `dist/<route>/index.html` (ou `dist/index.html` pour `/`), et `distExists(rel: string): boolean`.
- Produces: scripts npm `build` (`astro build`), `test` (`node --test tests/`), `check` (`npm run build && npm test`).

- [ ] **Step 1:** Créer le projet en local dans `/home/user/hugofantin.com` avec `npm create astro@latest -- --template minimal --no-install --no-git --skip-houston`, puis `npm install` et `npm install @astrojs/sitemap`. Dans `astro.config.mjs` : `site: 'https://hugofantin.com'` et l'intégration sitemap.
- [ ] **Step 2: Écrire le test qui échoue** dans `tests/site.test.mjs` :
  - `home page is English and canonical` : `readPage('/')` contient `<html lang="en"` et `<link rel="canonical" href="https://hugofantin.com/"`.
  - `CNAME targets the domain` : `dist/CNAME` vaut exactement `hugofantin.com` (après trim).
  - `sitemap is generated` : `distExists('sitemap-index.xml')`.
  - `personal gmail never leaks` : aucun fichier de `dist/` ne contient `(adresse Gmail personnelle)`.
- [ ] **Step 3:** `npm run check`. Attendu : échec sur la balise canonical.
- [ ] **Step 4:** Écrire `Base.astro`, une `index.astro` qui l'utilise, `public/CNAME` et `public/robots.txt` (`Sitemap: https://hugofantin.com/sitemap-index.xml`).
- [ ] **Step 5:** `npm run check`. Attendu : 4 tests passent.
- [ ] **Step 6:** Ajouter `.github/workflows/deploy.yml` : sur push vers `main`, `actions/checkout`, `actions/setup-node` (Node 22), `npm ci`, `npm run check`, puis `actions/upload-pages-artifact` (`path: dist`) et `actions/deploy-pages`. Permissions `pages: write` et `id-token: write`. Pas de `withastro/action`, pour que les tests tournent avant le déploiement.
- [ ] **Step 7:** Copier la conception et ce plan dans `docs/superpowers/`. Écrire un `README.md` court : comment lancer, comment ajouter un projet ou une certification.
- [ ] **Step 8:** `git init -b main`, puis commit `chore: scaffold Astro site with tests and Pages deploy`.

### Task 2: Collections de contenu

**Files:**
- Create: `src/content.config.ts`, `src/lib/content.ts`, `src/content/projects/*.md`, `src/content/certifications/*.md`, `tests/content.test.mjs`

**Interfaces:**
- Produces, collection `projects`, schéma :
  `{ title: string; summary: string; tags: string[]; featured: boolean; order: number; draft: boolean (default false); repo?: url; links?: { label: string; url: url }[]; image?: image(); imageAlt?: string; imageCredit?: string }`. Le corps Markdown est l'étude de cas (utilisé seulement si `featured`).
- Produces, collection `certifications`, schéma :
  `{ name: string; issuer: string; status: 'earned' | 'in-progress' | 'planned'; date?: string (format 'YYYY-MM'); verifyUrl?: url }`. Refinement : `earned` exige `date` et `verifyUrl`.
- Produces dans `src/lib/content.ts` :
  - `getPublishedProjects(): Promise<Project[]>` : sans les brouillons, triés par `order` croissant.
  - `getCertificationGroups(): Promise<{ status: Status; label: string; items: Cert[] }[]>` : groupes dans l'ordre earned, in-progress, planned, sans les groupes vides.

- [ ] **Step 1: Écrire le contenu.** Projets :
  - `cargosentinel.md` : featured, order 1, tags `Python, FastAPI, Threat modelling, IoT`, repo `https://github.com/SqrrtSqrrt/cargo-sentinel`. Étude de cas tirée du README et de `docs/threat-model.md` de cargo-sentinel, selon la trame de la conception (problem, what I did, technical approach, security angle, outcome). Image `docs/architecture.svg` copiée dans `src/assets/`.
  - `hackagou-2025.md` : featured, order 2, tags `CTF, Crypto, OSINT, Forensics, Reverse engineering`. Corps : le texte HacKagou fourni par Hugo, sans changement de fond, avec la ligne de classement « 21st of 78 teams on the official scoreboard (62 on site, the rest online), 1,831 points ». Liens : « Official scoreboard » vers `https://www.hackagou.nc/edition2025-classement.html` et « Event recap video » vers `https://www.youtube.com/watch?v=S0ffQg7e-Xg`. Pas d'image tant que Hugo n'en a pas fourni.
  - `opt-nc-jobs.md` (order 3), `spring-library-api.md` (order 4), `async-checker.md` (order 5) : non featured. Résumés d'une phrase tirés de la conception. Repo seulement pour `adriens/referentiel-emplois-opt-nc` et `SqrrtSqrrt/javaspringboot-librairie`.

  Certifications, toutes `planned` : `isc2-cc.md` (ISC2 Certified in Cybersecurity, ISC2), `comptia-security-plus.md` (CompTIA Security+, CompTIA), `btl1.md` (Blue Team Level 1, Security Blue Team).
- [ ] **Step 2: Écrire le test qui échoue** `tests/content.test.mjs` : `an earned certification without verifyUrl fails the build`. Il copie le projet dans un dossier temporaire (`fs.cpSync`, sans `node_modules`, qui est lié par symlink), y ajoute `src/content/certifications/bad.md` avec `status: earned` sans `verifyUrl`, lance `astro build` avec `spawnSync` et vérifie que le code de sortie est différent de 0. Deuxième test : la même chose avec `status: done`.
- [ ] **Step 3:** `npm test`. Attendu : échec, parce que la collection n'existe pas encore et que le build passe.
- [ ] **Step 4:** Écrire `src/content.config.ts` (loader `glob`, API des collections d'Astro 7) et `src/lib/content.ts`.
- [ ] **Step 5:** `npm run check`. Attendu : tous les tests passent.
- [ ] **Step 6:** Commit `feat: add project and certification collections`.

### Task 3: Page d'accueil

**Files:**
- Create: `src/components/Hero.astro`, `src/components/ProjectCard.astro`, `src/components/ProjectList.astro`, `src/components/CertCard.astro`, `src/components/Header.astro`, `src/components/Footer.astro`, `src/lib/site.ts`
- Modify: `src/pages/index.astro`, `src/layouts/Base.astro`
- Test: `tests/home.test.mjs`

**Interfaces:**
- Consumes: `getPublishedProjects`, `getCertificationGroups` (tâche 2), `Base.astro` (tâche 1).
- Produces: `src/lib/site.ts` exporte `SITE = { name, tagline, subline, email: 'contact@hugofantin.com', linkedin, github }` avec les valeurs des Global Constraints, et `hasResume: boolean`, qui vaut `fs.existsSync('public/resume.pdf')` au moment du build.
- Produces: `CertCard.astro` avec la prop `{ cert: Cert }`, réutilisée à la tâche 4.

- [ ] **Step 1: Écrire le test qui échoue** `tests/home.test.mjs` sur `readPage('/')` :
  - `hero states who and what` : contient `Hugo Fantin`, `Griffith University`, `defensive security`, `July 2028`, `Brisbane / Gold Coast`.
  - `featured projects come first, in order` : la position de `CargoSentinel` est avant celle de `HacKagou 2025`, elle-même avant `Other projects`.
  - `case study links exist` : contient `href="/projects/cargosentinel/"` et `href="/projects/hackagou-2025/"`.
  - `contact links` : contient `mailto:contact@hugofantin.com`, l'URL LinkedIn et l'URL GitHub.
  - `no resume button without a PDF` : ne contient pas `resume.pdf` (le fichier n'existe pas encore).
  - `certifications preview links to the full page` : contient `href="/certifications/"` et `Planned`.
- [ ] **Step 2:** `npm run check`. Attendu : échec sur le hero.
- [ ] **Step 3:** Écrire les composants et la page. Ordre des sections : Hero (nom, deux lignes d'accroche, boutons Resume si `hasResume`, GitHub, LinkedIn, Email), Featured projects (grandes cartes, image si présente, tags, « Case study » et « Code »), Other projects (liste compacte), Certifications (aperçu avec les `CertCard`, lien « All certifications »), About (3-4 phrases : licence informatique à l'Université de la Nouvelle-Calédonie, master à Griffith, intérêt pour la défense), Contact. Navigation du Header : Projects (`/#projects`), Certifications (`/certifications/`), About (`/#about`), Resume (si `hasResume`), Contact (`/#contact`).
- [ ] **Step 4:** `npm run check`. Attendu : tous les tests passent.
- [ ] **Step 5:** Commit `feat: build home page`.

### Task 4: Page Certifications

**Files:**
- Create: `src/pages/certifications.astro`
- Test: `tests/certifications.test.mjs`

**Interfaces:**
- Consumes: `getCertificationGroups`, `CertCard`.

- [ ] **Step 1: Écrire le test qui échoue** sur `readPage('/certifications')` :
  - `lists every certification` : contient `ISC2 Certified in Cybersecurity`, `CompTIA Security+` et `Blue Team Level 1`.
  - `empty groups are hidden` : ne contient ni `Earned` ni `In progress` comme titre de groupe (`<h2`).
  - `no empty fields` : ne contient ni `undefined`, ni `null`, ni `Target: <`.
  - `nav marks the current page` : contient `aria-current="page"` sur le lien Certifications.
- [ ] **Step 2:** `npm run check`. Attendu : échec (page absente).
- [ ] **Step 3:** Écrire la page : un `<h2>` par groupe non vide, puis une grille de `CertCard`. Sur la carte : le nom, l'organisme et le badge de statut. Pour `in-progress` avec une date : « Target: Mar 2027 ». Pour `earned` : « Earned Mar 2027 » et un lien « Verify ». Ajouter l'`aria-current` dans `Header.astro` à partir de la prop `path`.
- [ ] **Step 4:** `npm run check`. Attendu : tous les tests passent.
- [ ] **Step 5:** Commit `feat: add certifications page`.

### Task 5: Pages d'étude de cas

**Files:**
- Create: `src/pages/projects/[slug].astro`
- Test: `tests/projects.test.mjs`

**Interfaces:**
- Consumes: `getPublishedProjects`.

- [ ] **Step 1: Écrire le test qui échoue** :
  - `featured projects get a page` : `readPage('/projects/cargosentinel')` et `readPage('/projects/hackagou-2025')` existent et contiennent un `<h1>` avec leur titre.
  - `non-featured projects get no page` : `distExists('projects/async-checker/index.html')` est faux.
  - `drafts are not published` : copier le projet en temporaire (même méthode qu'à la tâche 2), ajouter `draft-test.md` avec `featured: true, draft: true`, lancer le build, vérifier que `projects/draft-test` n'existe pas et que `Draft test` n'apparaît pas sur l'accueil.
  - `hackagou proof links` : la page HacKagou contient l'URL du classement, l'URL YouTube en simple lien, `21st of 78` et aucun `<iframe`.
- [ ] **Step 2:** `npm run check`. Attendu : échec.
- [ ] **Step 3:** Écrire `[slug].astro` : `getStaticPaths` sur les projets publiés et featured. Contenu : le titre, le résumé, les tags, l'image (via `astro:assets`, avec `imageAlt` et le crédit si présent), le corps Markdown rendu, puis les liens (repo et `links`).
- [ ] **Step 4:** `npm run check`. Attendu : tous les tests passent.
- [ ] **Step 5:** Commit `feat: add project case study pages`.

### Task 6: Style, accessibilité et garde-fous

**Files:**
- Create: `src/styles/global.css`, `public/favicon.svg`, `public/og.png` (1200×630, nom et accroche sur fond sombre, généré une fois avec Playwright depuis une page HTML locale), `tests/hygiene.test.mjs`, `tests/mobile.mjs`
- Modify: `src/layouts/Base.astro`

- [ ] **Step 1: Écrire le test qui échoue** `tests/hygiene.test.mjs` sur toutes les pages HTML de `dist/` :
  - `no third-party requests` : aucun `src=` ni `<link href=` ne pointe vers un domaine externe (les `<a href>` sont autorisés). Aucun `<iframe`.
  - `images have alt text` : chaque `<img` a un `alt=` non vide.
  - `one h1 per page`.
  - `og image is set` : la balise `og:image` vaut `https://hugofantin.com/og.png`.
- [ ] **Step 2:** `npm run check`. Attendu : échec sur l'image Open Graph.
- [ ] **Step 3:** Écrire `global.css` : polices système, variables de couleur pour le thème sombre et le thème clair (`prefers-color-scheme`), contraste AA, focus visible, `max-width` de 72ch pour le texte, grille de cartes qui passe à une colonne sous 640px. Ajouter le favicon et l'image OG dans `Base.astro`.
- [ ] **Step 4:** `npm run check`. Attendu : tous les tests passent.
- [ ] **Step 5:** `tests/mobile.mjs` (script Playwright, lancé à la main et pas en CI) : lancer `astro preview`, ouvrir chaque page à 360×740 et vérifier que `document.documentElement.scrollWidth <= 360`. Faire une capture à 360 px et une à 1280 px de l'accueil pour la relecture. Commande : `node tests/mobile.mjs`. Attendu : `OK` pour chaque page.
- [ ] **Step 6:** Commit `feat: add styles, favicon and hygiene checks`.

### Task 7: Mise en ligne

Cette tâche agit sur le compte GitHub de Hugo, avec son accord donné lors de la validation de la conception.

- [ ] **Step 1:** Créer le repo `SqrrtSqrrt/hugofantin.com` avec `gh api user/repos -f name=hugofantin.com -F private=true`, puisque cette session ne peut créer que des repos privés. L'attacher avec `add_repo` (accès push) et pousser `main`. Demander ensuite à Hugo de le passer en public (Settings → General → Change visibility), parce que GitHub Pages gratuit exige un repo public. Attendre sa confirmation avant l'étape 2.
- [ ] **Step 2:** Activer Pages avec la source GitHub Actions (`gh api -X POST repos/SqrrtSqrrt/hugofantin.com/pages -f build_type=workflow`) et déclarer le domaine (`-X PUT .../pages -f cname=hugofantin.com`).
- [ ] **Step 3:** Vérifier que le workflow passe et que `https://sqrrtsqrrt.github.io/` redirige vers le domaine.
- [ ] **Step 4:** Donner à Hugo les réglages à faire lui-même : DNS chez le registrar (4 `A` : 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153 ; `CNAME www` vers `sqrrtsqrrt.github.io`), redirection de `contact@hugofantin.com` vers son Gmail, vérification du domaine dans les réglages du compte GitHub, puis « Enforce HTTPS » une fois le certificat émis.
