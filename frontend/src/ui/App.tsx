import React, { useEffect, useMemo, useState } from "react";
import { ApiClient } from "../api/ApiClient";

type User = {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  username: string;
  role: "employee" | "manager";
};

type MessageKind = "ok" | "error";

const ui = {
  page: {
    minHeight: "100vh",
    padding: "28px 16px",
    background:
      "radial-gradient(900px 500px at 20% 10%, rgba(99,102,241,0.20), transparent 55%), radial-gradient(900px 500px at 90% 20%, rgba(16,185,129,0.18), transparent 55%), #0b1020",
    color: "#e5e7eb",
    fontFamily:
      'ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, "Apple Color Emoji", "Segoe UI Emoji"'
  } satisfies React.CSSProperties,
  container: { maxWidth: 980, margin: "0 auto" } satisfies React.CSSProperties,
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    marginBottom: 18
  } satisfies React.CSSProperties,
  brand: { display: "flex", alignItems: "center", gap: 10 } satisfies React.CSSProperties,
  logo: {
    width: 40,
    height: 40,
    borderRadius: 12,
    background: "linear-gradient(135deg, rgba(99,102,241,1), rgba(16,185,129,1))",
    boxShadow: "0 12px 30px rgba(0,0,0,0.25)"
  } satisfies React.CSSProperties,
  title: { fontSize: 18, fontWeight: 750, letterSpacing: "-0.02em" } satisfies React.CSSProperties,
  subtitle: { fontSize: 13, opacity: 0.75, marginTop: 2 } satisfies React.CSSProperties,
  grid: {
    display: "grid",
    gap: 14,
    gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))"
  } satisfies React.CSSProperties,
  card: {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.10)",
    borderRadius: 16,
    padding: 18,
    boxShadow: "0 20px 60px rgba(0,0,0,0.35)",
    backdropFilter: "blur(10px)"
  } satisfies React.CSSProperties,
  badge: {
    display: "inline-flex",
    alignItems: "center",
    padding: "6px 10px",
    borderRadius: 999,
    fontSize: 12,
    background: "rgba(99,102,241,0.20)",
    border: "1px solid rgba(99,102,241,0.35)",
    color: "#c7d2fe"
  } satisfies React.CSSProperties,
  label: { fontSize: 12, opacity: 0.8, marginBottom: 6 } satisfies React.CSSProperties,
  input: {
    padding: "10px 12px",
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.06)",
    color: "#e5e7eb",
    outline: "none",
    width: "100%"
  } satisfies React.CSSProperties,
  button: {
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "rgba(255,255,255,0.08)",
    color: "#e5e7eb",
    padding: "10px 12px",
    cursor: "pointer"
  } satisfies React.CSSProperties,
  ghostButton: {
    borderRadius: 12,
    border: "1px solid rgba(255,255,255,0.14)",
    background: "transparent",
    color: "#e5e7eb",
    padding: "10px 12px",
    cursor: "pointer"
  } satisfies React.CSSProperties,
  primaryButton: {
    borderRadius: 12,
    border: "1px solid rgba(99,102,241,0.45)",
    background: "linear-gradient(135deg, rgba(99,102,241,0.95), rgba(99,102,241,0.55))",
    color: "#0b1020",
    padding: "10px 12px",
    cursor: "pointer",
    fontWeight: 750
  } satisfies React.CSSProperties,
  tabs: { display: "flex", gap: 8, background: "rgba(255,255,255,0.06)", padding: 6, borderRadius: 14 } satisfies React.CSSProperties,
  tab: (active: boolean) =>
    ({
      flex: 1,
      borderRadius: 10,
      border: "1px solid rgba(255,255,255,0.10)",
      background: active ? "rgba(255,255,255,0.12)" : "transparent",
      color: "#e5e7eb",
      padding: "10px 12px",
      cursor: "pointer",
      fontWeight: 650
    }) satisfies React.CSSProperties,
  alert: (kind: MessageKind) =>
    ({
      marginTop: 12,
      padding: "10px 12px",
      borderRadius: 12,
      border: `1px solid ${kind === "ok" ? "rgba(16,185,129,0.35)" : "rgba(244,63,94,0.35)"}`,
      background: kind === "ok" ? "rgba(16,185,129,0.10)" : "rgba(244,63,94,0.10)",
      color: kind === "ok" ? "#a7f3d0" : "#fecdd3"
    }) satisfies React.CSSProperties,
  kpiValue: { fontSize: 22, fontWeight: 850, letterSpacing: "-0.03em" } satisfies React.CSSProperties,
  kpiLabel: { fontSize: 12, opacity: 0.75, marginTop: 4 } satisfies React.CSSProperties,
  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: 0,
    overflow: "hidden",
    borderRadius: 14,
    border: "1px solid rgba(255,255,255,0.10)"
  } satisfies React.CSSProperties,
  th: {
    textAlign: "left",
    padding: "10px 12px",
    fontSize: 12,
    opacity: 0.85,
    background: "rgba(255,255,255,0.06)",
    borderBottom: "1px solid rgba(255,255,255,0.10)"
  } satisfies React.CSSProperties,
  td: { padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" } satisfies React.CSSProperties
};

const api = new ApiClient();

function Header({ right }: { right?: React.ReactNode }) {
  return (
    <div style={ui.header}>
      <div style={ui.brand}>
        <div style={ui.logo} />
        <div>
          <div style={ui.title}>Time Manager</div>
          <div style={ui.subtitle}>Interface moderne et épurée</div>
        </div>
      </div>
      {right}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: "block" }}>
      <div style={ui.label}>{label}</div>
      {children}
    </label>
  );
}

export function App() {
  const [me, setMe] = useState<User | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageKind, setMessageKind] = useState<MessageKind>("ok");

  const isAuthed = useMemo(() => Boolean(me), [me]);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const r = await api.get("/auth/me");
        if (mounted) setMe(r.user);
      } catch {
        if (mounted) setMe(null);
      } finally {
        if (mounted) setAuthChecked(true);
      }
    }

    load();
    return () => {
      mounted = false;
    };
  }, []);

  const pushMessage = (m: string | null, kind: MessageKind = "ok") => {
    setMessageKind(kind);
    setMessage(m);
  };

  if (!authChecked) {
    return (
      <div style={ui.page}>
        <div style={ui.container}>
          <Header />
          <div style={ui.card}>Chargement…</div>
        </div>
      </div>
    );
  }

  if (!isAuthed) {
    return (
      <div style={ui.page}>
        <div style={ui.container}>
          <Header />
          <Auth
            onAuthed={async () => {
              setAuthChecked(false);
              try {
                const r = await api.get("/auth/me");
                setMe(r.user);
              } catch {
                setMe(null);
              } finally {
                setAuthChecked(true);
              }
            }}
            pushMessage={pushMessage}
          />
          {message && <div style={ui.alert(messageKind)}>{message}</div>}
        </div>
      </div>
    );
  }

  if (!me) {
    return (
      <div style={ui.page}>
        <div style={ui.container}>
          <Header />
          <div style={ui.card}>Chargement…</div>
        </div>
      </div>
    );
  }

  return (
    <div style={ui.page}>
      <div style={ui.container}>
        <Header
          right={
            <button
              style={ui.ghostButton}
              onClick={async () => {
                pushMessage(null);
                try {
                  await api.post("/auth/logout");
                } catch {}
                setMe(null);
              }}
            >
              Déconnexion
            </button>
          }
        />

        <div style={{ ...ui.card, marginBottom: 14 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.12)",
                  display: "grid",
                  placeItems: "center",
                  fontWeight: 850
                }}
              >
                {(me.first_name?.[0] || "U").toUpperCase()}
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 850, letterSpacing: "-0.02em" }}>
                  {me.first_name} {me.last_name}
                </div>
                <div style={{ opacity: 0.75, fontSize: 13 }}>{me.email}</div>
              </div>
            </div>
            <span style={ui.badge}>{me.role}</span>
          </div>

          {message && <div style={ui.alert(messageKind)}>{message}</div>}
        </div>

        {me.role === "manager" ? <Manager pushMessage={pushMessage} /> : <Employee pushMessage={pushMessage} />}
      </div>
    </div>
  );
}

function Auth({ onAuthed, pushMessage }: { onAuthed: () => void | Promise<void>; pushMessage: (m: string | null, kind?: MessageKind) => void }) {
  const [mode, setMode] = useState<"login" | "register">("register");
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("adminadmin");
  const [email, setEmail] = useState("admin@example.com");
  const [firstName, setFirstName] = useState("Admin");
  const [lastName, setLastName] = useState("User");

  async function submit() {
    pushMessage(null);
    try {
      if (mode === "register") {
        await api.post("/auth/register", {
          first_name: firstName,
          last_name: lastName,
          email,
          username,
          password
        });
        await onAuthed();
        pushMessage("Compte créé.", "ok");
      } else {
        await api.post("/auth/login", { username, password });
        await onAuthed();
        pushMessage("Connexion réussie.", "ok");
      }
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  return (
    <div style={ui.grid}>
      <div style={ui.card}>
        <div style={{ ...ui.tabs, marginBottom: 14 }}>
          <button style={ui.tab(mode === "register")} onClick={() => setMode("register")}>
            Créer un compte
          </button>
          <button style={ui.tab(mode === "login")} onClick={() => setMode("login")}>
            Se connecter
          </button>
        </div>

        <div style={{ display: "grid", gap: 10 }}>
          {mode === "register" && (
            <>
              <Field label="Prénom">
                <input style={ui.input} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
              </Field>
              <Field label="Nom">
                <input style={ui.input} value={lastName} onChange={(e) => setLastName(e.target.value)} />
              </Field>
              <Field label="Email">
                <input style={ui.input} value={email} onChange={(e) => setEmail(e.target.value)} />
              </Field>
            </>
          )}

          <Field label="Username">
            <input style={ui.input} value={username} onChange={(e) => setUsername(e.target.value)} />
          </Field>
          <Field label="Mot de passe">
            <input style={ui.input} type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </Field>

          <button style={ui.primaryButton} onClick={submit}>
            Continuer
          </button>
        </div>
      </div>
      <div style={ui.card}>
        <div style={{ fontSize: 14, fontWeight: 750, marginBottom: 10 }}>Infos</div>
        <div style={{ fontSize: 13, opacity: 0.8, lineHeight: 1.55 }}>
          <div>Le premier utilisateur inscrit devient manager automatiquement.</div>
          <div style={{ marginTop: 10 }}>Le reverse proxy sert le frontend et route l’API via /api.</div>
          <div style={{ marginTop: 10 }}>Backend protégé par JWT (Authorization: Bearer ...).</div>
        </div>
      </div>
    </div>
  );
}

function Employee({ pushMessage }: { pushMessage: (m: string | null, kind?: MessageKind) => void }) {
  const [lastClock, setLastClock] = useState<{ status: string; time: string } | null>(null);

  async function clock() {
    pushMessage(null);
    try {
      const r = await api.post("/clocks");
      setLastClock({ status: r.clock.status, time: r.clock.time });
      pushMessage(`Pointage enregistré: ${r.clock.status}`, "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  return (
    <div style={ui.grid}>
      <div style={ui.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Pointage</div>
            <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Un clic pour enregistrer IN/OUT.</div>
          </div>
          <button style={ui.primaryButton} onClick={clock}>
            Pointer
          </button>
        </div>

        {lastClock && (
          <div style={{ marginTop: 14, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <span style={ui.badge}>Dernier: {lastClock.status}</span>
            <span style={{ ...ui.badge, background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.10)", color: "#e5e7eb" }}>
              {new Date(lastClock.time).toLocaleString()}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function Manager({ pushMessage }: { pushMessage: (m: string | null, kind?: MessageKind) => void }) {
  const [tab, setTab] = useState<"reports" | "users" | "teams">("reports");
  const [reports, setReports] = useState<any>(null);
  const [users, setUsers] = useState<any[] | null>(null);
  const [teams, setTeams] = useState<any[] | null>(null);

  const [newUser, setNewUser] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    username: "",
    password: "",
    role: "employee" as "employee" | "manager"
  });

  const [newTeam, setNewTeam] = useState({ name: "", description: "" });

  useEffect(() => {
    api.get("/reports")
      .then((r: any) => setReports(r.kpis))
      .catch(() => setReports(null));
  }, []);

  async function refresh() {
    pushMessage(null);
    try {
      const r = await api.get("/reports");
      setReports(r.kpis);
      pushMessage("Rapport rafraîchi.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  async function refreshUsers() {
    pushMessage(null);
    try {
      const r = await api.get("/users");
      setUsers(r.users || []);
      pushMessage("Liste des utilisateurs chargée.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  async function createUser() {
    pushMessage(null);
    try {
      await api.post("/users", {
        first_name: newUser.first_name,
        last_name: newUser.last_name,
        email: newUser.email,
        phone: newUser.phone || undefined,
        username: newUser.username,
        password: newUser.password,
        role: newUser.role
      });
      setNewUser({
        first_name: "",
        last_name: "",
        email: "",
        phone: "",
        username: "",
        password: "",
        role: "employee"
      });
      await refreshUsers();
      pushMessage("Utilisateur créé.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  async function refreshTeams() {
    pushMessage(null);
    try {
      const r = await api.get("/teams");
      setTeams(r.teams || []);
      pushMessage("Liste des équipes chargée.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  async function createTeam() {
    pushMessage(null);
    try {
      await api.post("/teams", {
        name: newTeam.name,
        description: newTeam.description || undefined
      });
      setNewTeam({ name: "", description: "" });
      await refreshTeams();
      pushMessage("Équipe créée.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  async function deleteTeam(teamId: number) {
    pushMessage(null);
    try {
      await api.delete(`/teams/${teamId}`);
      await refreshTeams();
      pushMessage("Équipe supprimée.", "ok");
    } catch (e: any) {
      pushMessage(e?.error || "Erreur", "error");
    }
  }

  return (
    <div style={ui.grid}>
      <div style={ui.card}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Manager</div>
            <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Rapports, utilisateurs, équipes.</div>
          </div>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "flex-end" }}>
            <button style={ui.button} onClick={() => setTab("reports")}>
              Rapports
            </button>
            <button
              style={ui.button}
              onClick={async () => {
                setTab("users");
                if (users === null) await refreshUsers();
              }}
            >
              Users
            </button>
            <button
              style={ui.button}
              onClick={async () => {
                setTab("teams");
                if (teams === null) await refreshTeams();
              }}
            >
              Teams
            </button>
          </div>
        </div>
      </div>

      {tab === "reports" && (
        <>
          <div style={ui.card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Rapports</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>KPIs (derniers 7 jours).</div>
              </div>
              <button style={ui.button} onClick={refresh}>
                Rafraîchir
              </button>
            </div>
          </div>

          <div style={ui.card}>
            <div style={ui.kpiValue}>{reports?.total_users ?? "—"}</div>
            <div style={ui.kpiLabel}>Utilisateurs</div>
          </div>
          <div style={ui.card}>
            <div style={ui.kpiValue}>{reports?.total_teams ?? "—"}</div>
            <div style={ui.kpiLabel}>Équipes</div>
          </div>

          <div style={ui.card}>
            <div
              style={{
                display: "flex",
                alignItems: "baseline",
                justifyContent: "space-between",
                gap: 12,
                marginBottom: 12
              }}
            >
              <div>
                <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Heures par utilisateur</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Somme estimée à partir des clocks.</div>
              </div>
              <span
                style={{
                  ...ui.badge,
                  background: "rgba(255,255,255,0.06)",
                  borderColor: "rgba(255,255,255,0.10)",
                  color: "#e5e7eb"
                }}
              >
                clocks: {reports?.clocks_last_7_days ?? "—"}
              </span>
            </div>

            <HoursBarChart data={(reports?.hours_by_user_last_7_days || []).slice(0, 10)} />

            <table style={ui.table}>
              <thead>
                <tr>
                  <th style={ui.th}>User ID</th>
                  <th style={ui.th}>Heures (7j)</th>
                </tr>
              </thead>
              <tbody>
                {(reports?.hours_by_user_last_7_days || []).slice(0, 20).map((r: any) => (
                  <tr key={r.user_id}>
                    <td style={ui.td}>{r.user_id}</td>
                    <td style={ui.td}>{r.hours}</td>
                  </tr>
                ))}
                {(!reports?.hours_by_user_last_7_days || reports.hours_by_user_last_7_days.length === 0) && (
                  <tr>
                    <td style={{ ...ui.td, opacity: 0.75 }} colSpan={2}>
                      Aucun pointage enregistré.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "users" && (
        <>
          <div style={ui.card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Utilisateurs</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Créer et lister les users.</div>
              </div>
              <button style={ui.button} onClick={refreshUsers}>
                Rafraîchir
              </button>
            </div>
          </div>

          <div style={ui.card}>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em", marginBottom: 12 }}>Créer un utilisateur</div>
            <div style={{ display: "grid", gap: 10 }}>
              <div style={ui.grid}>
                <Field label="Prénom">
                  <input style={ui.input} value={newUser.first_name} onChange={(e) => setNewUser((u) => ({ ...u, first_name: e.target.value }))} />
                </Field>
                <Field label="Nom">
                  <input style={ui.input} value={newUser.last_name} onChange={(e) => setNewUser((u) => ({ ...u, last_name: e.target.value }))} />
                </Field>
              </div>
              <div style={ui.grid}>
                <Field label="Email">
                  <input style={ui.input} value={newUser.email} onChange={(e) => setNewUser((u) => ({ ...u, email: e.target.value }))} />
                </Field>
                <Field label="Téléphone (optionnel)">
                  <input style={ui.input} value={newUser.phone} onChange={(e) => setNewUser((u) => ({ ...u, phone: e.target.value }))} />
                </Field>
              </div>
              <div style={ui.grid}>
                <Field label="Username">
                  <input style={ui.input} value={newUser.username} onChange={(e) => setNewUser((u) => ({ ...u, username: e.target.value }))} />
                </Field>
                <Field label="Mot de passe">
                  <input
                    style={ui.input}
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser((u) => ({ ...u, password: e.target.value }))}
                  />
                </Field>
              </div>
              <Field label="Rôle">
                <select style={ui.input} value={newUser.role} onChange={(e) => setNewUser((u) => ({ ...u, role: e.target.value as any }))}>
                  <option value="employee">employee</option>
                  <option value="manager">manager</option>
                </select>
              </Field>
              <button style={ui.primaryButton} onClick={createUser}>
                Créer
              </button>
            </div>
          </div>

          <div style={ui.card}>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em", marginBottom: 12 }}>Liste</div>
            <table style={ui.table}>
              <thead>
                <tr>
                  <th style={ui.th}>ID</th>
                  <th style={ui.th}>Nom</th>
                  <th style={ui.th}>Username</th>
                  <th style={ui.th}>Rôle</th>
                </tr>
              </thead>
              <tbody>
                {(users || []).map((u) => (
                  <tr key={u.id}>
                    <td style={ui.td}>{u.id}</td>
                    <td style={ui.td}>
                      {u.first_name} {u.last_name}
                    </td>
                    <td style={ui.td}>{u.username}</td>
                    <td style={ui.td}>{u.role}</td>
                  </tr>
                ))}
                {users !== null && users.length === 0 && (
                  <tr>
                    <td style={{ ...ui.td, opacity: 0.75 }} colSpan={4}>
                      Aucun utilisateur.
                    </td>
                  </tr>
                )}
                {users === null && (
                  <tr>
                    <td style={{ ...ui.td, opacity: 0.75 }} colSpan={4}>
                      Clique sur “Rafraîchir” pour charger la liste.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === "teams" && (
        <>
          <div style={ui.card}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em" }}>Équipes</div>
                <div style={{ fontSize: 13, opacity: 0.75, marginTop: 2 }}>Créer, lister, supprimer.</div>
              </div>
              <button style={ui.button} onClick={refreshTeams}>
                Rafraîchir
              </button>
            </div>
          </div>

          <div style={ui.card}>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em", marginBottom: 12 }}>Créer une équipe</div>
            <div style={{ display: "grid", gap: 10 }}>
              <Field label="Nom">
                <input style={ui.input} value={newTeam.name} onChange={(e) => setNewTeam((t) => ({ ...t, name: e.target.value }))} />
              </Field>
              <Field label="Description (optionnel)">
                <input
                  style={ui.input}
                  value={newTeam.description}
                  onChange={(e) => setNewTeam((t) => ({ ...t, description: e.target.value }))}
                />
              </Field>
              <button style={ui.primaryButton} onClick={createTeam}>
                Créer
              </button>
            </div>
          </div>

          <div style={ui.card}>
            <div style={{ fontSize: 14, fontWeight: 850, letterSpacing: "-0.02em", marginBottom: 12 }}>Liste</div>
            <table style={ui.table}>
              <thead>
                <tr>
                  <th style={ui.th}>ID</th>
                  <th style={ui.th}>Nom</th>
                  <th style={ui.th}>Manager ID</th>
                  <th style={ui.th}></th>
                </tr>
              </thead>
              <tbody>
                {(teams || []).map((t) => (
                  <tr key={t.id}>
                    <td style={ui.td}>{t.id}</td>
                    <td style={ui.td}>{t.name}</td>
                    <td style={ui.td}>{t.manager_id}</td>
                    <td style={ui.td}>
                      <button style={ui.button} onClick={() => deleteTeam(t.id)}>
                        Supprimer
                      </button>
                    </td>
                  </tr>
                ))}
                {teams !== null && teams.length === 0 && (
                  <tr>
                    <td style={{ ...ui.td, opacity: 0.75 }} colSpan={4}>
                      Aucune équipe.
                    </td>
                  </tr>
                )}
                {teams === null && (
                  <tr>
                    <td style={{ ...ui.td, opacity: 0.75 }} colSpan={4}>
                      Clique sur “Rafraîchir” pour charger la liste.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}

function HoursBarChart({ data }: { data: Array<{ user_id: number; hours: number }> }) {
  const items = [...data].sort((a, b) => b.hours - a.hours).slice(0, 10);
  const max = Math.max(0.01, ...items.map((i) => i.hours));
  const width = 680;
  const height = 140;
  const padding = 14;
  const barGap = 10;
  const barCount = Math.max(1, items.length);
  const barWidth = (width - padding * 2 - barGap * (barCount - 1)) / barCount;

  if (items.length === 0) return null;

  return (
    <div style={{ marginBottom: 14, borderRadius: 14, border: "1px solid rgba(255,255,255,0.10)", background: "rgba(255,255,255,0.03)" }}>
      <div style={{ padding: "12px 12px 0 12px", fontSize: 12, opacity: 0.8 }}>Top heures (7 jours)</div>
      <div style={{ padding: 12 }}>
        <svg viewBox={`0 0 ${width} ${height}`} width="100%" height={height} role="img" aria-label="Heures par utilisateur">
          {items.map((it, idx) => {
            const x = padding + idx * (barWidth + barGap);
            const h = Math.max(6, (it.hours / max) * (height - padding * 2));
            const y = height - padding - h;
            return (
              <g key={it.user_id}>
                <rect
                  x={x}
                  y={y}
                  width={barWidth}
                  height={h}
                  rx={10}
                  fill="rgba(99,102,241,0.85)"
                />
                <text x={x + barWidth / 2} y={height - 4} textAnchor="middle" fontSize="11" fill="rgba(229,231,235,0.85)">
                  {it.user_id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
