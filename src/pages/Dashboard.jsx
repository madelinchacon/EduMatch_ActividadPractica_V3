import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import Logo from "../components/Logo";

const KEYS = { data: "edumatch-data-v3" };
const seed = {
  kpis: [
    ["Usuarios registrados", 12480, "", 12.4, "◎", "red"], ["Perfiles completados", 8942, "", 8.7, "✓", "green"],
    ["Coincidencias creadas", 5260, "", 18.2, "⌁", "red"], ["Tasa de conexión", 72.8, "%", 4.1, "%", "green"],
    ["Satisfacción promedio", 4.8, "/5", .3, "★", "red"], ["Oportunidades activas", 1206, "", 15.9, "◆", "green"],
    ["Conversaciones activas", 3814, "", 6.3, "◌", "red"], ["Retención mensual", 84.2, "%", 3.8, "↻", "green"],
    ["Interacciones semanales", 24680, "", 21.6, "↗", "red"], ["Tiempo de respuesta", 2.4, " h", -18.5, "◷", "green"],
  ].map(([label, value, suffix, change, icon, color], index) => ({ id: index + 1, label, value, suffix, change, icon, color })),
  matches: [
    { id: 1, title: "Diseño de producto digital", category: "Creatividad", score: 96, status: "Nueva", date: "Hoy, 09:42" },
    { id: 2, title: "Análisis de datos", category: "Tecnología", score: 91, status: "En revisión", date: "Hoy, 08:15" },
    { id: 3, title: "Comunicación estratégica", category: "Negocios", score: 88, status: "Nueva", date: "Ayer, 18:20" },
  ],
  posts: [
    { id: 1, subject: "Cálculo diferencial", description: "Necesito apoyo para entender derivadas y resolver los ejercicios de la unidad 2.", semester: "2º", grade: "Bachillerato", group: "B", author: "Mariana G.", status: "Disponible", tutor: "" },
    { id: 2, subject: "Programación web", description: "Busco ayuda para organizar los componentes de mi proyecto en React.", semester: "4º", grade: "Bachillerato", group: "A", author: "Carlos R.", status: "Disponible", tutor: "" },
  ],
  conversations: [{ id: 1, person: "Ana Tutor", role: "Tutor", preview: "Claro, puedo ayudarte con ese tema.", messages: [{ from: "them", text: "Hola, vi tu solicitud de apoyo en Cálculo diferencial.", time: "10:42" }, { from: "me", text: "Sí, me cuesta entender la regla de la cadena.", time: "10:44" }, { from: "them", text: "Claro, puedo ayudarte con ese tema.", time: "10:45" }] }],
};
const blankData = { ...seed, kpis: seed.kpis.map((item) => ({ ...item, value: 0, change: 0 })), matches: [], posts: [], conversations: [] };

function stored(key, fallback) { try { const value = JSON.parse(localStorage.getItem(key)); if (key === KEYS.data && value) return { ...fallback, ...value, posts: value.posts || fallback.posts, conversations: value.conversations || fallback.conversations }; return key === KEYS.data ? blankData : value ?? fallback; } catch { return key === KEYS.data ? blankData : fallback; } }
function format(value, suffix = "") { return `${Number.isInteger(value) ? value.toLocaleString("es-MX") : value.toFixed(1)}${suffix}`; }

const navLinks = [{ id: "dashboard", label: "Resumen", icon: "▦" }, { id: "learner", label: "Aprendiz", icon: "◉" }, { id: "tutor", label: "Tutor", icon: "◆" }, { id: "messages", label: "Mensajes", icon: "✉" }, { id: "matches", label: "Mis coincidencias", icon: "⌁" }, { id: "profile", label: "Mi perfil", icon: "◎" }];
function Sidebar({ page, setPage, user, cerrarSesion }) { return <aside className="sidebar"><div><div className="brand"><Logo /><div><strong>Edu<span>Match</span></strong><small>Aprendizaje colaborativo</small></div></div><p className="menu-label">Navegación</p><nav>{navLinks.map((item) => <button className={page === item.id ? "active" : ""} key={item.id} onClick={() => setPage(item.id)}><i>{item.icon}</i>{item.label}</button>)}</nav><p className="menu-label settings-label">Cuenta</p><button className={page === "settings" ? "active" : ""} onClick={() => setPage("settings")}><i>⚙</i>Configuración</button></div><div className="sidebar-bottom"><div className="online-status"><i /> Comunidad activa</div><button type="button" className="user-mini dashboard-logout" onClick={cerrarSesion} aria-label="Cerrar sesión"><div className="avatar">DE</div><div><strong>{user.name}</strong><span>Cerrar sesión</span></div></button></div></aside>; }
const pageTitles = { dashboard: ["Resumen", "Aquí tienes una visión clara de tu actividad."], learner: ["Aprendiz", "Publica una solicitud y encuentra apoyo."], tutor: ["Tutor", "Explora solicitudes y ofrece tu conocimiento."], messages: ["Mensajes", "Acuerden juntos el siguiente paso."], matches: ["Mis coincidencias", "Explora las conexiones que hacen sentido para ti."], profile: ["Mi perfil", "Mantén tu información actualizada."], settings: ["Configuración", "Controla tus preferencias y datos."], privacy: ["Políticas de privacidad", "Conoce cómo cuidamos tu información."], terms: ["Términos y condiciones", "Reglas claras para una experiencia segura."], about: ["Quiénes somos", "La razón de ser de EduMatch."] };
function Header({ page, user, cerrarSesion }) { return <header className="topbar"><div><p className="breadcrumb">EduMatch <b>/</b> {pageTitles[page][0]}</p><h1>{pageTitles[page][0]}</h1><p className="header-subtitle">{pageTitles[page][1]}</p></div><div className="header-user"><div className="avatar">DE</div><span>{user.name}</span><button type="button" className="logout-top" onClick={cerrarSesion}>Cerrar sesión</button></div></header>; }
function KpiCard({ item }) { return <article className="kpi-card"><div className="kpi-card-top"><span className={`kpi-icon ${item.color}`}>{item.icon}</span><span className={`kpi-change ${item.change < 0 ? "negative" : ""}`}>{item.change > 0 ? "↗" : "↘"} {Math.abs(item.change)}%</span></div><strong>{format(item.value, item.suffix)}</strong><span>{item.label}</span></article>; }
function Chart() { return <div className="activity-chart"><div className="chart-scale"><span>1,000</span><span>750</span><span>500</span><span>250</span><span>0</span></div><div className="chart-plot"><div className="chart-grid" /><svg viewBox="0 0 760 240" preserveAspectRatio="none"><path className="chart-fill" d="M0 200 C70 191 100 169 155 178 S235 125 290 145 S365 82 420 115 S500 57 555 84 S650 29 760 48 L760 240 L0 240Z" /><path className="chart-line red-line" d="M0 200 C70 191 100 169 155 178 S235 125 290 145 S365 82 420 115 S500 57 555 84 S650 29 760 48" /><path className="chart-line green-line" d="M0 214 C75 207 111 196 165 201 S230 166 290 177 S363 139 425 152 S505 116 562 127 S661 90 760 104" /></svg><div className="chart-months"><span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span><span>Jul</span></div></div></div>; }

function GestorTareas({ tareas, setTareas }) {
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [errorTarea, setErrorTarea] = useState("");

  function agregarTarea(e) {
    e.preventDefault();
    if (nuevaTarea.trim() === "") {
      setErrorTarea("Escribe una tarea antes de agregarla.");
      return;
    }
    const tareaObjeto = { id: crypto.randomUUID(), titulo: nuevaTarea.trim() };
    setTareas([...tareas, tareaObjeto]);
    setNuevaTarea("");
    setErrorTarea("");
  }

  function eliminarTarea(id) {
    setTareas(tareas.filter((tarea) => tarea.id !== id));
  }

  return (
    <section className="panel tareas-panel" aria-labelledby="tareas-titulo">
      <div className="tareas-header">
        <div>
          <p className="eyebrow">Organización académica</p>
          <h2 id="tareas-titulo">Mis tareas</h2>
          <p className="tareas-intro">Organiza tus pendientes de estudio y asesorías.</p>
        </div>
        <div className="tareas-kpi" aria-live="polite">
          <span>Total de tareas</span>
          <strong>{tareas.length}</strong>
        </div>
      </div>
      <form onSubmit={agregarTarea} noValidate className="tareas-form">
        <div>
          <label htmlFor="nueva-tarea">Nueva tarea</label>
          <input id="nueva-tarea" value={nuevaTarea} onChange={(e) => setNuevaTarea(e.target.value)} placeholder="Ej. Repasar ecuaciones" />
        </div>
        <button type="submit" className="primary-button">＋ Agregar tarea</button>
      </form>
      {errorTarea && <p className="form-error" role="alert">{errorTarea}</p>}
      {tareas.length === 0 && <p className="tareas-empty">Aún no tienes tareas registradas.</p>}
      <ul className="tareas-lista">
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            <span>{tarea.titulo}</span>
            <button type="button" className="tareas-eliminar" aria-label={`Eliminar ${tarea.titulo}`} onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </section>
  );
}

function DashboardOverview({ data, setData, setPage, tareas, setTareas }) {
  const [notice, setNotice] = useState("");
  function refresh() { setData({ ...data, kpis: data.kpis.map((item, index) => index % 2 === 0 ? { ...item, value: Number((item.value * (1 + Math.random() * .03)).toFixed(item.suffix ? 1 : 0)) } : item) }); setNotice("Indicadores actualizados"); window.setTimeout(() => setNotice(""), 2200); }
  return <div className="dashboard-view"><section className="welcome-banner"><div><p className="eyebrow">Panel de seguimiento</p><h2>Hola, descubre lo que sigue.</h2><p>Revisa tus indicadores y encuentra conexiones que impulsen tu siguiente paso.</p></div><div className="banner-decoration"><span>✦</span><i /><b /></div></section><GestorTareas tareas={tareas} setTareas={setTareas} /><div className="section-title-row"><div><p className="eyebrow">Visión general</p><h2>Indicadores clave</h2></div><button className="outline-button" onClick={refresh}>↻ Actualizar datos</button></div><section className="kpi-grid">{data.kpis.map((item) => <KpiCard item={item} key={item.id} />)}</section><section className="dashboard-grid"><article className="panel activity-panel"><div className="panel-header"><div><p className="eyebrow">Actividad reciente</p><h2>Conexiones y oportunidades</h2></div></div><Chart /></article><article className="panel summary-panel"><div className="panel-header"><div><p className="eyebrow">Tu participación</p><h2>Roles activos</h2></div></div><div className="role-summary"><button onClick={() => setPage("learner")}><span>◉</span><strong>Aprendiz</strong><small>Publica una solicitud</small><b>→</b></button><button onClick={() => setPage("tutor")}><span>◆</span><strong>Tutor</strong><small>Comparte tu experiencia</small><b>→</b></button></div><div className="summary-note"><span>✦</span><p>Puedes tener ambos roles activos en una misma cuenta.</p></div></article></section><section className="panel quick-panel"><div><p className="eyebrow">Colaboración</p><h2>¿Qué quieres hacer hoy?</h2></div><div className="quick-actions"><button onClick={() => setPage("learner")}><span>＋</span><strong>Pedir ayuda</strong><small>Crea un post con tu duda</small></button><button onClick={() => setPage("tutor")}><span>◆</span><strong>Ayudar a alguien</strong><small>Revisa solicitudes activas</small></button><button onClick={() => setPage("messages")}><span>✉</span><strong>Ver mensajes</strong><small>Continúa una conversación</small></button></div></section>{notice && <div className="toast"><span>✓</span>{notice}</div>}</div>;
}

function LearnerPage({ data, setData, user }) {
  const [form, setForm] = useState({ subject: "", description: "", semester: "", grade: "Bachillerato", group: "" }); const [notice, setNotice] = useState("");
  function submit(event) { event.preventDefault(); if (!form.subject || !form.description) return; setData({ ...data, posts: [{ ...form, id: Date.now(), author: user.name, status: "Disponible", tutor: "" }, ...data.posts] }); setForm({ subject: "", description: "", semester: "", grade: "Bachillerato", group: "" }); setNotice("Solicitud publicada"); window.setTimeout(() => setNotice(""), 2200); }
  return <section className="collab-page"><div className="role-intro learner-intro"><span>◉</span><div><p className="eyebrow">Rol Aprendiz</p><h2>¿En qué necesitas apoyo?</h2><p>Publica una solicitud para que un Tutor pueda encontrarte y ayudarte.</p></div></div><form className="panel post-form" onSubmit={submit}><div className="form-title"><p className="eyebrow">Nueva solicitud</p><h2>Cuéntanos qué estás aprendiendo</h2></div><label>Materia<input value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Ej. Cálculo diferencial" required /></label><label>Describe tu duda<textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="¿Con qué tema necesitas ayuda?" rows="3" required /></label><div className="form-grid"><label>Semestre<select value={form.semester} onChange={(e) => setForm({ ...form, semester: e.target.value })}><option value="">Selecciona</option>{["1º", "2º", "3º", "4º", "5º", "6º"].map(value => <option key={value}>{value}</option>)}</select></label><label>Grado<select value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })}><option value="">Selecciona</option><option>Bachillerato</option><option>Licenciatura</option><option>Posgrado</option></select></label><label>Grupo<select value={form.group} onChange={(e) => setForm({ ...form, group: e.target.value })}><option value="">Selecciona</option>{Array.from({ length: 20 }, (_, i) => String.fromCharCode(65 + i)).map(value => <option key={value}>{value}</option>)}</select></label></div><button className="primary-button small-button" type="submit">Publicar solicitud <span>→</span></button></form>{notice && <div className="toast"><span>✓</span>{notice}</div>}</section>;
}

function TutorPage({ data, setData, user, setPage }) {
  const [filters, setFilters] = useState({ subject: "", semester: "", group: "" });
  const posts = data.posts.filter((post) => Object.entries(filters).every(([key, value]) => !value || post[key] === value));
  const options = { subject: [...new Set(data.posts.map((post) => post.subject))], semester: ["1º", "2º", "3º", "4º", "5º", "6º"], group: Array.from({length: 20}, (_, i) => String.fromCharCode(65 + i)) };
  function accept(post) { setData({ ...data, posts: data.posts.map((item) => item.id === post.id ? { ...item, status: "Tutor asignado", tutor: user.name } : item) }); setPage("messages"); }
  return <section className="collab-page"><div className="role-intro tutor-intro"><span>◆</span><div><p className="eyebrow">Rol Tutor</p><h2>Comparte lo que sabes</h2><p>Encuentra una solicitud donde puedas aportar tu experiencia.</p></div></div><div className="tutor-filter-bar"><span>Filtrar solicitudes</span>{Object.entries(options).map(([key, values]) => <select key={key} aria-label={{subject:"Materia",semester:"Semestre",group:"Grupo"}[key]} value={filters[key]} onChange={(e) => setFilters({...filters, [key]: e.target.value})}><option value="">{{subject:"Todas las materias",semester:"Todos los semestres",group:"Todos los grupos"}[key]}</option>{values.map(value => <option key={value}>{value}</option>)}</select>)}</div><div className="post-list">{posts.length === 0 && <p>No hay solicitudes para mostrar.</p>}{posts.map((post) => <article className="panel help-post" key={post.id}><div className="post-head"><div className="subject-icon">{post.subject.slice(0, 1)}</div><div><h3>{post.subject}</h3><p>Publicado por {post.author} · {post.status}</p></div><span className={`status ${post.status === "Disponible" ? "status-new" : ""}`}>{post.status}</span></div><p className="post-description">{post.description}</p><div className="post-meta"><span>Semestre: <b>{post.semester || "No indicado"}</b></span><span>Grado: <b>{post.grade || "No indicado"}</b></span><span>Grupo: <b>{post.group || "No indicado"}</b></span></div>{post.status === "Disponible" ? <button className="primary-button small-button" onClick={() => accept(post)}>Aceptar solicitud <span>→</span></button> : <span className="accepted-note">✓ Solicitud atendida por {post.tutor}</span>}</article>)}</div></section>;
}

function MessagesPage({ data, setData }) {
  const [text, setText] = useState(""); const conversation = data.conversations[0] || { id: "empty", person: "Sin conversaciones", role: "", preview: "Aún no tienes mensajes.", messages: [] };
  function send(event) { event.preventDefault(); if (!text.trim()) return; const next = { ...data, conversations: [{ ...conversation, preview: text, messages: [...conversation.messages, { from: "me", text, time: "Ahora" }] }, ...data.conversations.slice(1)] }; setData(next); setText(""); }
  return <section className="messages-page"><div className="conversation-list"><p className="eyebrow">Conversaciones</p><button className="conversation active"><div className="avatar">AT</div><div><strong>{conversation.person}</strong><span>{conversation.preview}</span></div><b>1</b></button><div className="message-tip">Las conversaciones se habilitan cuando un Tutor acepta una solicitud.</div></div><div className="panel chat-panel"><div className="chat-head"><div className="avatar">AT</div><div><strong>{conversation.person}</strong><span>{conversation.role} · Disponible para ayudar</span></div></div><div className="chat-body">{conversation.messages.map((message, index) => <div className={`bubble ${message.from === "me" ? "mine" : ""}`} key={`${message.time}-${index}`}><p>{message.text}</p><small>{message.time}</small></div>)}</div><form className="chat-form" onSubmit={send}><input value={text} onChange={(e) => setText(e.target.value)} placeholder="Escribe un mensaje..." /><button type="submit">Enviar →</button></form></div></section>;
}

function Secondary({ page, data, setData, user, setPage }) { if (page === "learner") return <LearnerPage data={data} setData={setData} user={user} />; if (page === "tutor") return <TutorPage data={data} setData={setData} user={user} setPage={setPage} />; if (page === "messages") return <MessagesPage data={data} setData={setData} />; if (page === "profile") return <section className="secondary-page"><div className="profile-card"><div className="large-avatar">DE</div><div><p className="eyebrow">Perfil personal</p><h2>{user.name}</h2><p>{user.email}</p></div></div></section>; return <section className="secondary-page"><div className="panel settings-panel"><p className="eyebrow">Preferencias</p><h2>Configuración de cuenta</h2><label className="setting-row"><span><strong>Notificaciones de coincidencias</strong><small>Recibe alertas de nuevas solicitudes y mensajes.</small></span><input type="checkbox" defaultChecked /></label><label className="setting-row"><span><strong>Resumen semanal</strong><small>Un reporte sencillo con tus avances y actividad.</small></span><input type="checkbox" defaultChecked /></label></div></section>; }

export default function Dashboard() {
  const user = { id: 1, name: "Estudiante demo", email: "admin@cbtis.mx", roles: ["Aprendiz", "Tutor"] };
  const navigate = useNavigate();
  const [tareas, setTareas] = useState([]);
  function cerrarSesion() {
    navigate("/login", { replace: true });
  }
  const [page, setPage] = useState("dashboard");
  const [data, setData] = useState(() => stored(KEYS.data, seed));
  useEffect(() => localStorage.setItem(KEYS.data, JSON.stringify(data)), [data]);
  return <div className="app-shell"><Sidebar page={page} setPage={setPage} user={user} cerrarSesion={cerrarSesion} /><main className="main-content"><Header page={page} user={user} cerrarSesion={cerrarSesion} /><div className="page-content">{page === "dashboard" ? <DashboardOverview data={data} setData={setData} setPage={setPage} tareas={tareas} setTareas={setTareas} /> : <Secondary page={page} data={data} setData={setData} user={user} setPage={setPage} />}</div><footer><span>© 2026 EduMatch</span><div><Link to="/condiciones">Condiciones</Link><Link to="/terminos">Términos</Link><Link to="/quienes-somos">Quiénes somos</Link></div></footer></main></div>;
}