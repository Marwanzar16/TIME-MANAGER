# Technical Answers

Ce document prepare des reponses concises pour les questions techniques les plus probables.

## Ops Question

### Pourquoi utiliser Docker Compose plutot qu'un simple lancement manuel des services ?

Docker Compose permet de declarer toute la stack dans un seul fichier : base de donnees, backend, frontend et reverse proxy. Cela garantit un environnement identique pour tous les correcteurs, simplifie les dependances inter-services, automatise les volumes et reseaux, et facilite la separation dev/prod.

## Backend Question

### Pourquoi avoir choisi JWT avec cookie HttpOnly et protection CSRF ?

Le JWT permet de transporter l'identite et le role de l'utilisateur dans un token signe. Le stockage en cookie `HttpOnly` limite l'exposition du token au JavaScript du navigateur. Comme un cookie peut etre automatiquement envoye par le navigateur, une protection CSRF a ete ajoutee avec un second token lu cote client et renvoye dans le header `x-csrf-token`.

## Frontend Question

### Pourquoi React + TypeScript + Vite pour ce projet ?

React permet de structurer l'interface en composants reutilisables, TypeScript limite les erreurs de typage et rend l'interface plus robuste, et Vite apporte un cycle de developpement tres rapide ainsi qu'un build efficace. Ce choix offre un bon compromis entre rapidite de developpement, lisibilite du code et maintenabilite.

## Additional Questions

### Comment fonctionne le pointage IN / OUT ?

Quand un utilisateur clique sur `Pointer`, le backend regarde le dernier pointage de cet utilisateur. Si le dernier etat est `IN`, le nouveau pointage devient `OUT`. Sinon, il devient `IN`. Cette logique permet d'alterner simplement les entrees et sorties.

### Pourquoi PostgreSQL plutot qu'une base NoSQL ?

Le domaine contient des relations tres claires entre utilisateurs, equipes, membres d'equipes et pointages. Une base relationnelle est mieux adaptee pour garantir la coherence des liens, eviter la redondance et simplifier les requetes de reporting.

### Comment la CI garantit-elle une qualite minimale ?

La CI installe les dependances, lance les tests backend et frontend, genere la couverture, puis build le frontend. Si une etape echoue, la pipeline s'arrete. Cela evite d'integrer un code qui ne compile pas ou qui casse les tests.
