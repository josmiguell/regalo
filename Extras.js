(() => {

const FECHA_INICIO = "2024-09-05T18:30:00"; // desde cuándo están juntos: AAAA-MM-DDTHH:MM:SS
const PUNTOS_MAPA = [ // posición de cada zona sobre el mapa, en % (x = desde la izquierda, y = desde arriba)
  { x: 68, y: 45 }, { x: 30, y: 25 }, { x: 30, y: 50 }, { x: 45, y: 78 }
];
const TITULO_CARTA = "Para Yamira";
const FIRMA_CARTA = "Con todo mi amor ♡";

const g = id => document.getElementById(id);
const sinMov = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Corazones y flores al acertar ---------- */
function explosion(el, cantidad) {
  if (sinMov) return;
  const r = el.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  for (let i = 0; i < cantidad; i++) {
    const s = document.createElement("span");
    s.className = "chispa";
    s.textContent = ["♡", "❀", "♥", "✿"][i % 4];
    s.style.left = x + "px"; s.style.top = y + "px";
    s.style.fontSize = (14 + Math.random() * 18) + "px";
    s.style.setProperty("--dx", ((Math.random() - 0.5) * 320) + "px");
    s.style.setProperty("--dy", (-60 - Math.random() * 220) + "px");
    s.style.animationDelay = (Math.random() * 0.25) + "s";
    document.body.append(s);
    setTimeout(() => s.remove(), 1700);
  }
}

// Se activa solo cuando aumenta el número de zonas o regalos completados
let prevZ = hechas.length, prevR = regalosHechos.length;
const actualizarOrig = actualizar;
actualizar = function () {
  actualizarOrig();
  refrescarPuntos();
  if (hechas.length > prevZ) explosion(g("panelZona"), hechas.length === ZONAS.length ? 34 : 14);
  prevZ = hechas.length;
};
const actualizar2Orig = actualizar2;
actualizar2 = function () {
  actualizar2Orig();
  if (regalosHechos.length > prevR) explosion(g("panelRegalo"), regalosHechos.length === REGALOS.length ? 34 : 14);
  prevR = regalosHechos.length;
};

/* ---------- Pétalos de fondo y aparición suave de secciones ---------- */
if (!sinMov) {
  const cont = document.createElement("div");
  cont.className = "petalos"; cont.setAttribute("aria-hidden", "true");
  for (let i = 0; i < 14; i++) {
    const p = document.createElement("span");
    p.textContent = ["❀", "♡", "✿"][i % 3];
    p.style.left = (Math.random() * 100) + "vw";
    p.style.fontSize = (12 + Math.random() * 14) + "px";
    p.style.animationDuration = (14 + Math.random() * 12) + "s";
    p.style.animationDelay = "-" + (Math.random() * 20) + "s";
    cont.append(p);
  }
  document.body.append(cont);
  const obs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("visible"); obs.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll("main section").forEach(s => { s.classList.add("reveal"); obs.observe(s); });
}

/* ---------- Contador de tiempo juntos ---------- */
const pIntro = document.querySelector("#intro p");
const inicio = new Date(FECHA_INICIO);
function diferencia(d, n) {
  let a = n.getFullYear() - d.getFullYear(), m = n.getMonth() - d.getMonth(), dd = n.getDate() - d.getDate();
  let h = n.getHours() - d.getHours(), mi = n.getMinutes() - d.getMinutes(), s = n.getSeconds() - d.getSeconds();
  if (s < 0) { s += 60; mi--; }
  if (mi < 0) { mi += 60; h--; }
  if (h < 0) { h += 24; dd--; }
  if (dd < 0) { dd += new Date(n.getFullYear(), n.getMonth(), 0).getDate(); m--; }
  if (m < 0) { m += 12; a--; }
  return [a, m, dd, h, mi, s];
}
if (!isNaN(inicio)) {
  const cont = document.createElement("div");
  cont.className = "contador";
  cont.innerHTML = '<p class="contador-titulo">Llevamos juntos</p><div class="contador-grid"></div>';
  const rejilla = cont.querySelector(".contador-grid");
  const cifras = ["Años", "Meses", "Días", "Horas", "Min", "Seg"].map(n => {
    const c = document.createElement("div");
    c.className = "contador-caja";
    c.innerHTML = "<b>0</b><span>" + n + "</span>";
    rejilla.append(c);
    return c.firstChild;
  });
  pIntro.after(cont);
  const tic = () => {
    const ahora = new Date();
    (ahora < inicio ? [0, 0, 0, 0, 0, 0] : diferencia(inicio, ahora)).forEach((v, i) => cifras[i].textContent = v);
  };
  tic(); setInterval(tic, 1000);
}

/* ---------- Texto de introducción que se escribe solo ---------- */
const textoIntro = pIntro.textContent.replace(/\s+/g, " ").trim();
g("btnEntrar").addEventListener("click", () => {
  if (sinMov) return;
  pIntro.style.minHeight = pIntro.offsetHeight + "px"; // evita que la página "salte"
  setTimeout(() => {
    let i = 0;
    pIntro.textContent = "";
    pIntro.classList.add("escribiendo");
    const fin = () => {
      clearInterval(id);
      pIntro.textContent = textoIntro;
      pIntro.classList.remove("escribiendo");
      pIntro.style.minHeight = "";
    };
    const id = setInterval(() => {
      pIntro.textContent = textoIntro.slice(0, ++i);
      if (i >= textoIntro.length) fin();
    }, 22);
    pIntro.addEventListener("click", fin, { once: true }); // un toque y se completa
  }, 900);
});

/* ---------- Mapa con puntos que se iluminan ---------- */
const mapa = g("mapa");
const envoltura = document.createElement("div");
envoltura.className = "mapa-wrap";
mapa.parentNode.insertBefore(envoltura, mapa);
envoltura.append(mapa);
const puntos = PUNTOS_MAPA.slice(0, ZONAS.length).map((p, i) => {
  const b = document.createElement("button");
  b.className = "punto";
  b.style.left = p.x + "%"; b.style.top = p.y + "%";
  b.setAttribute("aria-label", "Zona " + (i + 1));
  b.onclick = () => { abrirZona(i); g("panelZona").scrollIntoView({ behavior: "smooth", block: "center" }); };
  envoltura.append(b);
  return b;
});
function refrescarPuntos() {
  puntos.forEach((b, i) => {
    const lista = hechas.includes(i);
    b.classList.toggle("hecho", lista);
    b.classList.toggle("activo", i === zonaSel);
    b.textContent = lista ? "✓" : i + 1;
  });
}
const abrirZonaOrig = abrirZona;
abrirZona = function (i) { abrirZonaOrig(i); refrescarPuntos(); };
refrescarPuntos();

/* ---------- Carta animada al desbloquear el mensaje ---------- */
const carta = document.createElement("div");
carta.id = "carta"; carta.hidden = true;
carta.setAttribute("role", "dialog"); carta.setAttribute("aria-modal", "true");
carta.innerHTML =
  '<div class="carta-escena">' +
    '<div class="sobre" id="sobre" role="button" tabindex="0" aria-label="Abrir el sobre">' +
      '<div class="sobre-papel"></div><div class="sobre-frente"></div>' +
      '<div class="sobre-solapa"></div><div class="sello">♡</div>' +
    '</div>' +
    '<p class="carta-aviso">Toca el sobre para abrirlo</p>' +
    '<article class="hoja" id="hoja" hidden>' +
      '<h3 class="script"></h3><div class="hoja-texto" id="hojaTexto"></div><p class="firma script"></p>' +
    '</article>' +
    '<button class="carta-cerrar" id="cartaCerrar">Cerrar</button>' +
  '</div>';
document.body.append(carta);
carta.querySelector("h3").textContent = TITULO_CARTA;
carta.querySelector(".firma").textContent = FIRMA_CARTA;

function abrirCarta() {
  g("hojaTexto").textContent = g("mensajeBloqueado").textContent;
  carta.classList.remove("abierto", "leyendo");
  g("hoja").hidden = true;
  carta.hidden = false;
  document.body.classList.add("bloqueado");
  g("sobre").focus();
}
function abrirSobre() {
  if (carta.classList.contains("abierto")) return;
  carta.classList.add("abierto");
  setTimeout(() => {
    carta.classList.add("leyendo");
    g("hoja").hidden = false;
    explosion(g("hoja"), 30);
  }, 1800);
}
function cerrarCarta() { carta.hidden = true; document.body.classList.remove("bloqueado"); }
g("sobre").onclick = abrirSobre;
g("sobre").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); abrirSobre(); } });
g("cartaCerrar").onclick = cerrarCarta;
document.addEventListener("keydown", e => { if (e.key === "Escape" && !carta.hidden) cerrarCarta(); });

function botonCarta() {
  if (g("btnCarta")) return;
  const b = document.createElement("button");
  b.id = "btnCarta"; b.className = "btn-carta"; b.textContent = "✉ Leer la carta";
  b.onclick = abrirCarta;
  g("mensaje1").append(b);
}
// Ya desbloqueado: se ocultan el botón, el aviso y el texto; solo queda el primer mensaje y la carta
function mostrarSoloCarta() {
  document.querySelector(".difuminado").hidden = true;
  g("btnDesbloquear").hidden = true;
  g("avisoDesbloqueo").hidden = true;
  botonCarta();
}
g("btnDesbloquear").addEventListener("click", () => setTimeout(() => { mostrarSoloCarta(); abrirCarta(); }, 500));
if (document.querySelector(".difuminado").classList.contains("libre")) mostrarSoloCarta();
})();