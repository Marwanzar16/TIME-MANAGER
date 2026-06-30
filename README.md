# Time Manager

Application web de gestion du temps de travail realisant un suivi des utilisateurs, des equipes, des pointages et des rapports.

## Objectif

Le projet permet de :

- creer un compte et s'authentifier ;
- gerer deux roles distincts : `employee` et `manager` ;
- pointer des entrees/sorties ;
- gerer des utilisateurs et des equipes ;
- visualiser des indicateurs de pilotage ;
- deployer l'application dans des conteneurs Docker.

## Stack Technique

- Frontend : React + TypeScript + Vite
- Backend : Node.js + Express
- Base de donnees : PostgreSQL
- Reverse proxy : Nginx
- Conteneurisation : Docker / Docker Compose
- CI/CD : GitHub Actions + publication d'images Docker sur GitHub Container Registry

## Architecture

Le projet est compose de 4 services :

- `frontend` : interface web React build puis servie par Nginx
- `backend` : API REST Express
- `db` : PostgreSQL
- `reverse-proxy` : point d'entree unique exposant le frontend et `/api`

## Fonctionnalites

### Authentification

- inscription
- connexion
- deconnexion
- consultation du profil connecte
- persistance de session via cookie JWT

### Utilisateurs

- liste des utilisateurs
- creation d'utilisateurs
- modification d'un utilisateur
- suppression d'un utilisateur

### Equipes

- liste des equipes
- creation d'une equipe
- modification d'une equipe
- suppression d'une equipe

### Pointages

- ajout d'un pointage `IN/OUT`
- consultation de l'historique des pointages d'un utilisateur

### Rapports

- nombre total d'utilisateurs
- nombre total d'equipes
- nombre de pointages sur 7 jours
- calcul des heures par utilisateur sur 7 jours
- affichage tabulaire et graphique

## Lancement En Developpement

1. Copier `.env.example` vers `.env`
2. Adapter les variables si besoin
3. Lancer :

```bash
docker compose up --build
```

Par defaut, l'application est accessible sur :

- `http://localhost:8081`

## Lancement En Production

```bash
docker compose -f docker-compose.prod.yml pull
docker compose -f docker-compose.prod.yml up -d
```

## CI/CD

Le projet inclut une pipeline GitHub Actions qui :

- execute les tests backend ;
- execute les tests frontend ;
- build le frontend ;
- publie automatiquement les images Docker `backend`, `frontend` et `reverse-proxy` sur `ghcr.io` lors d'un push sur `main`.
- propose un workflow manuel de deploiement via SSH pour un serveur distant.

Exemples d'images publiees :

- `ghcr.io/<owner>/tdev700-backend:latest`
- `ghcr.io/<owner>/tdev700-frontend:latest`
- `ghcr.io/<owner>/tdev700-reverse-proxy:latest`

Secrets attendus pour le workflow de deploiement :

- `DEPLOY_HOST`
- `DEPLOY_USER`
- `DEPLOY_SSH_KEY`
- `DEPLOY_PATH`
- `GHCR_TOKEN`

## Commandes Utiles

### Backend

```bash
cd backend
npm install
npm test
```

### Frontend

```bash
cd frontend
npm install
npm test
npm run build
```

## Documentation Complementaire

- `docs/TECHNICAL_DOCUMENTATION.md`
- `docs/ACHIEVEMENTS.md`
- `docs/PRESENTATION_SUPPORT.md`
- `docs/TECHNICAL_ANSWERS.md`
