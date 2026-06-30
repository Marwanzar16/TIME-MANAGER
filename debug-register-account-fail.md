# Debug Session: register-account-fail
- **Status**: [OPEN]
- **Issue**: La creation de compte echoue depuis l'interface web alors qu'un utilisateur devrait pouvoir s'inscrire.
- **Debug Server**: http://127.0.0.1:7777/event
- **Log File**: .dbg/trae-debug-log-register-account-fail.ndjson

## Reproduction Steps
1. Lancer le projet avec Docker Compose.
2. Ouvrir l'application web.
3. Remplir le formulaire d'inscription.
4. Cliquer sur le bouton d'envoi.
5. Observer que le compte n'est pas cree.

## Hypotheses & Verification
| ID | Hypothesis | Likelihood | Effort | Evidence |
|----|------------|------------|--------|----------|
| A | Le frontend n'envoie pas le payload attendu par `/auth/register` | High | Low | Rejected: l'erreur observee est une erreur PostgreSQL `28P01`, pas une validation du payload |
| B | La requete est rejetee par une contrainte CSRF/cookie avant d'atteindre la logique d'inscription | High | Low | Rejected: aucune reponse `403 csrf_failed`, les logs montrent une erreur DB |
| C | Le backend echoue pendant l'insertion SQL ou le hash du mot de passe | Medium | Low | Confirmed: `password authentication failed for user "epitech"` cote backend et base |
| D | Le reverse proxy redirige mal `/api/auth/register` | Medium | Low | Rejected: le backend est bien atteint et journalise l'erreur |
| E | Une erreur frontend masque une reponse backend valide ou invalide | Medium | Low | Inconclusive: l'UI n'aide pas a comprendre, mais ce n'est pas la cause racine |

## Log Evidence

Instrumentation added in:

- `frontend/src/api/ApiClient.ts`
- `frontend/src/ui/App.tsx`
- `backend/src/routes/auth.js`
- backend log: `password authentication failed for user "epitech"`
- db log: `PostgreSQL Database directory appears to contain a database; Skipping initialization`
- db log: `FATAL: password authentication failed for user "epitech"`

## Verification Conclusion

La base PostgreSQL reutilise un volume deja initialise avec un ancien mot de passe. Le backend demarre avec `POSTGRES_PASSWORD=change_me`, mais la base existante attend un autre secret. Tant que ce decalage n'est pas corrige, aucune creation de compte ne peut fonctionner.
