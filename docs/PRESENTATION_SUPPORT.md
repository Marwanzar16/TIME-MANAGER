# Presentation Support

Ce document remplace la soutenance orale et sert de support de demonstration.

## 1. Elevator Pitch

Time Manager est une application web de gestion du temps de travail permettant a des employes de pointer et a des managers de piloter utilisateurs, equipes et indicateurs, dans une architecture conteneurisee et securisee.

## 2. Problem Solved

Le projet repond a trois besoins :

- authentifier des utilisateurs avec des droits differents ;
- enregistrer proprement des pointages en base ;
- exposer et consommer une API REST dans une application web moderne.

## 3. Why This Architecture

### Separation of Concerns

- le frontend s'occupe uniquement de l'interface ;
- le backend s'occupe de la logique metier et de la securite ;
- PostgreSQL s'occupe de la persistance ;
- Nginx centralise l'acces.

### Dockerization

- facilite le deploiement ;
- garantit un environnement reproductible ;
- rend la stack facilement testable et montrable.

### React + Vite

- interface rapide a developper ;
- typage TypeScript ;
- tres bon compromis entre vitesse et maintenabilite.

### Express + PostgreSQL

- API REST simple, lisible et rapide a faire evoluer ;
- modele relationnel adapte aux users, teams et clocks.

## 4. Demo Scenario

### Step 1 - Start

Lancer :

```bash
docker compose up --build
```

Puis ouvrir :

```text
http://localhost:8081
```

### Step 2 - Register

- creer un premier compte ;
- montrer qu'il devient `manager` ;
- expliquer que cela permet de bootstrap l'application.

### Step 3 - Manager Dashboard

- ouvrir l'onglet `Reports` ;
- montrer les KPI ;
- montrer le graphique et le tableau ;
- expliquer que les donnees proviennent du backend via `/api/reports`.

### Step 4 - Users

- ouvrir l'onglet `Users` ;
- creer un nouvel employee ;
- rafraichir et montrer qu'il apparait dans la liste.

### Step 5 - Teams

- ouvrir l'onglet `Teams` ;
- creer une equipe ;
- montrer la suppression.

### Step 6 - Employee Flow

- se connecter avec un compte employee ;
- cliquer sur `Pointer` ;
- montrer le dernier pointage ;
- expliquer la logique `IN / OUT`.

## 5. Strong Points To Highlight

- architecture propre frontend/backend/db/proxy ;
- authentification securisee ;
- roles clairement identifies ;
- API REST complete sur le minimum attendu ;
- dockerisation complete ;
- pipeline CI fournie ;
- documentation detaillee.

## 6. Key Arguments

### Why JWT in Cookie

- persistance de session ;
- plus proche d'un fonctionnement applicatif reel ;
- combinaison possible avec `HttpOnly` et protection CSRF.

### Why PostgreSQL

- relations claires ;
- integrite des donnees ;
- schema lisible pour les correcteurs.

### Why Docker Compose

- deploiement local simple ;
- reproductibilite ;
- preuve d'orchestration.

## 7. Limits Acknowledged

Le projet remplit le coeur fonctionnel attendu. Des ameliorations sont encore possibles :

- plus de tests d'integration ;
- gestion plus fine des membres d'equipe ;
- dashboards plus riches ;
- plus de couverture de tests.

Ces limites sont connues, mais n'empechent pas la demonstration des fonctionnalites majeures et des attendus techniques du sujet.
