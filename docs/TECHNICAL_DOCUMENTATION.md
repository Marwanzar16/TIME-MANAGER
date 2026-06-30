# Technical Documentation

## 1. Project Overview

Time Manager est une application web permettant de suivre le temps de travail d'utilisateurs relies a des equipes. Le projet suit une architecture separee frontend / backend / base de donnees / reverse proxy.

Le but est de repondre aux contraintes suivantes :

- fournir un frontend web ;
- fournir une API REST ;
- securiser l'acces avec JWT ;
- utiliser Docker Compose ;
- persister les donnees ;
- distinguer les droits entre employe et manager ;
- fournir une integration continue et une base de deploiement continu.

## 2. Technical Choices

### Frontend: React + TypeScript + Vite

Choix retenu pour les raisons suivantes :

- React permet de construire une interface modulaire et reactive ;
- TypeScript limite les erreurs de typage et rend le code plus maintenable ;
- Vite accelere fortement le developpement et le build frontend.

Ce choix respecte les technologies autorisees par le sujet : React est explicitement permis et TypeScript est autorise.

### Backend: Node.js + Express

Choix retenu pour les raisons suivantes :

- Express est rapide a mettre en place pour une API REST ;
- l'ecosysteme Node.js fournit facilement l'authentification JWT, la validation et les tests ;
- cette stack est adaptee a un projet de taille moyenne avec iteration rapide.

Node.js / Express font partie des technologies backend autorisees.

### Database: PostgreSQL

Choix retenu pour les raisons suivantes :

- base relationnelle adaptee aux entites `users`, `teams`, `team_members`, `clocks` ;
- coherence des relations et reduction de la redondance ;
- requetes simples pour les rapports.

PostgreSQL respecte la contrainte SQL du sujet.

### Reverse Proxy: Nginx

Choix retenu pour les raisons suivantes :

- point d'entree unique pour le frontend et l'API ;
- standard de deploiement simple et fiable ;
- facilite un mode production realiste.

## 3. Architecture

### Logical Architecture

```text
Browser
  |
  v
Reverse Proxy (Nginx)
  |-- /        -> Frontend static files
  `-- /api     -> Backend Express
                    |
                    v
                 PostgreSQL
```

### Docker Services

- `frontend`
- `backend`
- `db`
- `reverse-proxy`

Des fichiers distincts existent pour les contextes :

- `docker-compose.yml` : environnement standard / developpement
- `docker-compose.prod.yml` : environnement de production

## 4. Data Model

### Tables

#### `users`

- `id`
- `first_name`
- `last_name`
- `email`
- `phone`
- `username`
- `password_hash`
- `role`
- `created_at`

#### `teams`

- `id`
- `name`
- `description`
- `manager_id`
- `created_at`

#### `team_members`

- `team_id`
- `user_id`

#### `clocks`

- `id`
- `user_id`
- `status`
- `time`

### Schema

```text
users (1) --------< teams.manager_id
users (1) --------< clocks.user_id
users (n) ----< team_members >---- (n) teams
```

Ce schema evite la duplication de donnees et conserve des relations coherentes entre utilisateurs, equipes et pointages.

## 5. Security

### Authentication

- mot de passe chiffre avec `bcryptjs`
- JWT genere cote backend
- session conservee via cookie `HttpOnly`

### Authorization

- deux roles :
  - `employee`
  - `manager`
- les managers peuvent acceder aux routes de gestion et de reporting
- les employees sont limites a leurs propres donnees

### Protections

- `helmet` ajoute des headers de securite ;
- cookie `HttpOnly` pour proteger le token de session ;
- cookie CSRF + header `x-csrf-token` pour proteger les requetes non idempotentes ;
- validation des payloads avec `zod`.

## 6. Backend API

### Auth

- `POST /auth/register`
- `POST /auth/login`
- `GET /auth/me`
- `POST /auth/logout`

### Users

- `GET /users`
- `POST /users`
- `PUT /users/:id`
- `DELETE /users/:id`
- `GET /users/:id/clocks`

### Teams

- `GET /teams`
- `POST /teams`
- `PUT /teams/:id`
- `DELETE /teams/:id`

### Clocks

- `POST /clocks`

### Reports

- `GET /reports`

## 7. Frontend Views

### Public View

- creation de compte
- connexion

### Employee View

- visualisation de son statut
- bouton de pointage
- affichage du dernier pointage

### Manager View

- onglet `Reports`
- onglet `Users`
- onglet `Teams`
- tableau de donnees
- graphique d'heures par utilisateur

## 8. Persistency

### Database Persistency

Le service PostgreSQL utilise un volume Docker dedie :

- `db_data`

### Log Persistency

Des volumes de logs existent pour :

- `backend_logs`
- `frontend_logs`
- `reverse_proxy_logs`

Les logs backend sont ecrits dans un fichier applicatif et affiches aussi dans la sortie standard.

## 9. Continuous Integration And Delivery

### Continuous Integration

La CI GitHub Actions :

- installe les dependances backend ;
- lance les tests backend avec couverture ;
- installe les dependances frontend ;
- lance les tests frontend avec couverture ;
- build le frontend.

### Continuous Delivery

La meme pipeline publie automatiquement les images Docker applicatives sur GitHub Container Registry (`ghcr.io`) lors d'un push sur la branche `main` :

- `ghcr.io/<owner>/tdev700-backend`
- `ghcr.io/<owner>/tdev700-frontend`
- `ghcr.io/<owner>/tdev700-reverse-proxy`

Cette approche apporte :

- une trace claire des versions d'images ;
- un artefact de deploiement reutilisable ;
- une separation plus nette entre integration et livraison.

Le projet conserve `docker-compose.prod.yml` comme support de deploiement cote serveur.

Un second workflow manuel `deploy-prod.yml` permet en plus un deploiement distant par SSH si les secrets GitHub suivants sont renseignes :

- `DEPLOY_HOST`
- `DEPLOY_USER`
- `DEPLOY_SSH_KEY`
- `DEPLOY_PATH`
- `GHCR_TOKEN`

## 10. Maintainability

Des choix ont ete faits pour garder le code lisible :

- validation centralisee des entrees ;
- separation backend/frontend ;
- separation des routes par domaine ;
- client API dedie cote frontend ;
- styles et composants React organises par responsabilite.

## 11. Limits And Possible Improvements

Les ameliorations possibles sont les suivantes :

- plus de tests metier et d'integration ;
- gestion complete des membres d'equipe dans l'UI ;
- dashboards encore plus riches ;
- linter dedie dans la CI ;
- instrumentation plus poussee des logs.
