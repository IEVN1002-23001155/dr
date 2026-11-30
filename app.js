"use strict";

// Perfiles y cuentas de ejemplo.
const CLINIC = {id:"consultorio-demo", name:"Iván Ramírez", email:"consultorio@cerca.test", role:"clinic"};
const PATIENT = {id:"paciente-demo", name:"Ana Torres", email:"paciente@cerca.test", role:"patient"};
const DEMO_PASSWORD = "CercaDemo26";
const STORAGE = "cerca-salud-v2";
const SESSION = "cerca-salud-v2-session";

const doctors = [
  // Perfiles ficticios, con servicios y modalidades de ejemplo.
  {id:"laura", name:"Dra. Laura Méndez", initials:"LM", specialty:"Medicina general", zone:"La Martinica", clinic:"Consultorio Horizonte", fee:750, follow:600, rating:"4.8", opinions:42, photo:0, coverage:["particular","reembolso"], today:["16:30","18:00","19:00"], alias:"medico familiar medicina familiar", days:[1,2,4], times:["10:00","12:30","17:00"], modes:["Presencial","En línea"], bio:"Consulta de primer contacto, prevención y seguimiento de salud."},
  {id:"mateo", name:"Lic. Mateo Rivas", initials:"MR", specialty:"Psicología", zone:"Centro", clinic:"Consultorio Encuentro", fee:700, follow:650, rating:"4.9", opinions:31, photo:1, coverage:["particular","reembolso"], today:["17:30","19:30"], alias:"psicologo terapia", days:[1,3,5], times:["11:00","15:30","18:00"], modes:["Presencial","En línea"], bio:"Atención psicológica para personas adultas."},
  {id:"renata", name:"Dra. Renata Valle", initials:"RV", specialty:"Dermatología", zone:"Campestre", clinic:"Consultorio Encino", fee:1000, follow:800, rating:"4.7", opinions:26, photo:2, coverage:["particular","convenio"], today:[], alias:"dermatologa piel", days:[2,3,5], times:["09:30","12:00","16:30"], modes:["Presencial"], bio:"Consulta para revisión y seguimiento de la piel, el cabello y las uñas."},
  {id:"andres", name:"Dr. Andrés Castillo", initials:"AC", specialty:"Ginecología", zone:"Arbide", clinic:"Consultorio Sauces", fee:1200, follow:900, rating:"4.9", opinions:53, photo:3, coverage:["particular","reembolso"], today:[], alias:"ginecologo", days:[3,4,6], times:["08:30","13:00","17:30"], modes:["Presencial","En línea"], bio:"Consulta ginecológica de prevención y seguimiento."},
  {id:"camila",name:"Dra. Camila Roldán",initials:"CR",specialty:"Medicina general",zone:"Campestre",clinic:"Consultorio Arboleda",fee:620,follow:520,rating:"4.9",opinions:21,photo:4,coverage:["particular"],today:[],days:[1,3,5],times:["08:30","13:00","16:45"],modes:["Presencial"],alias:"medica familiar medicina familiar",bio:"Consulta de primer contacto y seguimiento preventivo."},
  {id:"bruno",name:"Dr. Bruno Salas",initials:"BS",specialty:"Odontología",zone:"Valtierra",clinic:"Consultorio Cauce",fee:680,follow:530,rating:"4.8",opinions:18,photo:5,coverage:["particular","reembolso"],today:["17:15","18:30"],days:[1,2,5],times:["10:30","15:30","18:00"],modes:["Presencial"],alias:"dentista dental",bio:"Consulta de valoración y atención odontológica general."},
  {id:"sofia",name:"Lic. Sofía Navarro",initials:"SN",specialty:"Nutrición",zone:"Zona Sur",clinic:"Consultorio Oliva",fee:580,follow:490,rating:"4.9",opinions:22,photo:6,coverage:["particular"],today:["15:30","19:00"],days:[1,3,6],times:["09:00","13:30","17:45"],modes:["Presencial","En línea"],alias:"nutriologa nutriologo",bio:"Consulta de nutrición y seguimiento de hábitos alimentarios."},
  {id:"diego",name:"Lic. Diego Ferrer",initials:"DF",specialty:"Fisioterapia",zone:"Zona Norte",clinic:"Consultorio Roble",fee:820,follow:650,rating:"4.8",opinions:16,photo:7,coverage:["particular","convenio"],today:["18:00"],days:[2,4,6],times:["09:45","13:15","16:30"],modes:["Presencial"],alias:"fisioterapeuta rehabilitacion",bio:"Consulta de valoración del movimiento y rehabilitación física."}
];
const specialties = [
  {name:"Medicina general", detail:"Consulta de primer contacto", icon:"stethoscope"},
  {name:"Psicología", detail:"Bienestar emocional", icon:"heart"},
  {name:"Dermatología", detail:"Cuidado de la piel", icon:"spark"},
  {name:"Ginecología", detail:"Prevención y seguimiento", icon:"shield"},
  {name:"Odontología", detail:"Cuidado dental", icon:"tooth"},
  {name:"Nutrición", detail:"Atención nutricional", icon:"leaf"},
  {name:"Fisioterapia", detail:"Rehabilitación física", icon:"movement"}
];
const symbols = {
  pin:'<path d="M20 10a8 8 0 1 0-16 0c0 5 8 11 8 11s8-6 8-11Z"/><circle cx="12" cy="10" r="2.4"/>',
  search:'<circle cx="10.7" cy="10.7" r="6.2"/><path d="m15.2 15.2 4.3 4.3"/>',
  calendar:'<rect x="3" y="5.2" width="18" height="16" rx="2.4"/><path d="M7.5 3v5m9-5v5M3 10h18m-13 5h2m4 0h2"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  video:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="m16 10 5-3v10l-5-3"/>',
  user:'<circle cx="12" cy="8" r="3.4"/><path d="M5 21v-1a7 7 0 0 1 14 0v1"/>',
  group:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-1a6 6 0 0 1 12 0v1m2-15a3 3 0 0 1 0 6m1 3a5 5 0 0 1 3 5v1"/>',
  clinic:'<path d="M5 21V7h14v14M3 21h18M9 7V3h6v4m-3 3v6m-3-3h6"/>',
  wallet:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><path d="M3 9h18m-5 6h2"/>',
  shield:'<path d="M12 3 5 6v5a9 9 0 0 0 7 9 9 9 0 0 0 7-9V6l-7-3Z"/><path d="m9 12 2 2 4-4"/>',
  check:'<path d="m5 12 4.4 4.4L19 7"/>',
  heart:'<path d="M20.8 8.8c0 4.2-8.8 9.4-8.8 9.4s-8.8-5.2-8.8-9.4a4.6 4.6 0 0 1 8.8-1.7 4.6 4.6 0 0 1 8.8 1.7Z"/>',
  spark:'<path d="M12 2c.9 6 3 8.1 9 9-6 .9-8.1 3-9 9-.9-6-3-8.1-9-9 6-.9 8.1-3 9-9Z"/><path d="M19 2v4m-2-2h4M3 18v4m-2-2h4"/>',
  stethoscope:'<path d="M5 3H3v6a5 5 0 0 0 10 0V3h-2M8 14v2a5 5 0 0 0 10 0v-2"/><circle cx="18" cy="11" r="2.5"/>',
  bell:'<path d="M18 8a6 6 0 0 0-12 0c0 6-2 7-2 8h16c0-1-2-2-2-8m-9 11a3 3 0 0 0 6 0"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  sliders:'<path d="M4 7h16M4 12h16M4 17h16"/><path d="M8 5v4m8 1v4m-6 1v4"/>',
  logout:'<path d="M10 4H5v16h5m3-12 4 4-4 4m-4-4h11"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  close:'<path d="m6 6 12 12M18 6 6 18"/>',
  eye:'<path d="M2 12a11 11 0 0 1 20 0 11 11 0 0 1-20 0Z"/><circle cx="12" cy="12" r="2.5"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  compare:'<path d="M3 7h18M3 17h18M7 4l-3 3 3 3m10 4 3 3-3 3"/>' ,
  tooth:'<path d="M12 5c-2-1.4-5.2-2.8-7.2-.7C2.2 7.3 4 11 5.4 14c1.3 2.9 1.2 6 3 6 1.8 0 1.6-5.7 3.6-5.7s1.8 5.7 3.6 5.7c1.8 0 1.7-3.1 3-6 1.4-3 3.2-6.7.6-9.7C17.2 2.2 14 3.6 12 5Z"/>' ,
  leaf:'<path d="M19.5 4.5c-8.5-.2-14 3-14 8.5a5.5 5.5 0 0 0 5.5 5.5c5.5 0 8.7-5.5 8.5-14Z"/><path d="M4 20c2-4 5-7 9-9"/>' ,
  movement:'<circle cx="12" cy="4.2" r="2"/><path d="M3 8.3h18m-9 0v6m0 0-4 6m4-6 4 6"/>' ,
  star:'<path d="m12 3 2.8 5.7 6.3.9-4.5 4.4 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.5-4.4 6.3-.9L12 3Z"/>' ,
  lock:'<rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'
};
const icon = name => `<svg class="icon icon-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${symbols[name]}</svg>`;
const $ = selector => document.querySelector(selector);
const main = $("#main");
const dialog = $("#dialog");
const byId = id => doctors.find(doctor => doctor.id === id);
const escapeHtml = value => String(value ?? "").replace(/[&<>"']/g, char => (
  {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]
));
const opt = (value, label = value, chosen = "") =>
  `<option value="${escapeHtml(value)}"${value === chosen ? " selected" : ""}>${escapeHtml(label)}</option>`;
const normalize = value => String(value).normalize("NFD").replace(/\p{M}/gu,"").toLowerCase().trim();
const mxn = new Intl.NumberFormat("es-MX", {style:"currency", currency:"MXN", maximumFractionDigits:0});
const localDate = new Intl.DateTimeFormat("en-CA", {timeZone:"America/Mexico_City", year:"numeric", month:"2-digit", day:"2-digit", hour:"2-digit", minute:"2-digit", hourCycle:"h23"});
const fullDate = new Intl.DateTimeFormat("es-MX", {timeZone:"UTC", weekday:"long", month:"long", day:"numeric"});
const shortDate = new Intl.DateTimeFormat("es-MX", {timeZone:"UTC", weekday:"short", month:"short", day:"numeric"});
const nowParts = () => Object.fromEntries(localDate.formatToParts().map(item => [item.type,item.value]));
const slotDate = slot => slot.slice(0,10);
const hour = slot => slot.slice(11,16);
const money = value => `${mxn.format(value)} MXN`;
const dateLabel = (date, format = fullDate) => {
  const value = new Date(`${date}T12:00:00Z`);
  return Number.isFinite(value.getTime()) ? format.format(value) : "Fecha por definir";
};
const slotLabel = slot => `${dateLabel(slotDate(slot),shortDate)} · ${hour(slot)} h`;
const amount = (doctor,service) => service === "Seguimiento" ? doctor.follow : doctor.fee;
const initials = name => name.trim().split(/\s+/).slice(0,2).map(word => word[0]).join("").toUpperCase();

// Fechas y disponibilidad local.
function day(offset = 0) {
  const {year,month,day:date} = nowParts();
  return new Date(Date.UTC(Number(year), Number(month)-1, Number(date)+offset)).toISOString().slice(0,10);
}

function localStamp() {
  const {year,month,day:date,hour,minute} = nowParts();
  return `${year}-${month}-${date}T${hour}:${minute}`;
}

function readStorage(storage, key, fallback) {
  try { return JSON.parse(window[storage].getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function writeStorage(storage, key, value) {
  try { window[storage].setItem(key,JSON.stringify(value)); }
  catch { return; }
}

function initialData() {
  return {
    version:3, patients:[{...PATIENT}], favorites:[], blocked:[], published:[], alerts:[], waitlist:[], reviews:[],
    appointments:[{
      id:"CS-0101", doctorId:"renata", patientId:PATIENT.id, slot:`${day(-5)}T10:30`,
      service:"Primera consulta", mode:"Presencial", price:1000, status:"Atendida"
    }]
  };
}

function isData(data) {
  return [2,3].includes(data?.version) && ["patients","favorites","blocked","published","alerts","appointments"].every(key => Array.isArray(data[key]));
}

const stored = readStorage("localStorage",STORAGE,null);
const normalizeData = source => ({...source,version:3,waitlist:Array.isArray(source.waitlist) ? source.waitlist : [],reviews:Array.isArray(source.reviews) ? source.reviews : []});
let data = isData(stored) ? normalizeData(stored) : initialData();
let authId = readStorage("sessionStorage",SESSION,"");
let pendingBooking = null;
let returnPath = "";
let pendingAction = null;
let flashTimer;
let appointmentFilter = "upcoming";
let office = {doctorId:"laura", day:day(1)};
const searchDefaults = () => ({query:"", specialty:"", zone:"", mode:"", budget:"", coverage:"", sort:"next", when:""});
let filters = searchDefaults();
let compareIds = readStorage("sessionStorage","cerca-salud-compare",[]);
compareIds = Array.isArray(compareIds) ? [...new Set(compareIds.filter(id => byId(id)))].slice(0,3) : [];
let pendingWait = "";
let waitResume = "";
const allAccounts = () => [...data.patients, CLINIC];
const account = () => allAccounts().find(item => item.id === authId);
const patient = () => account()?.role === "patient";
const clinic = () => account()?.role === "clinic";
const persist = () => writeStorage("localStorage",STORAGE,data);
const dashboard = () => clinic() ? "agenda" : "mi-espacio";
const publicRoutes = new Set(["inicio","directorio","perfil","para-consultorios","comparar","entrar","registro","recuperar","privacidad","marca"]);
const patientRoutes = new Set(["mi-espacio","mis-citas","guardados","lista-de-espera"]);
const sharedRoutes = new Set(["avisos","cuenta"]);

function schedule(doctor) {
  const base = doctor.days.flatMap(offset => doctor.times.map(value => `${day(offset)}T${value}`));
  const added = data.published.filter(item => item.doctorId === doctor.id).map(item => item.slot);
  const today = (doctor.today ?? []).map(value => `${day()}T${value}`);
  return [...new Set([...today,...base,...added])].sort();
}

function occupied(doctorId, slot, editing = "") {
  return data.appointments.find(item =>
    item.doctorId === doctorId && item.slot === slot && item.id !== editing && item.status !== "Cancelada"
  );
}

function blocked(doctorId, slot) {
  return data.blocked.some(item => item.doctorId === doctorId && item.slot === slot);
}

function available(doctor, editing = "") {
  const cut = localStamp();
  return schedule(doctor).filter(slot =>
    slot > cut && !occupied(doctor.id,slot,editing) && !blocked(doctor.id,slot)
  );
}

function go(path) {
  if (location.hash === `#${path}`) render();
  else location.hash = path;
}

function route() {
  const [view,id] = (location.hash.slice(1) || "inicio").split("/");
  const views = {main:"inicio",especialistas:"directorio",consultorios:"para-consultorios",identidad:"marca",citas:"mis-citas","como-funciona":"inicio"};
  const profiles = {"laura-mendez":"laura","mateo-rivas":"mateo","renata-valle":"renata","andres-castillo":"andres","ines-castillo":"andres"};
  return {view:Object.hasOwn(views,view) ? views[view] : view,id:id && Object.hasOwn(profiles,id) ? profiles[id] : id};
}

function flash(message) {
  clearTimeout(flashTimer);
  const element = $("#announcement");
  element.hidden = false;
  element.textContent = message;
  flashTimer = setTimeout(() => element.hidden = true,3600);
}

function picture(doctor, className = "") {
  return `<span aria-hidden="true" class="portrait ${className}" style="--portrait:url('assets/retrato-${doctor.photo}.webp')">${doctor.initials}</span>`;
}

function tile(name,tone = "") {
  return `<span class="tile ${tone}">${icon(name)}</span>`;
}

function alertList() {
  return data.alerts.filter(item => item.accountId === authId).slice().reverse();
}

function header(view) {
  const user = account();
  const unread = user ? alertList().filter(item => !item.read).length : 0;
  $("#header-actions").innerHTML = user ? `
    <a class="bell" href="#avisos" aria-label="${unread ? `Notificaciones, ${unread} sin leer` : "Notificaciones"}">${icon("bell")}${unread ? `<span>${Math.min(unread,99)}</span>` : ""}</a>
    <details class="user-menu">
      <summary><span class="avatar">${escapeHtml(initials(user.name))}</span><span class="menu-name">${escapeHtml(user.name.split(" ")[0])}</span>${icon("chevron")}</summary>
      <div class="menu-popover">
        <a href="#${dashboard()}">${icon("grid")} ${clinic() ? "Panel del consultorio" : "Mi espacio"}</a>
        <a href="#cuenta">${icon("user")} Mi cuenta</a>
        <button type="button" data-act="logout">${icon("logout")} Cerrar sesión</button>
      </div>
    </details>` : `
    <a class="button quiet" href="#entrar">Iniciar sesión</a>
    <a class="button primary" href="#registro">Crear cuenta</a>`;
  document.querySelectorAll("[data-nav]").forEach(link => {
    const active = link.dataset.nav === view || (view === "perfil" && link.dataset.nav === "directorio");
    if (active) link.setAttribute("aria-current","page");
    else link.removeAttribute("aria-current");
  });
}

// Directorio y portada.
function searchBox() {
  return `<form id="search-form" class="search-box" role="search">
    <label><span>Especialidad o nombre</span><span class="input-icon">${icon("search")}<input name="query" maxlength="80" value="${escapeHtml(filters.query)}" placeholder="Ej. Medicina general" autocomplete="off"></span></label>
    <label><span>Zona en León</span><span class="input-icon">${icon("pin")}<select name="zone">${opt("","Todas",filters.zone)}${[...new Set(doctors.map(doctor => doctor.zone))].map(zone => opt(zone,zone,filters.zone)).join("")}</select></span></label>
    <button class="button primary" type="submit" aria-label="Buscar especialistas">Buscar</button>
  </form>`;
}

function hasFavorite(id) {
  return data.favorites.some(item => item.accountId === authId && item.doctorId === id);
}

function providerCard(doctor, next = available(doctor)[0]) {
  const saved = hasFavorite(doctor.id);
  return `<article class="provider-card">
    <div class="provider-top">${picture(doctor)}
      <div><p class="specialty">${doctor.specialty}</p><h3><a href="#perfil/${doctor.id}">${doctor.name}</a></h3></div>
      <button class="icon-button favorite" type="button" data-act="favorite" data-id="${doctor.id}" aria-label="${saved ? "Quitar de guardados" : "Guardar perfil"} de ${doctor.name}" aria-pressed="${saved}">${icon("heart")}</button>
    </div>
    <div class="provider-meta"><span class="score" aria-label="${doctor.rating} de 5">★ ${doctor.rating}</span><span>Valoración de ejemplo</span></div>
    <p class="provider-line">${icon("pin")} ${doctor.zone}, León</p>
    <p class="provider-line provider-coverage">${icon("wallet")} ${coverageLabel(doctor.coverage.at(-1))}</p>
    <div class="mode-line">${doctor.modes.map(mode => `<span>${mode}</span>`).join("")}</div>
    <div class="provider-next">${icon("calendar")} ${next ? `Próxima cita · ${slotLabel(next)}` : "Sin horarios disponibles"}</div>
    <div class="provider-bottom"><div><small>Primera consulta</small><strong>${money(doctor.fee)}</strong></div><a class="button primary" href="#perfil/${doctor.id}">Ver horarios</a></div>
    <div class="provider-actions">${compareControl(doctor.id)}</div>
  </article>`;
}

function clinicInfo() {
  return `<section class="subpage wrap">
    <div class="clinic-promo clinic-page">
      <div class="clinic-photo" role="img" aria-label="Ilustración del equipo médico en recepción"></div>
      <div><p class="kicker">Espacio para consultorios</p><h1>Tus citas y horarios en una agenda</h1><p>Recepción puede ver las reservas, abrir nuevos horarios y actualizar el estado de cada cita.</p><a class="button light" href="#${clinic() ? "agenda" : "entrar/clinic"}">Entrar al panel de consultorio</a></div>
    </div>
    <div class="how-grid clinic-how">
      <article>${tile("calendar")}<h3>Agenda por profesional</h3><p>Consulta fecha, modalidad y folio de las citas del directorio.</p></article>
      <article>${tile("clock","warm")}<h3>Horarios disponibles</h3><p>Publica o bloquea horarios para recibir nuevas reservas.</p></article>
      <article>${tile("bell")}<h3>Avisos</h3><p>Consulta los cambios de estado y horario dentro del panel.</p></article>
    </div>
  </section>`;
}

function directory() {
  return `<section class="directory-head"><div class="wrap">
    <p class="location">${icon("pin")} León, Guanajuato</p><h1>Encuentra un especialista</h1>
    <p class="lead">Filtra por lo que necesitas y compara el precio de consulta antes de reservar.</p>${searchBox()}
  </div></section>
  <section class="wrap directory-layout">
    <details class="filter-panel" open>
      <summary>${icon("sliders")} Filtros ${icon("chevron")}</summary>
      <form id="filter-form">
        <label>Especialidad<select name="specialty" data-filter>${opt("","Todas",filters.specialty)}${specialties.map(item => opt(item.name,item.name,filters.specialty)).join("")}</select></label>
        <label>Modalidad<select name="mode" data-filter>${["","Presencial","En línea"].map(value => opt(value,value || "Todas",filters.mode)).join("")}</select></label>
        <label>Precio de primera consulta<select name="budget" data-filter>${opt("","Cualquier precio",filters.budget)}${["800","1000"].map(value => opt(value,`Hasta ${money(Number(value))}`,filters.budget)).join("")}</select></label>
        <label>Pago o cobertura<select name="coverage" data-filter>${opt("","Cualquiera",filters.coverage)}${coverageOptions.map(([key,label]) => opt(key,label,filters.coverage)).join("")}</select></label>
        <label>Disponibilidad<select name="when" data-filter>${[["","Cualquier fecha"],["today","Hoy"],["two","Hoy o mañana"],["week","Próximos 7 días"]].map(([key,label]) => opt(key,label,filters.when)).join("")}</select></label>
        <button class="button outline" type="button" data-act="clear">Limpiar filtros</button>
      </form>
    </details>
    <div class="directory-main">
      <div class="results-bar"><p id="result-count" aria-live="polite"></p><label>Ordenar por<select name="sort" data-filter>${[["next","Primer horario libre"],["price","Menor precio"],["rating","Mayor calificación"]].map(([value,name]) => opt(value,name,filters.sort)).join("")}</select></label></div>
      <details class="ranking-info"><summary>Cómo se ordenan los resultados</summary><p>El orden inicial muestra primero el siguiente horario libre. También puedes ordenar por precio o calificación.</p></details>
      <div class="provider-grid" id="results"></div>
    </div>
  </section>`;
}

function renderResults() {
  const results = $("#results");
  if (!results) return;
  const words = normalize(filters.query).split(/\s+/).filter(Boolean);
  const matches = doctors.map(doctor => ({doctor,next:available(doctor)[0]})).filter(({doctor,next}) => {
    const searchable = normalize(`${doctor.name} ${doctor.specialty} ${doctor.zone} ${doctor.clinic} ${doctor.alias}`);
    return words.every(word => searchable.includes(word))
      && (!filters.zone || doctor.zone === filters.zone)
      && (!filters.specialty || doctor.specialty === filters.specialty)
      && (!filters.mode || doctor.modes.includes(filters.mode))
      && (!filters.budget || doctor.fee <= Number(filters.budget))
      && (!filters.coverage || doctor.coverage.includes(filters.coverage))
      && (!filters.when || (next && slotDate(next) <= day(({today:0,two:1,week:6})[filters.when] ?? 6)));
  }).sort((a,b) => {
    if (filters.sort === "price") return a.doctor.fee-b.doctor.fee;
    if (filters.sort === "rating") return Number(b.doctor.rating)-Number(a.doctor.rating);
    return (a.next ?? "z").localeCompare(b.next ?? "z") || a.doctor.fee-b.doctor.fee;
  });
  $("#result-count").textContent = `${matches.length} ${matches.length === 1 ? "especialista de ejemplo" : "especialistas de ejemplo"}`;
  results.innerHTML = matches.length ? matches.map(item => providerCard(item.doctor,item.next)).join("")
    : empty("search","Sin coincidencias","Prueba otra especialidad o elimina un filtro.",'<button type="button" class="button outline" data-act="clear">Mostrar todos</button>');
}

// Selección de cita y acceso de prueba.
let draft = null;
let bookingResume = null;

function beginProfile(doctor, original = null) {
  const source = bookingResume?.doctorId === doctor.id ? bookingResume : null;
  const eligible = available(doctor,original?.id ?? "").filter(slot => slot !== original?.slot);
  const dates = [...new Set(eligible.map(slotDate))];
  const preferred = source?.slot ?? (patient() ? waitRequest(doctor.id)?.offer : "");
  const chosenSlot = eligible.includes(preferred) ? preferred : "";
  draft = {
    doctorId:doctor.id,
    editing:original?.id ?? "",
    service:original?.service ?? source?.service ?? "Primera consulta",
    mode:original?.mode ?? source?.mode ?? (doctor.modes.includes(filters.mode) ? filters.mode : doctor.modes[0]),
    date:chosenSlot ? slotDate(chosenSlot) : dates[0] ?? "",
    slot:chosenSlot
  };
}

function profileView(doctor, editing = false) {
  const saved = hasFavorite(doctor.id);
  return `<section class="wrap subpage">
    <a class="back-link" href="#${editing ? "mis-citas" : "directorio"}">${editing ? "Volver a Mis citas" : "Volver al directorio"}</a>
    <div class="profile-layout">
      <div class="profile-info">
        <article class="card profile-intro">
          <div class="profile-person">${picture(doctor,"large")}
            <div><p class="specialty">${doctor.specialty}</p><h1>${editing ? "Reprograma tu cita" : doctor.name}</h1><p>${editing ? doctor.name : `${doctor.clinic} · ${doctor.zone}`}</p>
            <span class="pill positive">${icon("shield")} Credencial de ejemplo</span></div>
            <button class="icon-button favorite" type="button" data-act="favorite" data-id="${doctor.id}" aria-pressed="${saved}" aria-label="${saved ? "Quitar de guardados" : "Guardar perfil"} de ${doctor.name}">${icon("heart")}</button>
          </div>
        </article>
        <article class="card profile-content">
          <h2>Sobre la consulta</h2><p>${doctor.bio}</p>
          <p class="profile-location">${icon("pin")} ${doctor.clinic}, ${doctor.zone}, León, Gto.</p>
          <details class="faq"><summary>Cómo se mostrarían las credenciales</summary><p>El perfil publicaría la fuente y la fecha en que se revisaron las credenciales profesionales.</p></details>
        </article>
        <article class="card profile-content">
          <h2>Precio, pago y cobertura</h2>
          <dl class="detail-list"><div><dt>Primera consulta</dt><dd>${money(doctor.fee)}</dd></div><div><dt>Seguimiento</dt><dd>${money(doctor.follow)}</dd></div><div><dt>Cargo de la plataforma</dt><dd>${money(0)}</dd></div></dl>
          <p class="profile-location">${icon("wallet")} ${coverageText(doctor)}</p>
          <p class="form-note">El precio corresponde a pago particular. Confirma el convenio o el reembolso con el consultorio.</p>
          ${editing ? "" : `<div class="actions">${compareControl(doctor.id)}</div>`}
        </article>
        ${profileReviews(doctor)}
      </div>
      <aside class="card booking-card" aria-labelledby="book-title">
        <h2 id="book-title">${editing ? "Selecciona un nuevo horario" : "Agenda tu cita"}</h2>
        <p class="muted">Horarios del centro de México</p>
        <form id="book-form">
          <div class="form-two">
            <label>Servicio<select name="service"${editing ? " disabled" : ""}>${["Primera consulta","Seguimiento"].map(value => opt(value,value,draft.service)).join("")}</select></label>
            <label>Modalidad<select name="mode"${editing ? " disabled" : ""}>${doctor.modes.map(value => opt(value,value,draft.mode)).join("")}</select></label>
          </div>
          <div id="book-options"></div>
          <div class="booking-price"><span>Precio de consulta</span><strong id="book-price">${money(amount(doctor,draft.service))}</strong></div>
          <button class="button primary full" type="submit" id="book-next" disabled>${editing ? "Revisar nuevo horario" : "Revisar cita"}</button>
          <p class="form-note">${icon("lock")} ${patient() ? "Cita de prueba." : "Inicia sesión como paciente para confirmar."}</p>
        </form>
        ${editing ? "" : `<div class="wait-prompt"><span class="tile warm">${icon("bell")}</span><div><strong>¿Buscas un horario antes?</strong><button class="button quiet" type="button" data-act="wait" data-id="${doctor.id}">${waitRequest(doctor.id) ? "Ajustar mi aviso" : "Avísame si se abre un horario"}</button></div></div>`}
      </aside>
    </div>
  </section>`;
}

function paintBooking() {
  const container = $("#book-options");
  if (!container || !draft) return;
  const doctor = byId(draft.doctorId);
  const previous = data.appointments.find(item => item.id === draft.editing);
  const eligible = available(doctor,draft.editing).filter(slot => slot !== previous?.slot);
  const dates = [...new Set(eligible.map(slotDate))];
  if (!dates.includes(draft.date)) draft.date = dates[0] ?? "";
  if (!eligible.includes(draft.slot)) draft.slot = "";
  const times = eligible.filter(slot => slotDate(slot) === draft.date);
  container.innerHTML = dates.length ? `
    <div class="booking-label" id="days-label">Fecha</div>
    <div class="day-options" role="group" aria-labelledby="days-label">${dates.map(date =>
      `<button type="button" data-act="day" data-value="${date}" aria-pressed="${date === draft.date}">${dateLabel(date,shortDate)}</button>`
    ).join("")}</div>
    <div class="booking-label" id="times-label">Hora</div>
    <div class="time-options" role="group" aria-labelledby="times-label">${times.map(slot =>
      `<button type="button" data-act="time" data-value="${slot}" aria-pressed="${slot === draft.slot}">${hour(slot)} h</button>`
    ).join("")}</div>` : '<p class="inline-note">Este profesional aún no tiene horarios libres.</p>';
  $("#book-price").textContent = money(amount(doctor,draft.service));
  $("#book-next").disabled = !draft.slot;
}

function details(record,doctor) {
  const where = record.mode === "En línea" ? "Consulta en línea" : `${doctor.clinic}, ${doctor.zone}`;
  return `<dl class="detail-list">
    <div><dt>Fecha y hora</dt><dd>${dateLabel(slotDate(record.slot))}, ${hour(record.slot)} h</dd></div>
    <div><dt>Servicio</dt><dd>${escapeHtml(record.service)}</dd></div>
    <div><dt>Modalidad o lugar</dt><dd>${escapeHtml(where)}</dd></div>
    <div><dt>Precio de consulta</dt><dd>${money(record.price)}</dd></div>
    <div><dt>Cargo de la plataforma</dt><dd>${money(0)}</dd></div>
  </dl>`;
}

function empty(symbol,title,message,action = "") {
  return `<div class="empty-state">${tile(symbol)}<h3>${title}</h3><p>${message}</p>${action}</div>`;
}

function authView(view,id) {
  const signup = view === "registro";
  const recovery = view === "recuperar";
  const title = recovery ? "Recupera tu acceso" : signup ? "Crea tu cuenta de prueba" : "Inicia sesión";
  const formId = recovery ? "recovery-form" : signup ? "register-form" : "login-form";
  const description = recovery ? "Escribe el correo de tu cuenta de prueba."
    : signup ? "Crea un acceso de paciente con datos ficticios."
    : "Entra a tu espacio como paciente o consultorio.";
  return `<section class="wrap auth-wrap">
    <div class="auth-picture">
      <div><span class="mark" aria-hidden="true"></span><h2>${id === "clinic" ? "Tu agenda en un solo lugar." : "Tu próxima cita, más cerca."}</h2>
        <p>${id === "clinic" ? "Abre horarios y consulta las reservaciones de tu consultorio." : "Revisa tus reservas, perfiles guardados y avisos desde tu cuenta."}</p></div>
    </div>
    <div class="auth-content">
      <h1>${title}</h1><p class="lead">${description}</p>
      <form id="${formId}" class="form-stack">
        ${signup ? '<label>Nombre de prueba<input name="name" required minlength="2" maxlength="55" placeholder="Ej. Sofía Demo" autocomplete="off"></label>' : ""}
        <label>Correo de prueba<input name="email" type="email" required maxlength="95" placeholder="${signup ? "sofia@cerca.test" : id === "clinic" ? CLINIC.email : PATIENT.email}" autocomplete="username"${signup ? " pattern=\"[A-Za-z0-9._+\\-]+@cerca\\.test\"" : ""}></label>
        ${recovery ? "" : `<div class="password-control"><label for="auth-password">Contraseña de prueba</label><span class="password-field"><input name="password" id="auth-password" type="password" required maxlength="60" placeholder="${signup ? DEMO_PASSWORD : "Escribe la contraseña de prueba"}" autocomplete="${signup ? "new-password" : "current-password"}"><button class="icon-button" type="button" data-act="password" aria-label="Mostrar contraseña" aria-pressed="false">${icon("eye")}</button></span></div>`}
        ${signup ? `<p class="form-note">Usa un correo inventado con <b>@cerca.test</b> y la contraseña de prueba <b>${DEMO_PASSWORD}</b>.</p>` : ""}
        ${!signup && !recovery ? '<a class="text-link" href="#recuperar">¿Olvidaste la contraseña?</a>' : ""}
        <p class="form-error" id="auth-message" role="alert" hidden></p>
        <button class="button primary full" type="submit">${recovery ? "Consultar acceso de prueba" : signup ? "Crear cuenta de prueba" : "Entrar"}</button>
      </form>
      ${!signup && !recovery ? `<div class="demo-access"><h2>Acceso rápido a la demo</h2>
        <div class="demo-choices"><button class="button outline" type="button" data-act="demo-login" data-role="patient">${icon("user")} Paciente demo</button>
          <button class="button outline" type="button" data-act="demo-login" data-role="clinic">${icon("clinic")} Consultorio demo</button></div>
        <details class="faq"><summary>Ver correos y contraseña de prueba</summary>
          <p>Paciente: <b>${PATIENT.email}</b><br>Consultorio: <b>${CLINIC.email}</b><br>Contraseña: <b>${DEMO_PASSWORD}</b></p></details></div>` : ""}
      <p class="auth-footer">${signup || recovery ? '<a class="text-link" href="#entrar">Volver a iniciar sesión</a>' : '¿Primera vez? <a class="text-link" href="#registro">Crea tu cuenta</a>'}</p>
    </div>
  </section>`;
}

// Paneles y vistas por tipo de cuenta.
const patientMenu = [
  ["mi-espacio","grid","Resumen"],["mis-citas","calendar","Mis citas"],["guardados","heart","Perfiles guardados"],["lista-de-espera","clock","Avisos de horario"]
];
const clinicMenu = [["agenda","calendar","Agenda"],["disponibilidad","clock","Disponibilidad"]];
const personalMenu = [["avisos","bell","Notificaciones"],["cuenta","user","Mi cuenta"]];
const personName = id => data.patients.find(item => item.id === id)?.name ?? "Paciente de prueba";
const roleName = () => clinic() ? "Consultorio" : "Paciente";
const statusClass = status => ({Confirmada:"positive",Atendida:"neutral",Cancelada:"negative",Bloqueado:"warm",Disponible:"positive"}[status] ?? "neutral");
const statusBadge = status => `<span class="pill ${statusClass(status)}">${escapeHtml(status)}</span>`;

function portal(view,title,description,body,action = "") {
  const links = [...(clinic() ? clinicMenu : patientMenu), ...personalMenu];
  return `<div class="wrap portal-layout">
    <aside class="side-panel">
      <div class="side-caption">${tile(clinic() ? "clinic" : "user")}<span><small>Mi espacio</small><strong>${roleName()}</strong></span></div>
      <nav aria-label="Opciones de la cuenta">${links.map(([path,graphic,label]) =>
        `<a href="#${path}"${path === view ? ' aria-current="page"' : ""}>${icon(graphic)} ${label}</a>`
      ).join("")}</nav>
      <button type="button" class="side-logout" data-act="logout">${icon("logout")} Cerrar sesión</button>
    </aside>
    <section class="portal-content">
      <div class="portal-heading"><div><h1>${escapeHtml(title)}</h1><p>${escapeHtml(description)}</p></div>${action}</div>
      ${body}
    </section>
  </div>`;
}

function metric(label,value,graphic) {
  return `<article class="metric"><div>${tile(graphic)}<span>${label}</span></div><strong>${value}</strong></article>`;
}

function patientAppointments() {
  return data.appointments.filter(item => item.patientId === authId && byId(item.doctorId));
}

function isUpcoming(item) {
  return item.status === "Confirmada" && item.slot > localStamp();
}

function bookingCard(record) {
  const doctor = byId(record.doctorId);
  return `<article class="card visit-card">
    <div class="visit-head">${picture(doctor)}<div><p class="specialty">${doctor.specialty}</p><h3><a href="#perfil/${doctor.id}">${doctor.name}</a></h3><span class="muted">Folio ${escapeHtml(record.id)}</span></div>${statusBadge(record.status)}</div>
    ${details(record,doctor)}
    ${isUpcoming(record) ? `<div class="actions"><a class="button outline" href="#reprogramar/${escapeHtml(record.id)}">Reprogramar</a>
      <button class="button quiet" type="button" data-act="calendar" data-id="${escapeHtml(record.id)}">${icon("calendar")} Añadir al calendario</button>
      <button class="button quiet" type="button" data-act="cancel" data-id="${escapeHtml(record.id)}">Cancelar cita</button></div>` :
      record.status === "Atendida" ? `<div class="actions">${reviewFor(record.id) ? '<span class="pill positive">Opinión publicada</span>' :
        `<button class="button outline" type="button" data-act="opinion" data-id="${escapeHtml(record.id)}">${icon("star")} Dejar opinión</button>`}</div>` : ""}
  </article>`;
}

function patientHome() {
  const next = patientAppointments().filter(isUpcoming).sort((a,b) => a.slot.localeCompare(b.slot));
  const saved = data.favorites.filter(item => item.accountId === authId).length;
  const unread = alertList().filter(item => !item.read).length;
  return portal("mi-espacio",`Hola, ${account().name.split(" ")[0]}`,"Consulta tus citas, avisos y perfiles guardados.",
    `<div class="metrics">${metric("Próximas citas",next.length,"calendar")}${metric("Perfiles guardados",saved,"heart")}${metric("Avisos sin leer",unread,"bell")}</div>
      <div class="portal-section"><div class="section-head"><h2>Tu próxima cita</h2>${next.length ? '<a class="text-link" href="#mis-citas">Ver todas</a>' : ""}</div>
      ${next.length ? bookingCard(next[0]) : empty("calendar","Aún no tienes citas próximas","Busca un especialista y elige uno de los horarios disponibles.",'<a class="button primary" href="#directorio">Buscar especialista</a>')}</div>`);
}

function myBookings() {
  const mine = patientAppointments();
  const history = mine.filter(item => !isUpcoming(item)).sort((a,b) => b.slot.localeCompare(a.slot));
  const next = mine.filter(isUpcoming).sort((a,b) => a.slot.localeCompare(b.slot));
  const visible = appointmentFilter === "upcoming" ? next : appointmentFilter === "history" ? history : [...next,...history];
  const tabs = [["upcoming","Próximas",next.length],["history","Historial",history.length],["all","Todas",mine.length]];
  return portal("mis-citas","Mis citas","Revisa los detalles o cambia el horario de una cita.",
    `<div class="tabs" role="group" aria-label="Filtrar citas">${tabs.map(([value,label,count]) =>
      `<button type="button" data-act="appointments-filter" data-value="${value}" aria-pressed="${value === appointmentFilter}">${label} <span>${count}</span></button>`
    ).join("")}</div>
    <div class="visit-grid">${visible.length ? visible.map(bookingCard).join("") :
      empty("calendar","Aquí aparecerán tus citas","Las reservaciones confirmadas se registran con un folio.",'<a class="button outline" href="#directorio">Explorar directorio</a>')}</div>`,
    '<a class="button primary" href="#directorio">Agendar cita</a>');
}

function savedView() {
  const favorites = doctors.filter(doctor => hasFavorite(doctor.id));
  return portal("guardados","Perfiles guardados","Vuelve a los especialistas que marcaste con el corazón.",
    `<div class="provider-grid">${favorites.length ? favorites.map(doctor => providerCard(doctor)).join("") :
      empty("heart","Aún no tienes perfiles guardados","Puedes guardar especialistas desde el directorio.",'<a class="button outline" href="#directorio">Explorar directorio</a>')}</div>`);
}

function officeFields() {
  const doctor = byId(office.doctorId);
  const storedDays = data.appointments.filter(item => item.doctorId === doctor.id).map(item => slotDate(item.slot));
  const days = [...new Set([day(),office.day,...schedule(doctor).map(slotDate),...storedDays])].sort();
  return `<div class="office-filters">
    <label>Profesional<select id="office-doctor">${doctors.map(doctor => opt(doctor.id,doctor.name,office.doctorId)).join("")}</select></label>
    <label>Fecha de agenda<select id="office-day">${days.map(date => opt(date,dateLabel(date),office.day)).join("")}</select></label>
  </div>`;
}

function officeRecords() {
  return data.appointments.filter(item => item.doctorId === office.doctorId && slotDate(item.slot) === office.day)
    .slice().sort((a,b) => a.slot.localeCompare(b.slot));
}

function agendaView() {
  const doctor = byId(office.doctorId);
  const records = officeRecords();
  const open = available(doctor).filter(slot => slotDate(slot) === office.day).length;
  const rows = records.map(record => `<tr>
    <td><strong>${hour(record.slot)} h</strong><small>${escapeHtml(record.id)}</small></td>
    <td><strong>${escapeHtml(personName(record.patientId))}</strong><small>${escapeHtml(record.service)}</small></td>
    <td>${escapeHtml(record.mode)}</td><td>${statusBadge(record.status)}</td>
    <td>${record.status === "Confirmada" ? `<button type="button" class="button outline compact" data-act="attend" data-id="${escapeHtml(record.id)}">Marcar atendida</button>` : '<span class="muted">Registro guardado</span>'}</td>
  </tr>`).join("");
  const listing = records.length ? `<div class="table-scroll"><table>
      <thead><tr><th scope="col">Hora y folio</th><th scope="col">Paciente</th><th scope="col">Modalidad</th><th scope="col">Estado</th><th scope="col">Acción</th></tr></thead>
      <tbody>${rows}</tbody></table></div>` : empty("calendar","Sin citas para esta fecha","Cuando un paciente reserve, encontrarás aquí el folio y los detalles.");
  return portal("agenda","Agenda del consultorio",`${doctor.clinic} · ${doctor.zone}, León`,
    `${officeFields()}
    <div class="metrics">
      ${metric("Confirmadas",records.filter(item => item.status === "Confirmada").length,"calendar")}
      ${metric("Atendidas",records.filter(item => item.status === "Atendida").length,"check")}
      ${metric("Horarios libres",open,"clock")}
    </div>
    <section class="card office-card"><h2>Citas del ${dateLabel(office.day)}</h2>${listing}</section>`,
    '<a class="button primary" href="#disponibilidad">Gestionar horarios</a>');
}

function availabilityView() {
  const doctor = byId(office.doctorId);
  const slots = schedule(doctor).filter(slot => slotDate(slot) === office.day);
  const rows = slots.map(slot => {
    const record = occupied(doctor.id,slot);
    const isBlocked = blocked(doctor.id,slot);
    const status = record ? record.status : isBlocked ? "Bloqueado" : slot <= localStamp() ? "Pasado" : "Disponible";
    return `<div class="hour-row"><div><strong>${hour(slot)} h</strong>${statusBadge(status)}</div>
      ${!record && slot > localStamp() ? `<button type="button" class="button outline compact" data-act="toggle-slot" data-value="${slot}" aria-label="${isBlocked ? "Abrir horario" : "Bloquear horario"} de las ${hour(slot)}">${isBlocked ? "Abrir horario" : "Bloquear"}</button>` : ""}</div>`;
  }).join("");
  const publishDay = office.day < day() ? day() : office.day > day(45) ? day(45) : office.day;
  return portal("disponibilidad","Disponibilidad","Los cambios se reflejan en el perfil que ven los pacientes.",
    `${officeFields()}<div class="clinic-columns">
      <section class="card office-card"><h2>Horarios publicados</h2><p class="muted">${dateLabel(office.day)}</p>
        <div class="hour-list">${rows || '<p class="inline-note">Aún no hay horarios para este día.</p>'}</div></section>
      <section class="card office-card"><h2>Publicar un horario</h2>
        <form id="publish-form" class="form-stack">
          <label>Fecha del nuevo horario<input type="date" name="date" min="${day()}" max="${day(45)}" value="${publishDay}" required></label>
          <label>Hora<input type="time" name="hour" value="16:00" required></label>
          <p class="form-error" id="publish-error" role="alert" hidden></p>
          <button class="button primary" type="submit">${icon("plus")} Publicar horario</button>
        </form>
      </section>
    </div>`);
}

function alertsView() {
  const alerts = alertList();
  const unread = alerts.some(item => !item.read);
  return portal("avisos","Notificaciones","Aquí aparecen las confirmaciones y los cambios de tus citas.",
    alerts.length ? `<div class="alerts-list">${alerts.map(item => `<article class="card alert-card${item.read ? "" : " unread"}">
      ${tile(item.read ? "check" : "bell")}
      <div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p><small>${dateLabel(item.day,shortDate)}</small>
      ${item.link?.startsWith("perfil/") && byId(item.link.split("/")[1]) ? `<div><a class="text-link" href="#perfil/${byId(item.link.split("/")[1]).id}">Ver horario</a></div>` : ""}</div>
      ${item.read ? '<span class="pill neutral">Leída</span>' : `<button type="button" class="button outline compact" data-act="read-alert" data-id="${escapeHtml(item.id)}">Marcar como leída</button>`}
    </article>`).join("")}</div>` : empty("bell","Estás al día","Tus avisos de cita aparecerán después de confirmar o cambiar una reserva."),
    unread ? '<button type="button" class="button outline" data-act="read-all">Marcar todas como leídas</button>' : "");
}

function accountView() {
  const user = account();
  return portal("cuenta","Mi cuenta","Revisa los datos de tu cuenta de demostración.",
    `<div class="clinic-columns"><section class="card office-card"><h2>Datos de la cuenta</h2>
      <form class="form-stack" id="account-form">
        <label>Nombre de prueba<input name="name" value="${escapeHtml(user.name)}" maxlength="55" minlength="2" required${clinic() ? " readonly" : ""}></label>
        <label>Correo de prueba<input type="email" value="${escapeHtml(user.email)}" readonly></label>
        <label>Tipo de cuenta<input value="${roleName()}" readonly></label>
        <p class="form-error" id="account-error" role="alert" hidden></p>
        ${patient() ? '<button class="button primary" type="submit">Guardar cambios</button>' : ""}
      </form>
    </section><section class="card office-card"><h2>Acceso y datos</h2><p class="muted">El acceso de prueba y las citas de ejemplo se gestionan en este navegador.</p>
      <div class="form-stack"><a class="button outline" href="#recuperar">Recuperar acceso de prueba</a><button type="button" class="button outline" data-act="logout">Cerrar sesión</button></div>
    </section></div>`);
}

function privacyView() {
  return `<section class="wrap subpage simple-page"><h1>Datos de la demo</h1><div class="card profile-content">
    <h2>Perfiles ficticios y almacenamiento local</h2><p>Las personas, tarifas y horarios son de demostración. Usa únicamente nombres y correos inventados con el dominio <b>@cerca.test</b>.</p>
    <p>Las citas, avisos y cuentas de prueba quedan en este navegador. La recuperación de acceso se muestra aquí mismo. La atención médica y el envío de mensajes requerirían servicios conectados.</p>
    <div class="actions"><button type="button" class="button outline" data-act="reset">Reiniciar datos de demostración</button><a class="text-link" href="#marca">Ver identidad de marca</a></div>
  </div></section>`;
}

function brandView() {
  const swatches = [["Verde petróleo","#123C34"],["Verde principal","#146352"],["Menta","#DAEEE4"],["Marfil","#F7F7F0"],["Durazno","#FFD1A8"]];
  return `<section class="wrap subpage simple-page">
    <h1>Identidad de Cerca Salud</h1><div class="card profile-content">
    <div class="brand"><span class="mark" aria-hidden="true"></span><span>Cerca <b>Salud</b></span></div>
    <p>La cruz inclinada representa el encuentro entre paciente y profesional. El punto durazno señala la cita.</p>
    <div class="swatches">${swatches.map(([name,hex]) => `<div><span style="background:${hex}"></span><strong>${name}</strong><small>${hex}</small></div>`).join("")}</div>
    <p>Open Sans para la interfaz y Noto Serif en cursiva para los mensajes de marca.</p></div>
  </section>`;
}

// Acciones de las cuentas, citas y agenda.
let pendingFavorite = "";
const idOf = prefix => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`;

function syncData() {
  const latest = readStorage("localStorage",STORAGE,null);
  if (isData(latest)) data = normalizeData(latest);
}

function addAlert(accountId,title,text,link = "") {
  data.alerts.push({id:idOf("aviso"),accountId,title,text,link,day:day(),read:false});
}

function announceAppointment(action,record) {
  const doctor = byId(record.doctorId);
  addAlert(record.patientId,action,`${doctor.name} · ${slotLabel(record.slot)} · ${record.id}`);
  addAlert(CLINIC.id,action,`${personName(record.patientId)} · ${doctor.name} · ${slotLabel(record.slot)} · ${record.id}`);
}

function formMessage(selector,message) {
  const element = $(selector);
  if (!element) return;
  element.hidden = !message;
  element.textContent = message;
}

function finishLogin(user) {
  authId = user.id;
  writeStorage("sessionStorage",SESSION,authId);
  let next = dashboard();
  if (user.role === "patient") {
    if (pendingBooking) {
      bookingResume = pendingBooking;
      next = `perfil/${pendingBooking.doctorId}`;
    } else if (pendingWait) {
      waitResume = pendingWait;
      next = `perfil/${pendingWait}`;
    } else if (returnPath && !["agenda","disponibilidad"].includes(returnPath)) {
      next = returnPath;
    }
    if (pendingFavorite && !hasFavorite(pendingFavorite)) {
      data.favorites.push({accountId:authId,doctorId:pendingFavorite});
      persist();
    }
  } else if (returnPath === "avisos" || returnPath === "cuenta" || returnPath === "disponibilidad") {
    next = returnPath;
  }
  pendingFavorite = "";
  pendingBooking = null;
  pendingWait = "";
  returnPath = "";
  go(next);
  flash(`Sesión iniciada como ${user.role === "clinic" ? "consultorio" : "paciente"}`);
}

function logout() {
  authId = "";
  writeStorage("sessionStorage",SESSION,authId);
  returnPath = "";
  pendingFavorite = "";
  pendingBooking = null;
  bookingResume = null;
  pendingWait = "";
  waitResume = "";
  go("inicio");
  flash("Sesión cerrada");
}

function requestLogin(path) {
  returnPath = path;
  go("entrar");
}

function openDialog(title,body,primary = "",onAccept = null) {
  pendingAction = onAccept;
  $("#dialog-content").innerHTML = `<section class="modal-body">
    <button class="icon-button close-button" type="button" data-act="close" aria-label="Cerrar">${icon("close")}</button>
    <h2 id="dialog-title" tabindex="-1">${title}</h2>${body}
    ${primary ? `<div class="actions modal-actions"><button type="button" class="button quiet" data-act="close">Volver</button><button type="button" class="button primary" data-act="confirm">${primary}</button></div>` : ""}
  </section>`;
  if (!dialog.open) dialog.showModal();
  $("#dialog-title").focus();
}

function reviewBooking() {
  if (!draft?.slot) return;
  if (!patient()) {
    if (clinic()) return flash("Entra con una cuenta de paciente para reservar.");
    pendingBooking = {...draft};
    return requestLogin(`perfil/${draft.doctorId}`);
  }
  const doctor = byId(draft.doctorId);
  const preview = {...draft,price:amount(doctor,draft.service)};
  openDialog(draft.editing ? "Revisa el cambio de horario" : "Revisa tu cita",
    `<p class="muted">${doctor.name} · Paciente: ${escapeHtml(account().name)}</p>${details(preview,doctor)}<p class="inline-note">Estás por confirmar una cita de demostración.</p>`,
    draft.editing ? "Confirmar cambio" : "Confirmar cita de demo",() => commitBooking(preview));
}

function commitBooking(preview) {
  syncData();
  if (!patient()) return dialog.close();
  const doctor = byId(preview.doctorId);
  const previous = data.appointments.find(item => item.id === preview.editing && item.patientId === authId);
  const eligible = available(doctor,previous?.id ?? "");
  if (!eligible.includes(preview.slot) || (preview.editing && (!previous || !isUpcoming(previous)))) {
    dialog.close();
    draft.slot = "";
    paintBooking();
    return flash("Ese horario ya no está disponible. Elige otro.");
  }
  const conflict = patientAppointments().some(item => isUpcoming(item) && item.slot === preview.slot && item.id !== previous?.id);
  if (conflict) {
    dialog.close();
    draft.slot = "";
    paintBooking();
    return flash("Ya tienes una cita de prueba a esa hora.");
  }
  const folio = previous?.id ?? `CS-${String(101 + data.appointments.length).padStart(4,"0")}`;
  const record = {
    id:folio, doctorId:doctor.id, patientId:authId, slot:preview.slot, service:preview.service,
    mode:preview.mode, price:preview.price, status:"Confirmada"
  };
  const oldSlot = previous?.slot;
  if (previous) Object.assign(previous,record);
  else data.appointments.push(record);
  data.waitlist = data.waitlist.filter(item => !(item.patientId === authId && item.doctorId === doctor.id && item.offer === record.slot));
  announceAppointment(previous ? "Cita reprogramada" : "Cita confirmada",record);
  if (oldSlot && oldSlot !== record.slot) offerNextSlot(doctor.id,oldSlot,record.patientId);
  persist();
  office = {doctorId:doctor.id,day:slotDate(record.slot)};
  appointmentFilter = "upcoming";
  header(route().view);
  paintBooking();
  openDialog(previous ? "Horario actualizado" : "Cita de demo confirmada",
    `<p class="confirmation-folio">${icon("check")} Folio <strong>${folio}</strong></p>
    <p class="muted">${doctor.name} · ${doctor.specialty}</p>${details(record,doctor)}
    <div class="actions"><a class="button primary" href="#mis-citas">Ver mis citas</a><a class="button outline" href="#avisos">Ver notificaciones</a></div>`);
}

function cancelAppointment(id) {
  const chosen = patientAppointments().find(item => item.id === id);
  if (!patient() || !chosen || !isUpcoming(chosen)) return;
  openDialog("¿Cancelar esta cita?",`<p>El horario de ${escapeHtml(slotLabel(chosen.slot))} quedará disponible en el directorio.</p>`,
    "Confirmar cancelación",() => {
      syncData();
      const latest = patientAppointments().find(item => item.id === id);
      if (!latest || !isUpcoming(latest)) {
        dialog.close(); render(); return flash("La cita ya cambió de estado.");
      }
      latest.status = "Cancelada";
      announceAppointment("Cita cancelada",latest);
      offerNextSlot(latest.doctorId,latest.slot,latest.patientId);
      persist();
      appointmentFilter = "history";
      render();
      flash("Cita de prueba cancelada");
    });
}

function markAttended(id) {
  if (!clinic()) return;
  syncData();
  const current = officeRecords().find(item => item.id === id && item.status === "Confirmada");
  if (!current) return flash("La cita ya cambió de estado.");
  current.status = "Atendida";
  announceAppointment("Cita marcada como atendida",current);
  persist();
  render({focus:false});
  $("#office-doctor")?.focus({preventScroll:true});
  flash("Cita marcada como atendida");
}

function toggleFavorite(id) {
  if (!byId(id)) return;
  if (!patient()) {
    if (clinic()) return flash("Usa el acceso de paciente para guardar perfiles.");
    pendingFavorite = id;
    return requestLogin(location.hash.slice(1) || "inicio");
  }
  const wasSaved = hasFavorite(id);
  data.favorites = wasSaved ? data.favorites.filter(item => !(item.accountId === authId && item.doctorId === id))
    : [...data.favorites,{accountId:authId,doctorId:id}];
  persist();
  const {view} = route();
  if (view === "guardados") {
    render({focus:false});
    $(".portal-heading h1")?.focus({preventScroll:true});
  } else {
    document.querySelectorAll('[data-act="favorite"]').forEach(button => {
      if (button.dataset.id !== id) return;
      button.setAttribute("aria-pressed",String(!wasSaved));
      button.setAttribute("aria-label",`${wasSaved ? "Guardar perfil" : "Quitar de guardados"} de ${byId(id).name}`);
    });
  }
  flash(wasSaved ? "Perfil eliminado de guardados" : "Perfil guardado");
}

function toggleSlot(slot) {
  if (!clinic()) return;
  syncData();
  const doctor = byId(office.doctorId);
  if (!schedule(doctor).includes(slot) || slot <= localStamp() || occupied(doctor.id,slot)) {
    render({focus:false});
    return flash("El horario ya cambió de estado.");
  }
  const wasBlocked = blocked(doctor.id,slot);
  if (wasBlocked) data.blocked = data.blocked.filter(item => !(item.doctorId === doctor.id && item.slot === slot));
  else data.blocked.push({doctorId:doctor.id,slot});
  if (wasBlocked) offerNextSlot(doctor.id,slot);
  persist();
  render({focus:false});
  document.querySelectorAll('[data-act="toggle-slot"]').forEach(button => {
    if (button.dataset.value === slot) button.focus({preventScroll:true});
  });
  flash(wasBlocked ? "Horario disponible en el directorio" : "Horario bloqueado");
}

function publishSlot(form) {
  if (!clinic()) return;
  const fields = new FormData(form);
  const date = String(fields.get("date"));
  const time = String(fields.get("hour"));
  const slot = `${date}T${time}`;
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(slot) || slot <= localStamp() || date > day(45)) {
    return formMessage("#publish-error","Elige una hora futura dentro de los próximos 45 días.");
  }
  syncData();
  const doctor = byId(office.doctorId);
  if (schedule(doctor).includes(slot) || occupied(doctor.id,slot)) {
    return formMessage("#publish-error","Ya existe un registro para ese horario.");
  }
  data.published.push({doctorId:doctor.id,slot});
  offerNextSlot(doctor.id,slot);
  office.day = date;
  persist();
  render({focus:false});
  $("#office-day")?.focus({preventScroll:true});
  flash("El horario ya aparece en el directorio");
}

function authSubmit(form) {
  syncData();
  const fields = new FormData(form);
  const email = String(fields.get("email")).trim().toLowerCase();
  const user = allAccounts().find(item => item.email === email);
  if (form.id === "recovery-form") {
    if (!user) return formMessage("#auth-message","No encontramos una cuenta de prueba con ese correo.");
    return openDialog("Acceso de prueba recuperado",
      `<p>Puedes volver a entrar con <b>${escapeHtml(email)}</b> y la contraseña de prueba <b>${DEMO_PASSWORD}</b>.</p>
      <p class="inline-note">La recuperación de esta demo se muestra en pantalla.</p><a class="button primary" href="#entrar">Volver a iniciar sesión</a>`);
  }

  const password = String(fields.get("password"));
  if (form.id === "login-form") {
    return user && password === DEMO_PASSWORD ? finishLogin(user)
      : formMessage("#auth-message","Los datos de acceso de prueba no coinciden.");
  }

  const name = String(fields.get("name")).trim().replace(/\s+/g," ");
  if (name.length < 2 || !/^[a-z0-9._+-]+@cerca\.test$/.test(email) || password !== DEMO_PASSWORD) {
    return formMessage("#auth-message",`Escribe un nombre de prueba, un correo @cerca.test y la contraseña ${DEMO_PASSWORD}.`);
  }
  if (user) return formMessage("#auth-message","Ya existe esa cuenta. Inicia sesión o usa otro correo de prueba.");
  const added = {id:idOf("paciente"),name,email,role:"patient"};
  data.patients.push(added);
  addAlert(added.id,"Bienvenido a Cerca Salud","Ya puedes guardar especialistas y reservar una cita de prueba.");
  persist();
  finishLogin(added);
}

function updateAccount(form) {
  if (!patient()) return;
  const name = String(new FormData(form).get("name")).trim().replace(/\s+/g," ");
  if (name.length < 2) return formMessage("#account-error","Escribe al menos dos caracteres.");
  syncData();
  const user = data.patients.find(item => item.id === authId);
  if (!user) return logout();
  user.name = name;
  persist();
  header("cuenta");
  flash("Datos de prueba actualizados");
}

// Navegación y eventos de la interfaz.
function render({focus = true} = {}) {
  const {view,id} = route();
  const patientOnly = patientRoutes.has(view) || view === "reprogramar";
  const clinicOnly = ["agenda","disponibilidad"].includes(view);
  if ((patientOnly || clinicOnly || sharedRoutes.has(view)) && !account()) {
    returnPath = view === "reprogramar" && id ? `${view}/${id}` : view;
    return go(clinicOnly ? "entrar/clinic" : "entrar");
  }
  if ((patientOnly && !patient()) || (clinicOnly && !clinic())) {
    return go(dashboard());
  }
  if (dialog.open) dialog.close();
  pendingAction = null;
  let body;
  let resume = false;
  if (view === "perfil" || view === "reprogramar") {
    const previous = view === "reprogramar" ? patientAppointments().find(item => item.id === id && isUpcoming(item)) : null;
    const doctor = byId(view === "perfil" ? id : previous?.doctorId);
    if (doctor) {
      beginProfile(doctor,previous);
      body = profileView(doctor,Boolean(previous));
      resume = patient() && bookingResume?.doctorId === doctor.id && Boolean(draft.slot);
      bookingResume = null;
    } else if (view === "reprogramar") {
      return go("mis-citas");
    }
  } else {
    const screens = {
      inicio:newHome, directorio:directory, comparar:compareView, "para-consultorios":clinicInfo,
      entrar:() => authView(view,id), registro:() => authView(view,id), recuperar:() => authView(view,id),
      "mi-espacio":patientHome, "mis-citas":myBookings, guardados:savedView, "lista-de-espera":waitlistView,
      agenda:agendaView, disponibilidad:availabilityView, avisos:alertsView, cuenta:accountView,
      privacidad:privacyView, marca:brandView
    };
    if (Object.hasOwn(screens,view) && (publicRoutes.has(view) || patientOnly || clinicOnly || sharedRoutes.has(view))) {
      body = screens[view]();
    }
  }
  main.innerHTML = body || `<section class="wrap subpage simple-page"><h1>Página no encontrada</h1>
    ${empty("search","El enlace no está disponible","Vuelve al inicio para seguir explorando.",'<a class="button primary" href="#inicio">Ir al inicio</a>')}</section>`;
  header(view);
  drawCompareTray(view);
  if (view === "directorio") renderResults();
  if (view === "perfil" || view === "reprogramar") paintBooking();
  const heading = main.querySelector("h1");
  if (heading) {
    heading.tabIndex = -1;
    document.title = view === "inicio" ? "Cerca Salud · Encuentra especialistas en León" : `${heading.textContent.trim()} | Cerca Salud`;
  }
  if (focus) {
    heading?.focus({preventScroll:true});
    window.scrollTo(0,0);
  }
  if (resume) reviewBooking();
  else if (view === "perfil" && id && waitResume === id) {
    waitResume = "";
    openWaitlist(id);
  }
}

document.addEventListener("submit",event => {
  const form = event.target;
  if (!(form instanceof HTMLFormElement)) return;
  event.preventDefault();
  switch (form.id) {
    case "search-form": {
      const fields = new FormData(form);
      filters = {...searchDefaults(),query:String(fields.get("query")).trim(),zone:String(fields.get("zone"))};
      return go("directorio");
    }
    case "book-form": return reviewBooking();
    case "login-form":
    case "register-form":
    case "recovery-form": return authSubmit(form);
    case "publish-form": return publishSlot(form);
    case "account-form": return updateAccount(form);
    case "waitlist-form": return addWaitlist(form);
    case "opinion-form": return submitReview(form);
  }
});

document.addEventListener("change",event => {
  const field = event.target;
  if (field.hasAttribute("data-filter")) {
    filters[field.name] = field.type === "checkbox" ? field.checked : field.value;
    return renderResults();
  }
  if (field.closest("#book-form") && ["service","mode"].includes(field.name)) {
    draft[field.name] = field.value;
    $("#book-price").textContent = money(amount(byId(draft.doctorId),draft.service));
    return;
  }
  if (field.id === "office-doctor" && byId(field.value)) {
    office.doctorId = field.value;
    render({focus:false});
    $("#office-doctor")?.focus({preventScroll:true});
  } else if (field.id === "office-day" && /^\d{4}-\d{2}-\d{2}$/.test(field.value)) {
    office.day = field.value;
    render({focus:false});
    $("#office-day")?.focus({preventScroll:true});
  }
});

document.addEventListener("click",event => {
  const link = event.target.closest('a[href^="#"]');
  if (link && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
    event.preventDefault();
    const target = link.getAttribute("href").slice(1);
    if (target === "main") { main.focus(); return main.scrollIntoView(); }
    return go(target);
  }
  const button = event.target.closest("button[data-act]");
  if (!button) return;
  const {act,id,value,role} = button.dataset;

  switch (act) {
    case "compare-toggle": return toggleCompare(id);
    case "compare-clear": return updateCompare([]);
    case "compare-example": return compareExample();
    case "wait": return openWaitlist(id);
    case "wait-remove": return removeWait(id);
    case "opinion": return openReview(id);
    case "calendar": return calendarCopy(id);
    case "quick-search":
      filters = searchDefaults();
      if (value === "soon") filters.when = "two";
      else if (value === "online") filters.mode = "En línea";
      else if (value === "budget") filters.budget = "800";
      return go("directorio");
    case "specialty":
      filters = {...searchDefaults(),specialty:specialties[Number(id)].name};
      return go("directorio");
    case "clear":
      filters = searchDefaults();
      return render();
    case "demo-login": {
      syncData();
      const user = role === "clinic" ? CLINIC : data.patients.find(item => item.id === PATIENT.id);
      return finishLogin(user);
    }
    case "logout": return logout();
    case "password": {
      const field = $("#auth-password");
      const shown = field.type === "password";
      field.type = shown ? "text" : "password";
      button.setAttribute("aria-pressed",String(shown));
      button.setAttribute("aria-label",shown ? "Ocultar contraseña" : "Mostrar contraseña");
      return;
    }
    case "favorite": return toggleFavorite(id);
    case "day":
      draft.date = value;
      draft.slot = "";
      paintBooking();
      document.querySelectorAll('[data-act="day"]').forEach(item => { if (item.dataset.value === value) item.focus({preventScroll:true}); });
      return;
    case "time":
      draft.slot = value;
      document.querySelectorAll('[data-act="time"]').forEach(item => item.setAttribute("aria-pressed",String(item === button)));
      $("#book-next").disabled = false;
      return;
    case "appointments-filter":
      appointmentFilter = value;
      render({focus:false});
      document.querySelectorAll('[data-act="appointments-filter"]').forEach(item => { if (item.dataset.value === value) item.focus({preventScroll:true}); });
      return;
    case "cancel": return cancelAppointment(id);
    case "attend": return markAttended(id);
    case "toggle-slot": return toggleSlot(value);
    case "read-alert":
    case "read-all":
      if (!account()) return;
      data.alerts.forEach(item => { if (item.accountId === authId && (act === "read-all" || item.id === id)) item.read = true; });
      persist();
      return render({focus:false});
    case "close":
      pendingAction = null;
      return dialog.close();
    case "confirm": {
      const action = pendingAction;
      pendingAction = null;
      return action?.();
    }
    case "reset":
      return openDialog("¿Reiniciar la demostración?",
        "<p>Se restablecerán las cuentas, citas, horarios y avisos ficticios de este navegador.</p>","Reiniciar demo",() => {
          data = initialData();
          persist();
          filters = searchDefaults();
          compareIds = [];
          writeStorage("sessionStorage","cerca-salud-compare",compareIds);
          office = {doctorId:"laura",day:day(1)};
          appointmentFilter = "upcoming";
          logout();
          flash("Demostración reiniciada");
        });
  }
});

dialog.addEventListener("cancel",() => { pendingAction = null; });
window.addEventListener("hashchange",() => render());
window.addEventListener("storage",event => {
  if (event.key !== STORAGE) return;
  syncData();
  if (dialog.open) return;
  const {view} = route();
  if (["perfil","reprogramar"].includes(view)) {
    header(view);
    paintBooking();
  } else if (view === "directorio") {
    header(view);
    renderResults();
  } else if (view !== "cuenta" && !["entrar","registro","recuperar"].includes(view)) {
    render({focus:false});
  }
});
render({focus:Boolean(location.hash)});
