import { useEffect, useMemo, useState } from "react";
import {
  Home, Droplets, Map, Trophy, Users, Bell, Search, ChevronRight,
  TrendingDown, TrendingUp, Target, Gift, TreePine, Vote, Lightbulb,
  Check, LockKeyhole, Menu, X, Sparkles, CalendarDays, ArrowUpRight,
  Waves, ChartNoAxesColumnIncreasing, CircleHelp, Settings, UserRound,
  Leaf, Medal, Clock3, MapPin, Heart, House, Plus, CheckCircle2, UserCircle2
} from "lucide-react";

const navItems = [
  { id: "inici", label: "Inici", icon: Home },
  { id: "consum", label: "El meu consum", icon: Droplets },
  { id: "mapa", label: "Mapa", icon: Map },
  { id: "lliga", label: "Lliga de Barris", icon: Trophy },
  { id: "comunitat", label: "Comunitat", icon: Users },
  { id: "reptes", label: "Reptes", icon: Target },
  { id: "recompenses", label: "Recompenses", icon: Gift },
  { id: "perfil", label: "El meu perfil", icon: UserCircle2 },
];

const initialChallenges = [
  { id: 1, title: "Dutxes de 5 minuts", desc: "Redueix el temps de dutxa d'aquesta setmana.", points: 50, tag: "En casa", icon: Droplets, done: false },
  { id: 2, title: "Tanca l'aixeta al rentar-te les dents", desc: "Una petita mostra que suma molt.", points: 30, tag: "Cada dia", icon: Waves, done: false },
  { id: 3, title: "Reutilitza aigüa per a les teves plantes", desc: "Aprofita l'aigüa que no necessites.", points: 40, tag: "En casa", icon: Leaf, done: false },
];

const neighborhoods = [
  { name: "Centre", saving: 18, score: 920, residents: "8.420", color: "mint", trend: "+4%" },
  { name: "Eixample", saving: 15, score: 850, residents: "12.100", color: "teal", trend: "+2%" },
  { name: "Rocafonda", saving: 12, score: 780, residents: "10.650", color: "blue", trend: "+5%" },
  { name: "Cerdanyola", saving: 9, score: 690, residents: "14.300", color: "yellow", trend: "+1%" },
  { name: "Peramàs", saving: 7, score: 610, residents: "6.200", color: "coral", trend: "−1%" },
  { name: "Cirera", saving: 6, score: 570, residents: "5.800", color: "peach", trend: "+2%" },
];

const rewards = [
  { id: 1, level: "Petita", title: "Fonts renovades", desc: "Reparació i millora de fonts públiques del barri.", progress: 100, status: "Aconseguida", icon: Waves, tone: "mint" },
  { id: 2, level: "Mitjana", title: "Un parc amb més ombra", desc: "Àrbres i zones de descans per a lluitar la calor.", progress: 68, status: "En camí", icon: TreePine, tone: "blue" },
  { id: 3, level: "Gran", title: "Parc infantil sostenible", desc: "Un espai de joc renovat i adaptat a les onades de calor.", progress: 32, status: "Objetiu futur", icon: House, tone: "peach" },
];

function Progress({ value, color = "var(--primary)" }) {
  return <div className="progress-track"><div className="progress-fill" style={{ width: `${value}%`, background: color }} /></div>;
}

function App() {
  const getPageFromPath = () => {
    const path = window.location.pathname.replace(/^\/+|\/+$/g, "");
    return navItems.some(item => item.id === path) ? path : "inicio";
  };
  const [page, setPage] = useState(getPageFromPath);
  const [profile, setProfile] = useState("adulto");
  const [mobileMenu, setMobileMenu] = useState(false);
  const [challenges, setChallenges] = useState(initialChallenges);
  const [vote, setVote] = useState("");
  const [voted, setVoted] = useState(false);
  const [selectedNeighborhood, setSelectedNeighborhood] = useState("Rocafonda");
  const [period, setPeriod] = useState("Este mes");
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [showAllRewards, setShowAllRewards] = useState(false);

  useEffect(() => {
    const handlePopState = () => setPage(getPageFromPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const points = challenges.filter(c => c.done).reduce((sum, c) => sum + c.points, 0);
  const completed = challenges.filter(c => c.done).length;
  const currentNeighborhood = neighborhoods.find(n => n.name === selectedNeighborhood) || neighborhoods[2];

  const pageTitle = useMemo(() => navItems.find(n => n.id === page)?.label || "Inicio", [page]);

  function notify(message) {
    setToast(message);
    window.clearTimeout(window.__aquaToast);
    window.__aquaToast = window.setTimeout(() => setToast(""), 2600);
  }

  function go(id) {
    window.history.pushState({ page: id }, "", id === "inicio" ? "/" : `/${id}`);
    setPage(id);
    setMobileMenu(false);
    setNotificationsOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function toggleChallenge(id) {
    setChallenges(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c));
    const item = challenges.find(c => c.id === id);
    notify(item.done ? "Repte desmarcat" : `¡Repte completat! +${item.points} punts`);
  }

  function submitVote() {
    if (!vote) return;
    setVoted(true);
    notify("¡Gràcies! El teu vot se ha enregistrat en aquesta demostració.");
  }

  const Sidebar = () => (
    <aside className={`sidebar ${mobileMenu ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand">
        <div className="brand-mark"><Droplets size={23} fill="white" /></div>
        <div><strong>Aigües<span>de Mataró</span></strong><small>MATARÓ · CADA GOTA COMPTA</small></div>
        <button className="icon-btn mobile-close" onClick={() => setMobileMenu(false)} aria-label="Cerrar menú"><X /></button>
      </div>
      <div className="nav-caption">MENÚ PRINCIPAL</div>
      <nav className="side-nav">
        {navItems.map(item => {
          const Icon = item.icon;
          return <button key={item.id} className={`side-link ${page === item.id ? "selected" : ""}`} onClick={() => go(item.id)}>
            <Icon size={19} /><span>{item.label}</span>{page === item.id && <span className="active-dot" />}
          </button>;
        })}
      </nav>
      <div className="sidebar-bottom">
        <div className="sidebar-tip"><div className="tip-icon"><Lightbulb size={18} /></div><strong>Un consell per avui</strong><p>Tanca l'aixeta mentre t'ensabones les mans. ¡Cada gota compta!</p></div>
        <button className="side-link muted-link" onClick={() => notify("La configuración estará disponible en la siguiente versión.")}><Settings size={18} /><span>Configuració</span></button>
        <div className="user-mini"><div className="avatar">AB</div><div><strong>Veí/ina de Mataró</strong><small>Membre de la comunitat</small></div></div>
      </div>
    </aside>
  );

  const Header = () => (
    <header className="top-header">
      <div className="header-left">
        <button className="icon-btn menu-trigger" onClick={() => setMobileMenu(true)} aria-label="Abrir menú"><Menu /></button>
        <div><div className="breadcrumb">Aigües de Mataró <span>/</span> {pageTitle}</div><div className="header-subtitle">Construim un barri més sostenible, gota a gota.</div></div>
      </div>
      <div className="header-actions">
        <button className="icon-btn notification-btn" onClick={() => setNotificationsOpen(!notificationsOpen)} aria-label="Notificaciones"><Bell size={19}/><i /></button>
        <div className="profile-switch">
          <UserRound size={16}/>
          <select value={profile} onChange={e => setProfile(e.target.value)} aria-label="Seleccionar perfil">
            <option value="adulto">Adult</option><option value="infantil">Infant</option>
          </select>
        </div>
        {notificationsOpen && <div className="notification-pop">
          <strong>Notificaciones</strong>
          <div className="notice-item"><span className="notice-dot" />El teu barri està a un 32% d'aconseguir la seva recompensa gran.</div>
          <div className="notice-item"><span className="notice-dot green" />Hi ha un nou repte d'estalvi disponible.</div>
          <button className="link-button" onClick={() => go("retos")}>Veure reptes <ChevronRight size={14}/></button>
        </div>}
      </div>
    </header>
  );

  function HomePage() {
    return <>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow light"><Sparkles size={14}/> EL CANVI COMENÇA AMB TU</div>
          <h1>¡Hola! Cada gota<br/>compta. <span>💧</span></h1>
          <p>Petites accions, grans canvis. Descobreix com està ajudant el teu barri a ahorrar aigüa.</p>
          <button className="hero-button" onClick={() => go("retos")}>Descobrir reptes <ArrowUpRight size={17}/></button>
        </div>
        <div className="hero-art"><div className="hero-circle circle-one"/><div className="hero-circle circle-two"/><div className="hero-drop">💧</div><div className="hero-leaf">🌿</div></div>
        <div className="hero-wave"/>
      </section>

      <div className="section-title-row"><div><div className="eyebrow">EL TEU RESUM</div><h2>Així anem aquest mes</h2></div><button className="text-link" onClick={() => go("consumo")}>Veure el meu consum <ChevronRight size={16}/></button></div>
      <div className="metric-grid">
        <div className="metric-card"><div className="metric-top"><span>Consum d'aigüa</span><span className="metric-icon aqua"><Droplets size={18}/></span></div><div className="metric-value">125 <small>llitres/dia</small></div><div className="metric-foot good"><TrendingDown size={15}/> 12% menys que el mes passat</div><div className="mini-bars"><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/><i/></div></div>
        <div className="metric-card"><div className="metric-top"><span>El teu barri</span><span className="metric-icon purple"><Trophy size={18}/></span></div><div className="metric-value">3.º <small>posició</small></div><div className="metric-foot good"><TrendingUp size={15}/> ¡Has pujat 2 posicions!</div><div className="rank-dots"><b/><b/><b/><b/><b/><b/></div></div>
        <div className="metric-card"><div className="metric-top"><span>Els teus punts</span><span className="metric-icon yellow"><Medal size={18}/></span></div><div className="metric-value">{points} <small>punts</small></div><div className="metric-foot neutral">{completed} de {challenges.length} reptes completats</div><Progress value={Math.round(completed / challenges.length * 100)} color="#E5AE4B"/></div>
      </div>

      <div className="content-grid">
        <section className="panel challenge-feature">
          <div className="panel-heading"><div><div className="eyebrow">REPTE COL·LECTIU DEL MES</div><h3>Un barri ple d'ombra 🌳</h3></div><span className="pill pill-green">En marxa</span></div>
          <p>Si reduïm el consum entre tots, aconseguirem més àrbres i zones d'ombra per al nostre parc.</p>
          <div className="reward-progress-label"><strong>Objetiu del barri</strong><b>68%</b></div><Progress value={68}/>
          <div className="panel-bottom"><span><Users size={15}/> 1.248 veïns participen</span><button className="text-link" onClick={() => go("lliga")}>Veure objetiu <ChevronRight size={15}/></button></div>
        </section>
        <section className="panel next-action">
          <div className="eyebrow">EL TEU SEGÜENT PAS</div><div className="action-illustration">🚿</div><h3>¿Te uneixes al repte?</h3><p>Proba a reduïr el temps de dutxa d'aquesta setmana.</p><button className="primary-button full" onClick={() => go("retos")}>Veure els meus reptes <ArrowUpRight size={16}/></button>
        </section>
      </div>

      <div className="section-title-row"><div><div className="eyebrow">LA TEVA COMUNITAT</div><h2>La Lliga de Barris</h2></div><button className="text-link" onClick={() => go("lliga")}>Veure clasificació <ChevronRight size={16}/></button></div>
      <div className="panel compact-ranking">
        {neighborhoods.slice(0, 3).map((n, i) => <div className="compact-rank" key={n.name}><span className={`rank-number rank-${i+1}`}>{i+1}</span><div className="rank-name"><strong>{n.name}</strong><small>{n.saving}% de reducció</small></div><div className="rank-score">{n.score} <small>pts</small></div><div className="rank-bar"><Progress value={n.saving * 4}/></div></div>)}
      </div>
    </>;
  }

  function ConsumptionPage() {
    const values = period === "Aquesta setmana" ? [38, 52, 45, 62, 40, 35, 48] : period === "Aquest mes" ? [48, 62, 55, 72, 66, 51, 43, 58, 49, 61, 46, 39] : period === "Aquest any" ? [58, 72, 64, 82, 55, 48, 61] : [64, 72, 52, 61, 59, 73, 65];//aqui cambio
    return <>
      <div className="page-intro"><div><div className="eyebrow">DADES D'EXEMPLE</div><h1>El meu consum d'aigüa</h1><p>Enten els teus hàbits i descobreix on pots estalviar.</p></div><span className="intro-icon"><Droplets size={27}/></span></div>
      <div className="metric-grid two-metrics">
        <div className="metric-card"><div className="metric-top"><span>Consum mitjà diari</span><span className="metric-icon aqua"><Droplets size={18}/></span></div><div className="metric-value">125 <small>llitros</small></div><div className="metric-foot good"><TrendingDown size={15}/> 12% respecte al període anterior</div></div>
        <div className="metric-card"><div className="metric-top"><span>Estalvi estimat</span><span className="metric-icon green"><Leaf size={18}/></span></div><div className="metric-value">17 <small>llitres/día</small></div><div className="metric-foot good">¡Vas per un bon camí!</div></div>
      </div>
      <section className="panel chart-panel"><div className="panel-heading"><div><div className="eyebrow">EVOLUCIÓ</div><h3>El teu consum al llarg del temps</h3></div><select className="period-select" value={period} onChange={e => setPeriod(e.target.value)}><option>Aquesta setmana</option><option>Aquest mes</option><option>Aquest any</option></select></div>
        <div className="chart-legend"><span><i className="legend-dot blue-dot"/> Consum diari</span><span><i className="legend-dot gray-dot"/> Objetiu recomendat</span></div>
        <div className="bar-chart">{values.map((v, i) => <div className="chart-column" key={i}><div className="chart-bar-wrap"><div className="chart-bar" style={{height: `${v}%`}} title={`${v * 2} litros`}/><div className="target-line"/></div><small>{period === "Este año" ? ["E","F","M","A","M","J","J","A","S","O","N","D"][i] : ["L","M","X","J","V","S","D"][i]}</small></div>)}</div>
        <div className="chart-note"><Lightbulb size={17}/><span>Consell: reduïr un minut la dutxa pot ajudar-te a estalviar aigüa cada dia.</span></div>
      </section>
      {profile === "adulto" ? <section className="panel invoice-panel"><div className="panel-heading"><div><div className="eyebrow">ÀREA PRIVADA · DEMOSTRACIÓ</div><h3>Factures i gastos</h3></div><span className="metric-icon aqua"><LockKeyhole size={18}/></span></div><div className="invoice-row"><div className="invoice-symbol"><CalendarDays/></div><div className="invoice-info"><strong>Factura d'exemple</strong><small>Període il·lustratiu · Últim recib</small></div><strong className="invoice-price">28,50 €</strong><button className="outline-button" onClick={() => notify("Esta factura es ficticia: no hay documentos reales conectados.")}>Veure detalls</button></div><p className="fine-print">Imports i consums ficticis. La conexió amb factures reals s'incorporaria en una fase posterior.</p></section> : <section className="panel kid-callout"><span>🦸</span><div><h3>¡La teva misió d'estalvi!</h3><p>Aquesta setmana, ajuda en casa a tancar bé totes les aixetes.</p></div><button className="primary-button" onClick={() => go("retos")}>Veure reptes</button></section>}
    </>;
  }

  function MapPage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">MATARÓ · DADES SIMULADES</div><h1>L'estalvi en el mapa</h1><p>Explora com evoluciona el consum d'aigüa en els barris.</p></div><span className="intro-icon"><Map size={27}/></span></div>
      <div className="map-layout">
        <section className="panel map-panel"><div className="panel-heading"><div><div className="eyebrow">MAPA DE CALOR</div><h3>Comparativa per barris</h3></div><span className="pill pill-blue">Vista demostrativa</span></div>
          <div className="illustrative-map">
            <div className="map-river"/>
            <button className={`map-block block-centre ${selectedNeighborhood==="Centre"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Centre")}><strong>Centre</strong><span>18%</span></button>
            <button className={`map-block block-eixample ${selectedNeighborhood==="Eixample"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Eixample")}><strong>Eixample</strong><span>15%</span></button>
            <button className={`map-block block-roca ${selectedNeighborhood==="Rocafonda"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Rocafonda")}><strong>Rocafonda</strong><span>12%</span></button>
            <button className={`map-block block-cerd ${selectedNeighborhood==="Cerdanyola"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Cerdanyola")}><strong>Cerdanyola</strong><span>9%</span></button>
            <button className={`map-block block-pera ${selectedNeighborhood==="Peramàs"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Peramàs")}><strong>Peramàs</strong><span>7%</span></button>
            <button className={`map-block block-cirera ${selectedNeighborhood==="Cirera"?"map-selected":""}`} onClick={() => setSelectedNeighborhood("Cirera")}><strong>Cirera</strong><span>6%</span></button>
            <div className="map-compass">N ↑</div>
          </div>
          <div className="map-legend"><span>Menor estalvi</span><i className="legend-gradient"/><span>Major estalvi</span></div>
          <p className="fine-print">Mapa esquemàtic, no geogràfic. Els porcentatges són dades ficticies per a mostrar la interacció.</p>
        </section>
        <section className="panel selected-neighborhood"><div className="eyebrow">BARRI SELECCIONAT</div><h2>{currentNeighborhood.name}</h2><div className="selected-saving">{currentNeighborhood.saving}% <small>de reducció</small></div><Progress value={currentNeighborhood.saving * 4}/><div className="detail-stat"><span>Puntuació</span><strong>{currentNeighborhood.score} pts</strong></div><div className="detail-stat"><span>Habitants (aprox.)</span><strong>{currentNeighborhood.residents}</strong></div><div className="detail-stat"><span>Evolució recent</span><strong className={currentNeighborhood.trend.startsWith("−")?"negative":"good"}>{currentNeighborhood.trend}</strong></div><button className="primary-button full" onClick={() => go("lliga")}>Veure en la Lliga <ChevronRight size={16}/></button></section>
      </div>
      <section className="panel neighborhood-list"><div className="panel-heading"><h3>Tots els barris</h3><span className="fine-print">Selecciona un per a veure les dades</span></div>{neighborhoods.map(n => <button className={`neighborhood-row ${selectedNeighborhood===n.name?"row-active":""}`} key={n.name} onClick={() => setSelectedNeighborhood(n.name)}><span className={`neighborhood-dot ${n.color}`}/><strong>{n.name}</strong><span>{n.saving}% ahorro</span><span className="row-score">{n.score} pts</span><ChevronRight size={16}/></button>)}</section>
    </>;
  }

  function LeaguePage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">COMPETICIÓ POSITIVA</div><h1>La Lliga de Barris</h1><p>Quan un barri estalvia, tota la comunitat guanya.</p></div><span className="intro-icon trophy-intro"><Trophy size={27}/></span></div>
      <section className="league-banner"><div><span className="eyebrow light">TEMPORADA ACTUAL · DEMOSTRACIÓ</span><h2>¡Cada gota suma punts!</h2><p>La clasificació es basa en la reducció porcentual del consum per a que tots els barris puguin participar.</p></div><div className="league-cup">🏆</div></section>
      <section className="panel league-table"><div className="panel-heading"><div><div className="eyebrow">CLASIFICACIÓ</div><h3>Barris participants</h3></div><span className="pill pill-green">Actualizació simulada</span></div>{neighborhoods.map((n,i)=><div className="league-row" key={n.name}><div className={`league-position pos-${i+1}`}>{i===0?"🥇":i===1?"🥈":i===2?"🥉":i+1}</div><div className="league-name"><strong>{n.name}</strong><small>{n.saving}% de reducció del consum</small></div><div className="league-progress"><Progress value={n.saving*4.5}/></div><strong className="league-points">{n.score.toLocaleString("es-ES")} <small>pts</small></strong></div>)}</section>
      <div className="section-title-row"><div><div className="eyebrow">L'ESFORÇ TÉ RECOMPENSA</div><h2>Objetius comunitaris</h2></div><button className="text-link" onClick={() => go("comunidad")}>Participar <ChevronRight size={16}/></button></div>
      <div className="reward-grid">{rewards.slice(0,showAllRewards?3:2).map(r=>{const Icon=r.icon;return <article className="reward-card" key={r.id}><div className={`reward-art ${r.tone}`}><Icon size={34}/><span>{r.level}</span></div><div className="reward-content"><span className={`pill ${r.progress===100?"pill-green":"pill-blue"}`}>{r.status}</span><h3>{r.title}</h3><p>{r.desc}</p><div className="reward-progress-label"><span>Progres de l'objectiu</span><strong>{r.progress}%</strong></div><Progress value={r.progress}/></div></article>})}</div>
      <button className="outline-button show-more" onClick={()=>setShowAllRewards(!showAllRewards)}>{showAllRewards?"Mostrar menos":"Ver todas las recompensas"}</button>
    </>;
  }

  function CommunityPage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">LA TEVA VEU COMPTA</div><h1>Comunitat</h1><p>Participa en les decisions que milloren el teu barri.</p></div><span className="intro-icon"><Users size={27}/></span></div>
      <div className="community-grid">
        <section className="panel poll-panel"><div className="poll-icon"><Vote size={22}/></div><div className="eyebrow">ENQUESTA OBERTA · Rocafonda</div><h2>Què millora necessita més el nostre barri?</h2><p>La teva opinió ajudarà a decidir el destí de las pròximes recompenses comunitaries.</p><div className="poll-options">{["🌳 Més zones verds i ombra","⛲ Fonts públiques renovades","🛝 Millorar els parcs infantils"].map(option=><button key={option} disabled={voted} className={`poll-option ${vote===option?"chosen":""}`} onClick={()=>setVote(option)}><span className="radio-mark">{vote===option?"✓":""}</span>{option}</button>)}</div><button className="primary-button full" disabled={!vote||voted} onClick={submitVote}>{voted?"Voto registrado ✓":"Enviar mi voto"}</button>{voted&&<div className="success-message"><CheckCircle2 size={17}/> ¡Gracias por participar! Tu opinión cuenta.</div>}<small className="fine-print">Enquesta demostrativa: el voto solo se conserva durante esta sesión.PRIRPIROR</small></section>
        <section className="panel community-side"><div className="eyebrow">EN EL TEU BARRI</div><h3>Petits gestos, grans canvis.</h3><div className="community-illustration">🌳 🏡 🌼</div><div className="community-stat"><strong>1.248</strong><span>veïns participant</span></div><div className="community-stat"><strong>3</strong><span>propostes comunitaries</span></div><button className="outline-button full" onClick={()=>go("mapa")}>Explorar el meu barrio <MapPin size={16}/></button></section>
      </div>
      <div className="section-title-row"><div><div className="eyebrow">PROPUESTAS</div><h2>Ideas para mejorar el barrio</h2></div><span className="pill pill-blue">3 propuestas</span></div>
      <div className="proposal-grid"><article className="proposal-card"><span>🌳</span><div><strong>Más sombra en el parque</strong><small>Espacios frescos para el verano</small></div><Heart size={18}/></article><article className="proposal-card"><span>⛲</span><div><strong>Fuentes accesibles</strong><small>Agua pública para todos</small></div><Heart size={18}/></article><article className="proposal-card"><span>🛝</span><div><strong>Parque infantil renovado</strong><small>Un espacio para jugar y convivir</small></div><Heart size={18}/></article></div>
    </>;
  }

  function RewardsPage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">EL AHORRO TIENE RECOMPENSA</div><h1>Recompensas del barrio</h1><p>Los pequeños ahorros se convierten en mejoras reales para toda la comunidad.</p></div><span className="intro-icon"><Gift size={27}/></span></div>
      <div className="reward-grid">{rewards.map(r => { const Icon = r.icon; return <article className="reward-card" key={r.id}><div className={`reward-art ${r.tone}`}><Icon size={34}/><span>{r.level}</span></div><div className="reward-content"><span className={`pill ${r.progress === 100 ? "pill-green" : "pill-blue"}`}>{r.status}</span><h3>{r.title}</h3><p>{r.desc}</p><div className="reward-progress-label"><span>Progreso del objetivo</span><strong>{r.progress}%</strong></div><Progress value={r.progress}/></div></article>; })}</div>
      <section className="panel encouragement"><div className="encouragement-icon">🏘️</div><div><h3>La recompensa la decide el barrio</h3><p>Cuando se alcanza un objetivo colectivo, la comunidad puede priorizar mejoras como fuentes, parques con sombra o zonas de juego.</p><button className="text-link" onClick={() => go("comunidad")}>Participar en la decisión <ChevronRight size={15}/></button></div></section>
    </>;
  }

  function ProfilePage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">TU ESPACIO PERSONAL</div><h1>Mi perfil</h1><p>Consulta tu participación en AQUA BARRIS.</p></div><span className="intro-icon"><UserCircle2 size={27}/></span></div>
      <section className="panel"><div className="user-mini profile-large"><div className="avatar">AB</div><div><strong>Vecino/a de Mataró</strong><small>Miembro de la comunidad · Barrio de Rocafonda</small></div></div><div className="metric-grid two-metrics"><div className="metric-card"><div className="metric-top"><span>Puntos conseguidos</span><span className="metric-icon yellow"><Medal size={18}/></span></div><div className="metric-value">{points} <small>puntos</small></div></div><div className="metric-card"><div className="metric-top"><span>Retos completados</span><span className="metric-icon aqua"><Target size={18}/></span></div><div className="metric-value">{completed} <small>de {challenges.length}</small></div></div></div><div className="panel-heading"><h3>Tipo de experiencia</h3></div><p className="fine-print">Cambia entre la vista adulta y la infantil desde el selector de la parte superior. La vista infantil prioriza retos y acciones, y oculta los gastos y facturas.</p></section>
    </>;
  }

  function ChallengesPage() {
    return <>
      <div className="page-intro"><div><div className="eyebrow">JUEGA · APRENDE · AHORRA</div><h1>Retos de ahorro</h1><p>Convierte tus buenos hábitos en puntos para tu comunidad.</p></div><span className="intro-icon"><Target size={27}/></span></div>
      <section className="points-banner"><div><span className="eyebrow light">TU PUNTUACIÓN</span><div className="points-total">{points} <small>puntos</small></div><p>Has completado {completed} de {challenges.length} retos.</p></div><div className="points-medal">🏅</div></section>
      <div className="section-title-row"><div><div className="eyebrow">ACTIVIDADES</div><h2>Retos disponibles</h2></div><span className="pill pill-green">{completed}/{challenges.length} completados</span></div>
      <div className="challenge-list">{challenges.map(c=>{const Icon=c.icon;return <article className={`challenge-row ${c.done?"challenge-done":""}`} key={c.id}><div className="challenge-icon"><Icon size={23}/></div><div className="challenge-info"><div className="challenge-meta"><span>{c.tag}</span><b>+{c.points} puntos</b></div><h3>{c.title}</h3><p>{c.desc}</p></div><button className={c.done?"completed-button":"primary-button"} onClick={()=>toggleChallenge(c.id)}>{c.done?<><Check size={16}/> Hecho</>: "Completar"}</button></article>})}</div>
      <section className="panel encouragement"><div className="encouragement-icon">💧</div><div><h3>¡Cada acción cuenta!</h3><p>Los puntos representan tu participación en los retos. El objetivo es que todo el barrio se implique y consiga mejoras colectivas.</p></div></section>
    </>;
  }

  const pageContent = {
    inicio: <HomePage/>, consumo: <ConsumptionPage/>, mapa: <MapPage/>,
    lliga: <LeaguePage/>, comunidad: <CommunityPage/>, retos: <ChallengesPage/>,
    recompensas: <RewardsPage/>, perfil: <ProfilePage/>
  };

  return <div className="app-shell"><Sidebar/><div className="main-area"><Header/><main className="page-content">{pageContent[page] || <HomePage/>}</main><footer className="app-footer"><span>💧 AQUA BARRIS</span><span>Una comunidad que ahorra, una ciudad que gana.</span><span>Prototipo interactivo · Datos simulados</span></footer></div>{mobileMenu&&<button className="mobile-backdrop" onClick={()=>setMobileMenu(false)} aria-label="Cerrar menú"/>}{toast&&<div className="toast"><CheckCircle2 size={18}/>{toast}</div>}</div>;
}

export default App;