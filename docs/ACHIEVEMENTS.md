# Achievements Mapping

Ce document relie chaque achievement du sujet a un element concret du projet.

## DevOps

### dockerfiles

- `backend/Dockerfile`
- `frontend/Dockerfile`
- `reverse-proxy/Dockerfile`
- targets dev / prod dans backend et frontend

### containers

- services separes dans `docker-compose.yml`
- `frontend`, `backend`, `db`, `reverse-proxy`

### persistency

- volume `db_data`
- volumes `backend_logs`, `frontend_logs`, `reverse_proxy_logs`

### orchestration

- orchestration via `docker-compose.yml`

### clean_deploy

- environnement standard : `docker-compose.yml`
- environnement production : `docker-compose.prod.yml`

### env_specificity

- variables d'environnement via `.env.example`
- valeurs differenciees selon dev/prod

### secrets

- secrets exclus du versioning via `.gitignore`
- `JWT_SECRET`, mot de passe DB et port documentes dans `.env.example`

### ci_pipeline

- pipeline GitHub Actions : `.github/workflows/ci.yml`
- CI et livraison d'images Docker vers GitHub Container Registry
- workflow de deploiement manuel : `.github/workflows/deploy-prod.yml`

### ci_quality

- la pipeline s'arrete si les tests frontend ou backend echouent
- la publication d'images depend du succes des jobs de tests

## Backend / API

### api_crafting

- API REST fonctionnelle :
  - auth
  - users
  - teams
  - clocks
  - reports

### data_persist

- schema relationnel en PostgreSQL avec `users`, `teams`, `team_members`, `clocks`

### roles

- `employee`
- `manager`
- restrictions d'acces dans les middlewares

### auth_jwt

- token JWT obligatoire pour les routes protegees

### auth_persist

- session persistante via cookie de session

### auth_sec

- `helmet`
- cookie `HttpOnly`
- protection CSRF

### robustness

- gestion d'erreurs API
- validation des payloads

## Frontend

### api_consumption

- le frontend appelle le backend via `frontend/src/api/ApiClient.ts`

### data_viz

- KPI cards
- tableau d'heures
- graphique `HoursBarChart`

### hmi

- ecran d'authentification
- vue employee
- vue manager
- onglets reports / users / teams

### uiux_quality

- interface sombre moderne
- cartes glassmorphism
- formulaires lisibles
- feedback success/error

### code_orga

- client API separe
- tests frontend separes
- composants React decoupes par responsabilite dans `App.tsx`

### maintainability

- noms explicites
- API centralisee
- separation backend/frontend
- validation d'entrees

### framework_front

- React + TypeScript + Vite
- justification dans `docs/TECHNICAL_DOCUMENTATION.md`

### framework_back

- Node.js + Express
- justification dans `docs/TECHNICAL_DOCUMENTATION.md`

### constraints

- stack conforme au sujet :
  - React
  - Express
  - PostgreSQL
  - Docker

## Testing

### tests_sequence

- backend : `backend/tests/health.test.js`
- frontend : `frontend/src/api/ApiClient.test.ts`

### tests_coverage

- backend : `npm test` genere la couverture Jest
- frontend : `npm test` genere la couverture Vitest

### tests_automation

- les tests sont lances automatiquement dans la CI

## Documentation / Evaluation

### doc_basic_

- `README.md`
- `docs/TECHNICAL_DOCUMENTATION.md`

### presentation

- `docs/PRESENTATION_SUPPORT.md`

### argumentation

- justifications techniques incluses dans :
  - `docs/TECHNICAL_DOCUMENTATION.md`
  - `docs/PRESENTATION_SUPPORT.md`

### answers

- `docs/TECHNICAL_ANSWERS.md`

## Versioning

### versioning_basics

- depot Git initialise
- branche `main`
- remote GitHub configure
- `.gitignore` present

Note : la qualite finale de cet achievement depend aussi de la maniere dont les commits et branches seront utilises pendant la suite du projet.
