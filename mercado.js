"use strict";

const coverageOptions = [
  ["particular","Pago particular"],["reembolso","Factura para reembolso"],["convenio","Convenio con consultorio"]
];
const coverageLabel = key => coverageOptions.find(([value]) => value === key)?.[1] ?? "";
const coverageText = doctor => doctor.coverage.map(coverageLabel).join(" · ");

function compareControl(id) {
  const checked = compareIds.includes(id);
  return `<button type="button" class="compare-control" data-act="compare-toggle" data-id="${id}"
    aria-pressed="${checked}" aria-label="${checked ? "Quitar del comparador a" : "Comparar a"} ${byId(id).name}">
      ${icon(checked ? "check" : "compare")}<span>${checked ? "En comparador" : "Comparar"}</span></button>`;
}

function drawCompareTray(view) {
  const tray = $("#compare-tray");
  const enabled = compareIds.length > 0 && ["inicio","directorio","perfil"].includes(view);
  tray.hidden = !enabled;
  if (!enabled) return;
  tray.innerHTML = `<div class="compare-tray-content">
    <div class="tray-count">${icon("compare")} <b>${compareIds.length} de 3</b><span> en comparador</span></div>
    <div class="tray-names">${compareIds.map(id => `<button type="button" data-act="compare-toggle" data-id="${id}" aria-label="Quitar a ${byId(id).name}">${byId(id).name} ${icon("close")}</button>`).join("")}</div>
    <a class="button primary" href="#comparar">Ver comparador</a>
  </div>`;
}

function updateCompare(next) {
  compareIds = [...new Set(next.filter(id => byId(id)))].slice(0,3);
  writeStorage("sessionStorage","cerca-salud-compare",compareIds);
  const {view} = route();
  if (view === "comparar") render({focus:false});
  else {
    document.querySelectorAll(".compare-control").forEach(button => {
      const id = button.dataset.id;
      const selected = compareIds.includes(id);
      button.setAttribute("aria-pressed",String(selected));
      button.setAttribute("aria-label",`${selected ? "Quitar del comparador a" : "Comparar a"} ${byId(id).name}`);
      button.innerHTML = `${icon(selected ? "check" : "compare")}<span>${selected ? "En comparador" : "Comparar"}</span>`;
    });
    drawCompareTray(view);
  }
}

function toggleCompare(id) {
  if (!byId(id)) return;
  if (compareIds.includes(id)) {
    updateCompare(compareIds.filter(value => value !== id));
    return flash("Especialista retirado del comparador");
  }
  if (compareIds.length >= 3) return flash("Puedes comparar hasta tres perfiles a la vez.");
  updateCompare([...compareIds,id]);
  flash("Perfil agregado al comparador");
}

function compareExample() {
  updateCompare(["laura","camila"]);
  go("comparar");
}

function compareView() {
  const doctorsToCompare = compareIds.map(byId);
  const rows = [
    ["Primera consulta",doctor => `<strong class="matrix-price">${money(doctor.fee)}</strong>`],
    ["Seguimiento",doctor => money(doctor.follow)],
    ["Primer horario libre",doctor => {
      const next = available(doctor)[0];
      return next ? slotLabel(next) : "Sin horarios publicados";
    }],
    ["Modalidad",doctor => doctor.modes.join(" · ")],
    ["Zona en León",doctor => doctor.zone],
    ["Pago y cobertura",doctor => doctor.coverage.map(value => `<span class="matrix-coverage">${coverageLabel(value)}</span>`).join("")],
    ["Opiniones de muestra",doctor => `<span class="score">★ ${doctor.rating}</span>`]
  ];
  return `<section class="wrap subpage compare-page">
    <a class="back-link" href="#directorio">Volver al directorio</a>
    <div class="compare-header"><div><p class="kicker">Comparador</p><h1>Elige con toda la información</h1>
      <p class="lead">${doctorsToCompare.length >= 2 ? "Revisa qué cambia entre tus opciones antes de elegir un horario." : "Agrega hasta tres perfiles y compara el costo, la zona y la disponibilidad."}</p></div>
      ${doctorsToCompare.length ? '<button class="button outline" type="button" data-act="compare-clear">Limpiar comparador</button>' : ""}
    </div>
    ${doctorsToCompare.length ? `<div class="card matrix-frame">
      <div class="matrix-scroll"><table class="compare-table">
        <caption class="sr-only">Comparación de especialistas seleccionados</caption>
        <thead><tr><th scope="col">Datos de consulta</th>${doctorsToCompare.map(doctor =>
          `<th scope="col"><div class="matrix-person">${picture(doctor)}<div><small>${doctor.specialty}</small><strong>${doctor.name}</strong></div>
          <button class="icon-button" data-act="compare-toggle" data-id="${doctor.id}" type="button" aria-label="Quitar a ${doctor.name}">${icon("close")}</button></div></th>`
        ).join("")}</tr></thead>
        <tbody>${rows.map(([label,cell]) => `<tr><th scope="row">${label}</th>${doctorsToCompare.map(doctor => `<td>${cell(doctor)}</td>`).join("")}</tr>`).join("")}
          <tr><th scope="row">Disponibilidad</th>${doctorsToCompare.map(doctor => `<td><a class="button primary" href="#perfil/${doctor.id}">Ver horarios</a></td>`).join("")}</tr>
        </tbody>
      </table></div>
      <p class="matrix-note">${icon("wallet")} Precios en MXN para pago particular. Consulta las condiciones de cobertura en cada perfil.</p></div>` :
      empty("compare","Todavía no has elegido perfiles","Agrega especialistas desde el directorio o abre una comparación de ejemplo.",
        '<div class="actions"><button class="button primary" type="button" data-act="compare-example">Ver comparación de ejemplo</button><a class="button outline" href="#directorio">Ir al directorio</a></div>')}
    ${doctorsToCompare.length === 1 ? '<p class="inline-note">Elige otro perfil en el directorio para comparar lado a lado.</p>' : ""}
  </section>`;
}

function newHome() {
  const first = doctors.find(doctor => available(doctor).some(slot => slotDate(slot) === day())) ?? doctors[0];
  const next = available(first)[0];
  return `<div class="market-home">
    <section class="market-hero">
      <div class="wrap market-hero-grid">
        <div class="market-hero-copy">
          <p class="market-location">${icon("pin")} Directorio médico en León, Gto.</p>
          <h1>Tu próxima cita,<br><em>más cerca.</em></h1>
          <p class="lead">Encuentra especialistas, compara el precio de consulta y elige un horario en el mismo lugar.</p>
          ${searchBox()}
          <div class="quick-filters" aria-label="Búsquedas rápidas">
            <button type="button" data-act="quick-search" data-value="soon">${icon("clock")} Hoy o mañana</button>
            <button type="button" data-act="quick-search" data-value="online">${icon("video")} En línea</button>
            <button type="button" data-act="quick-search" data-value="budget">${icon("wallet")} Hasta $800</button>
          </div>
        </div>
        <figure class="market-hero-photo">
          <div class="hero-portrait" role="img" aria-label="Una médica escucha a su paciente en una consulta"></div>
          <figcaption class="feature-ticket">
            ${picture(first)}
            <div><span>${next ? "Próxima disponibilidad" : "Medicina general"}</span><strong>${next ? slotLabel(next) : first.name}</strong><small>Primera consulta · ${money(first.fee)}</small></div>
            <a class="button outline compact" href="#perfil/${first.id}">Ver perfil</a>
          </figcaption>
        </figure>
      </div>
    </section>
    <section class="wrap specialty-section" aria-labelledby="specialty-title">
      <div class="section-head">
        <div><p class="kicker">Directorio de León</p><h2 id="specialty-title">Explora por especialidad</h2></div>
        <a class="text-link" href="#directorio">Ver todos los especialistas</a>
      </div>
      <div class="specialty-grid">
        ${specialties.map((item,index) => `<button type="button" class="specialty-tile" data-act="specialty" data-id="${index}">
          ${tile(item.icon,index % 3 === 1 ? "warm" : "")}<strong>${item.name}</strong></button>`).join("")}
      </div>
    </section>
    <section class="market-featured" aria-labelledby="featured-title">
      <div class="wrap"><div class="section-head">
        <div><p class="kicker">Agenda en línea</p><h2 id="featured-title">Horarios para tu próxima consulta</h2></div>
        <a class="button outline" href="#directorio">Consultar directorio</a>
      </div>
      <div class="provider-grid">${["laura","camila","mateo"].map(id => providerCard(byId(id))).join("")}</div></div>
    </section>
    <section class="wrap compare-promo">
      <div><p class="kicker">Tu decisión</p><h2>Dos perfiles, una sola vista</h2>
      <p class="lead">Compara el primer horario libre, el costo y la modalidad para elegir la consulta que mejor te quede.</p>
      <button class="button primary" type="button" data-act="compare-example">Ver comparación de ejemplo</button></div>
      <div class="promo-mini" aria-label="Ejemplo de datos en el comparador">
        <div><span>Primera consulta</span><strong>${money(byId("camila").fee)}</strong><strong>${money(byId("laura").fee)}</strong></div>
        <div><span>Zona</span><span>Campestre</span><span>La Martinica</span></div>
        <div><span>Modalidad</span><span>Presencial</span><span>Presencial o en línea</span></div>
      </div>
    </section>
    <section class="market-benefits"><div class="wrap market-benefits-grid">
      <article>${tile("wallet")}<div><h3>Precio visible</h3><p>Consulta el costo antes de elegir un horario.</p></div></article>
      <article>${tile("bell","warm")}<div><h3>Aviso si se abre un espacio</h3><p>Elige qué días y horarios te sirven.</p></div></article>
      <article>${tile("check")}<div><h3>Opiniones ligadas a la cita</h3><p>Publica tu experiencia después de la atención.</p></div></article>
    </div></section>
    <section class="clinic-section market-clinics">
      <div class="wrap clinic-promo"><div class="clinic-photo" role="img" aria-label="Equipo de recepción de un consultorio"></div>
        <div><p class="kicker">Para consultorios</p><h2>Gestiona las citas desde recepción</h2>
          <p>Abre horarios, recibe reservaciones y avisa cuando se libera un espacio.</p><a class="button light" href="#para-consultorios">Conocer el panel</a></div></div>
    </section>
  </div>`;
}

const waitPeriods = [
  ["any","Cualquier hora"],["morning","Antes de las 12:00"],["afternoon","Desde las 12:00"]
];
const waitPeriodLabel = key => waitPeriods.find(([value]) => value === key)?.[1] ?? waitPeriods[0][1];

function requestsForUser() {
  return data.waitlist.filter(item => item.patientId === authId && byId(item.doctorId));
}

function waitRequest(doctorId) {
  return requestsForUser().find(item => item.doctorId === doctorId && item.until >= day());
}

function fitsWaitRequest(item,slot) {
  if (slot <= localStamp() || slotDate(slot) > item.until) return false;
  if (item.period === "morning" && hour(slot) >= "12:00") return false;
  if (item.period === "afternoon" && hour(slot) < "12:00") return false;
  const booked = data.appointments.filter(record => record.patientId === item.patientId &&
    record.status === "Confirmada" && record.slot > localStamp());
  if (booked.some(record => record.slot === slot)) return false;
  const sameDoctor = booked.filter(record => record.doctorId === item.doctorId)
    .sort((a,b) => a.slot.localeCompare(b.slot))[0];
  return !sameDoctor || slot < sameDoctor.slot;
}

function offerNextSlot(doctorId,slot,ignoredPatient = "") {
  const doctor = byId(doctorId);
  if (!doctor || !available(doctor).includes(slot)) return;
  for (const request of data.waitlist) {
    if (request.doctorId !== doctorId || request.patientId === ignoredPatient || !fitsWaitRequest(request,slot)) continue;
    if (request.offer && request.offer < slot && available(doctor).includes(request.offer)) continue;
    request.offer = slot;
    if (request.sent.includes(slot)) continue;
    request.sent.push(slot);
    addAlert(request.patientId,"Horario disponible antes",
      `${doctor.name} · ${slotLabel(slot)}. Entra al perfil para reservarlo si sigue disponible.`,`perfil/${doctorId}`);
  }
}

function openWaitlist(doctorId) {
  const doctor = byId(doctorId);
  if (!doctor) return;
  if (!patient()) {
    if (clinic()) return flash("Entra como paciente para usar la lista de espera.");
    pendingWait = doctorId;
    return requestLogin(`perfil/${doctorId}`);
  }
  const current = waitRequest(doctorId);
  openDialog(current ? "Ajusta tu aviso de horario" : "Avísame si se abre un horario",
    `<p class="muted">${doctor.name} · ${doctor.specialty}</p>
    <form id="waitlist-form" class="form-stack" data-id="${doctorId}">
      <label>¿Hasta cuándo te sirve?
        <select name="until">${[[1,"Hasta mañana"],[3,"Próximos 3 días"],[7,"Próximos 7 días"]].map(([span,label]) => opt(String(span),label,String(current?.days ?? 3))).join("")}</select>
      </label>
      <label>¿A qué hora puedes?
        <select name="period">${waitPeriods.map(([key,label]) => opt(key,label,current?.period ?? "any")).join("")}</select>
      </label>
      <p class="inline-note">Verás el aviso en Notificaciones. El horario se reserva cuando tú lo confirmes.</p>
      <button class="button primary full" type="submit">${current ? "Actualizar aviso" : "Crear aviso de horario"}</button>
    </form>`);
}

function addWaitlist(form) {
  if (!patient()) return;
  const doctor = byId(form.dataset.id);
  const fields = new FormData(form);
  const days = Number(fields.get("until"));
  const period = String(fields.get("period"));
  if (!doctor || ![1,3,7].includes(days) || !waitPeriods.some(([value]) => value === period)) return;
  syncData();
  if (!patient()) return;
  const previous = data.waitlist.find(item => item.doctorId === doctor.id && item.patientId === authId);
  const request = {id:previous?.id ?? idOf("espera"),doctorId:doctor.id,patientId:authId,
    until:day(days),days,period,offer:"",sent:previous?.sent ?? []};
  if (previous) Object.assign(previous,request);
  else data.waitlist.push(request);
  const next = available(doctor).find(slot => fitsWaitRequest(request,slot));
  if (next) {
    if (request.sent.includes(next)) request.offer = next;
    else offerNextSlot(doctor.id,next);
  }
  persist();
  openDialog(previous ? "Aviso actualizado" : "Aviso guardado",`<p>Elegiste <strong>${waitPeriodLabel(period).toLowerCase()}</strong> hasta el ${dateLabel(request.until)}.</p>
    <p class="inline-note">${request.offer ? `Encontramos ${slotLabel(request.offer)}. Confirma la cita si te sirve.` : "Te avisaremos si se libera un horario que cumpla tus preferencias."}</p>
    <div class="actions"><a class="button primary" href="#lista-de-espera">Ver mis avisos de horario</a></div>`);
  header(route().view);
}

function waitlistView() {
  const requests = requestsForUser().slice().reverse();
  return portal("lista-de-espera","Avisos de horario","Elige cuándo te sirve una cita y revisa si apareció un horario anterior.",
    requests.length ? `<div class="wait-grid">${requests.map(item => {
      const doctor = byId(item.doctorId);
      const expired = item.until < day();
      const offer = !expired && item.offer && available(doctor).includes(item.offer) && fitsWaitRequest(item,item.offer) ? item.offer : "";
      return `<article class="card wait-card">
        <div class="visit-head">${picture(doctor)}<div><p class="specialty">${doctor.specialty}</p><h3>${doctor.name}</h3></div>
          <span class="pill ${offer ? "positive" : "neutral"}">${expired ? "Vencido" : offer ? "Horario disponible" : "Buscando horario"}</span></div>
        <dl class="detail-list"><div><dt>Busca hasta</dt><dd>${dateLabel(item.until)}</dd></div>
          <div><dt>Preferencia</dt><dd>${waitPeriodLabel(item.period)}</dd></div></dl>
        ${offer ? `<p class="provider-next">${icon("clock")} ${slotLabel(offer)}</p>` : ""}
        <div class="actions"><a class="button ${offer ? "primary" : "outline"}" href="#perfil/${doctor.id}">${offer ? "Ver horario" : "Ver perfil"}</a>
          <button class="button quiet" type="button" data-act="wait-remove" data-id="${escapeHtml(item.id)}">Quitar aviso</button></div>
      </article>`;
    }).join("")}</div>` :
    empty("bell","Aún no tienes avisos de horario","Abre el perfil de un especialista y elige cuándo te serviría una cita.",
      '<a class="button outline" href="#directorio">Explorar directorio</a>'));
}

function removeWait(id) {
  if (!patient()) return;
  syncData();
  if (!patient()) return;
  data.waitlist = data.waitlist.filter(item => !(item.id === id && item.patientId === authId));
  persist();
  render({focus:false});
  flash("Aviso retirado");
}

function reviewFor(appointmentId) {
  return data.reviews.find(item => item.appointmentId === appointmentId && item.patientId === authId);
}

function profileReviews(doctor) {
  const reviews = data.reviews.filter(review => review.doctorId === doctor.id &&
    data.appointments.some(item => item.id === review.appointmentId && item.status === "Atendida" && item.patientId === review.patientId));
  return `<article class="card profile-content profile-reviews">
    <h2>Opiniones de pacientes</h2>
    ${reviews.length ? reviews.slice().reverse().map(review => `<div class="review-entry">
      <div class="review-meta"><strong>Paciente de Cerca Salud</strong><span class="pill positive">${icon("check")} Cita atendida</span><span class="score">★ ${escapeHtml(review.rating)} de 5</span></div>
      ${review.comment ? `<p>${escapeHtml(review.comment)}</p>` : ""}<small>${dateLabel(review.day,shortDate)} · Opinión de demostración</small>
    </div>`).join("") : `<p><span class="score">★ ${doctor.rating}</span> · Valoración de ejemplo</p>`}
    ${doctor.id === "laura" ? '<blockquote>«El precio estaba a la vista y pude cambiar la hora de mi cita».</blockquote><small>Opinión de ejemplo</small>' : ""}
    <p class="form-note">Puedes dejar una opinión desde el historial cuando el consultorio marca tu cita como atendida.</p>
  </article>`;
}

function openReview(id) {
  if (!patient()) return;
  const appointment = patientAppointments().find(item => item.id === id && item.status === "Atendida");
  if (!appointment || reviewFor(id)) return;
  const doctor = byId(appointment.doctorId);
  openDialog("Comparte tu experiencia",`<p class="muted">${doctor.name} · Folio ${escapeHtml(appointment.id)}</p>
    <form id="opinion-form" data-id="${escapeHtml(id)}" class="form-stack">
      <label>Calificación<select name="rating" required>${opt("","Elige una calificación")}${[5,4,3,2,1].map(i => opt(String(i),i === 1 ? "1 estrella" : `${i} estrellas`)).join("")}</select></label>
      <label>Tu opinión <small>Opcional</small><textarea name="comment" rows="3" maxlength="300" placeholder="Ej. Encontré fácil el consultorio."></textarea></label>
      <p class="form-note">Evita incluir diagnósticos o datos personales. Esta opinión es parte de la demostración.</p>
      <button class="button primary full" type="submit">Publicar opinión de prueba</button>
    </form>`);
}

function submitReview(form) {
  if (!patient()) return;
  syncData();
  const previous = patientAppointments().find(item => item.id === form.dataset.id && item.status === "Atendida");
  const fields = new FormData(form);
  const rating = Number(fields.get("rating"));
  if (!previous || reviewFor(previous.id) || ![1,2,3,4,5].includes(rating)) return;
  const comment = String(fields.get("comment") ?? "").trim().slice(0,300);
  data.reviews.push({appointmentId:previous.id, doctorId:previous.doctorId, patientId:authId, rating, comment, day:day()});
  persist();
  render({focus:false});
  flash("La opinión ya aparece en el perfil");
}

function calendarCopy(id) {
  if (!patient()) return;
  const record = patientAppointments().find(item => item.id === id && isUpcoming(item));
  if (!record) return;
  const wallAsUtc = Date.parse(`${record.slot}:00Z`);
  const observed = Object.fromEntries(localDate.formatToParts(new Date(wallAsUtc)).map(item => [item.type, item.value]));
  const observedAsUtc = Date.UTC(Number(observed.year),Number(observed.month)-1,Number(observed.day),Number(observed.hour),Number(observed.minute));
  const start = 2 * wallAsUtc - observedAsUtc;
  const stamp = value => new Date(value).toISOString().slice(0,19).replace(/[-:]/g,"")+"Z";
  const content = ["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Cerca Salud//Citas de muestra//ES",
    "BEGIN:VEVENT",`UID:${record.id}@cerca.test`,`DTSTAMP:${stamp(Date.now())}`,`DTSTART:${stamp(start)}`,
    "SUMMARY:Cita de prueba Cerca Salud",`DESCRIPTION:Folio de demostracion ${record.id}`,
    "END:VEVENT","END:VCALENDAR",""].join("\r\n");
  const url = URL.createObjectURL(new Blob([content],{type:"text/calendar;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${record.id}-Cerca-Salud.ics`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url),1500);
}
