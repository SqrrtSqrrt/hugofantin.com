# Portfolio hugofantin.com : conception

## Pourquoi

Hugo fait un Master of Cyber Security à Griffith University, après une licence informatique à l'Université de la Nouvelle-Calédonie. Il cherche un premier poste en cybersécurité à la fin de son master (juillet 2028), orienté défense (SOC, analyse, réponse aux incidents), plutôt à Brisbane ou sur la Gold Coast. Le site doit déjà être en ligne et crédible pendant ses études, puis servir pour ses candidatures. Le site est pour les recruteurs : ils y passent peu de temps, souvent sur téléphone, et doivent comprendre en quelques secondes qui il est, ce qu'il cherche et ce qu'il sait faire. Le site est en anglais.

## Objectifs

- Dire en une phrase qui est Hugo, quel poste il cherche, où et à partir de quand (« Master of Cyber Security student at Griffith University, looking for a graduate role in defensive security (SOC, incident response) in Brisbane / Gold Coast from July 2028 »).
- Montrer des projets qui prouvent des compétences en cyber, CargoSentinel en tête.
- Afficher les certifications, y compris celles qui ne sont pas encore obtenues.
- Donner le CV en PDF et un contact à un clic.
- Rendre les mises à jour faciles : ajouter un projet ou une certification revient à créer ou modifier un fichier texte.

## Hors périmètre

- Pas de blog pour l'instant (Astro permettra d'en ajouter un plus tard).
- Pas de formulaire de contact : un lien mailto et LinkedIn suffisent, et ça évite d'avoir un backend ou un service tiers.
- Pas de version française.

## À éviter (le site raterait son but même s'il fonctionne)

- Une intro animée, un écran de chargement ou un effet « terminal de hacker » qui ralentit la lecture ou fait cliché.
- Une liste de quinze projets de même taille où rien ne ressort.
- Des certifications présentées comme obtenues alors qu'elles ne le sont pas.
- Des informations sensibles dans les études de cas : données d'enquête, identifiants, détails de clients.

## Contraintes

- Domaine : `hugofantin.com`, acheté par Hugo. HTTPS obligatoire.
- Hébergement gratuit sur GitHub Pages, déployé par GitHub Actions à chaque push sur `main`.
- Lisible sur mobile, rapide, accessible (contrastes, navigation au clavier, textes alternatifs).
- Aucun pisteur ni analytics tiers. C'est cohérent avec un profil cyber, et ça évite une bannière cookies.

## Approches envisagées

1. **HTML/CSS à la main** : le plus simple et sans build, mais il faudrait recopier le HTML pour chaque page projet.
2. **Astro** (retenu) : projets et certifications en Markdown, une page d'accueil courte et une page détaillée par gros projet. Le build passe par GitHub Actions.
3. **Thème Hugo/Jekyll tout fait** : rapide mais générique, et une section Certifications sur mesure irait contre le thème.

Hugo a choisi Astro, parce que c'est la seule option qui donne à la fois une page d'accueil rapide pour les recruteurs et des études de cas détaillées, avec un contenu facile à mettre à jour.

## Structure

Barre du haut : `Projects` · `Certifications` · `About` · `Resume` (PDF) · `Contact`.

### Page d'accueil (`/`)

```
Hugo Fantin
Master of Cyber Security student · Griffith University
Graduate role in defensive security (SOC, incident response) · Brisbane / Gold Coast · from July 2028
[Resume PDF]  [GitHub]  [LinkedIn]  [Email]

Featured projects
┌─────────────────────────────────────────┐
│ CargoSentinel   (grande carte, capture) │
│ GPS spoofing & jamming detection ...    │
│ Python · FastAPI · threat modelling     │
│ [Case study] [Code]                     │
└─────────────────────────────────────────┘
┌──────────────┐ ┌──────────────┐
│ Hackagou CTF  │ │ ...          │
└──────────────┘ └──────────────┘

Other projects (liste compacte : web, Java, outils)

Certifications (aperçu, lien vers /certifications)

About (3-4 phrases) · Contact
```

### Page Certifications (`/certifications`)

C'est l'onglet demandé par Hugo. Une carte par certification, avec le nom, l'organisme et le statut, regroupées par statut dans cet ordre : `Earned`, `In progress`, `Planned`.

- `Earned` : date d'obtention et lien de vérification (Credly ou autre).
- `In progress` : date visée.
- `Planned` : rien de plus.

Chaque certification est un fichier dans `src/content/certifications/`. Quand Hugo en obtient une, il change `status` et ajoute la date et le lien.

### Pages projet (`/projects/<slug>`)

Uniquement pour les projets mis en avant. La trame est la même pour chacun : le problème, ce que Hugo a fait (son rôle si c'était un travail de groupe), l'approche technique, l'angle sécurité (menaces, choix de défense, limites), le résultat, puis les liens. Les autres projets n'ont pas de page, juste une ligne avec un lien vers le repo.

## Contenu de départ

- **CargoSentinel** (mis en avant) : texte tiré du README et de `docs/threat-model.md`, image `docs/architecture.svg` plus une capture du dashboard. Hackathon Telstra IoT Fest 2026.
- **HacKagou 2025** (mis en avant) : CTF de Nouvelle-Calédonie organisé par OPEN NC, le 1er octobre 2025 à l'Arène du Sud (Païta). Trois heures, scénario d'IA hors de contrôle. Équipe error402 : 21e sur 78 au classement officiel, 1 831 points. Le classement compte 78 équipes contre 62 sur place, parce que des équipes en ligne ont continué après la fin de l'épreuve en présentiel. Formulation prévue : « 21st of 78 teams on the official scoreboard (62 on site, the rest online) ». Catégories : cryptographie, OSINT, forensic, reverse, plus des épreuves physiques (Bluetooth, NFC, RFID) en réseau filaire. La page reprend le texte fourni par Hugo, à condition qu'il confirme le paragraphe de conclusion (premier CTF sur place, rôle dans le choix du master). Elle renvoie vers le classement officiel (https://www.hackagou.nc/edition2025-classement.html) pour prouver la place, et vers la vidéo bilan (https://www.youtube.com/watch?v=S0ffQg7e-Xg) en simple lien, sans l'intégrer dans la page (pas d'iframe YouTube, donc pas de pisteur). Pour l'image : une photo fournie par Hugo, de préférence une où il ou son équipe apparaît, avec le crédit OPEN NC si elle vient de leur galerie. En attendant, une carte sans photo. Pas de flags ni de solutions de challenges encore en ligne.
- **Autres projets** (liste compacte, une ligne chacun) :
  - Référentiel des emplois OPT-NC (projet tutoré) : outil Python Excel → SQL, chatbot RH en React + Supabase pour explorer les fiches de poste. Lien vers le repo public `adriens/referentiel-emplois-opt-nc` ; les repos privés ne sont pas liés.
  - API Spring Boot de librairie (Java), repo public.
  - Async Checker : appli web qui vérifie l'état d'une liste de repos GitHub (repo privé, pas de lien).
- Écartés : `Projet-Info-Groupe-1` (script vidéo), `site-shops` (vide), TP de dev web et de POO (exercices de cours).
- **Certifications** : liste de départ proposée par Claude, à valider par Hugo :
  - ISC2 Certified in Cybersecurity (CC), statut `Planned`. Formation et examen gratuits via le programme ISC2, bonne première ligne sur un CV.
  - CompTIA Security+, statut `Planned`. C'est la certification d'entrée la plus demandée dans les offres cyber en Australie.
  - Security Blue Team BTL1, statut `Planned` : certification pratique côté défense, en accord avec l'orientation de Hugo.

## Contact

- E-mail affiché : `contact@hugofantin.com`, redirigé vers l'adresse Gmail de Hugo chez le registrar (validé par Hugo). L'adresse Gmail n'apparaît nulle part dans le repo.
- LinkedIn : https://www.linkedin.com/in/hugo-fantin-5a11ba374
- GitHub : https://github.com/SqrrtSqrrt

## Choix techniques

- Repo GitHub `SqrrtSqrrt/hugofantin.com` (public), branche `main`, déploiement avec l'action officielle Astro pour GitHub Pages.
- Fichier `public/CNAME` contenant `hugofantin.com`.
- Collections de contenu Astro (`projects`, `certifications`) avec un schéma qui valide les champs, pour qu'un statut mal écrit fasse échouer le build au lieu de s'afficher n'importe comment.
- CSS écrit à la main, sans framework. Thème sombre sobre par défaut, qui suit `prefers-color-scheme`. Une seule police système ou une police auto-hébergée.
- Aucun JavaScript côté client sauf besoin réel.
- Métadonnées pour le partage (Open Graph), favicon, `robots.txt`, `sitemap.xml`.
- CV en PDF dans `public/resume.pdf`, fourni par Hugo.

## Ce qui reste au choix du constructeur

- Les détails visuels : couleurs, typographie, espacements. La direction est sobre, lisible et technique sans faire cliché.
- Le découpage en composants Astro.
- Le texte des cartes des projets secondaires, tiré des README.

## DNS (une fois le site en ligne)

Chez le registrar : quatre enregistrements `A` pour `hugofantin.com` (185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153) et un `CNAME` `www` vers `sqrrtsqrrt.github.io`. Dans GitHub : déclarer le domaine dans les réglages Pages, cocher « Enforce HTTPS » et vérifier le domaine dans les réglages du compte.
