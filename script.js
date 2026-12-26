// Para probar desde cero: abre la página con ?reset al final
if (location.search.includes("reset")) { try { localStorage.clear(); } catch (e) {} }
// Fotos del carrusel: archivo dentro de /img, fecha y frase
const FOTOS = [
  { src: "img/foto1.jpg",  fecha: "12 de Noviembre de 2026", frase: "Bienvenida a nuestro viaje" },
  { src: "img/foto2.jpg",  fecha: "12 de Noviembre de 2026",    frase: "Un recuerdo muy bonito, tus brazos son mi lugar favorito." },
  { src: "img/foto3.jpg",  fecha: "2 de Noviembre de 2024",    frase: "La primera pintura de nuestro aniversario." },
  { src: "img/foto4.jpg",  fecha: "21 de Diciembre de 2024",    frase: "Tu amor sincero hacia mi, me hace muy feliz." },
  { src: "img/foto5.jpg",  fecha: "27 de Noviembre de 2026",    frase: "La hermosa pintura donde se plasma nuestro amor." },
  { src: "img/foto6.jpg",  fecha: "29 de Noviembre de 2026",    frase: "Nuestra salida un domingo :O, fue increíble." },
  { src: "img/foto7.jpg",  fecha: "20 de Noviembre de 2026",    frase: "Un recuerdo de nuestras figuritas." },
  { src: "img/foto8.jpg",  fecha: "5 de Octubre de 2024",    frase: "La foto de nuestras sombras en la boda de tus padres." },
  { src: "img/foto9.jpg",  fecha: "27 de Noviembre de 2026",    frase: "El rompecabezas que empezamos juntos." },
  { src: "img/foto10.jpg", fecha: "23 de Noviembre de 2024",   frase: "El día donde te tomaste fotos para tu promoción, te ves hermosa." },
  { src: "img/foto11.jpg", fecha: "17 de Noviembre de 2026",   frase: "Me encanta cuando estas cerca,y yo abrazandote." },
  { src: "img/foto12.jpg", fecha: "12 de Noviembre de 2026",   frase: "Las jirafitass, el mio no se que es jsjs, pero estas actividades me encantaron hacerlas" },
  { src: "img/foto13.jpg", fecha: "12 de Noviembre de 2026",   frase: "La calabazitas, el tuyo me encanto mucho." },
  { src: "img/foto14.jpg", fecha: "12 de Noviembre de 2026",   frase: "El olaff que hicimoss, estaba muy hermoso." },
  { src: "img/foto15.jpg", fecha: "21 de Octubre de 2026",   frase: "Mi peluche favorito que lo llevo a todos lados." },
  { src: "img/foto16.jpg", fecha: "14 de Octubre de 2026",   frase: "El parque del avion, un lugar tranquilo donde estuvimos." },
  { src: "img/foto17.jpg", fecha: "12 de Octubre de 2026",   frase: "Estar sentado a tu lado me encanta, te puedo ver fijamente." },
  { src: "img/foto18.jpg", fecha: "21 de Diciembre de 2024",   frase: "Lo que escribiste en ese diario, me hizo sentir muy especial." },
  { src: "img/foto19.jpg", fecha: "9 de Noviembre de 2024",   frase: "El dia donde actuaste como caperuzita roja me encanto verte." },
  { src: "img/foto20.jpg", fecha: "21 de Diciembre de 2024",   frase: "Agarrar caminado de la mano contigo, me hace muy feliz." },
  { src: "img/foto21.jpg", fecha: "27 de Noviembre de 2026",   frase: "Mi amor por ti es igual que mi amor por la comida jsjs." },
  { src: "img/foto22.jpg", fecha: "20 de Noviembre de 2026",   frase: "Nuestras figuritas junto al osito, todos como familia." },
  { src: "img/foto23.jpg", fecha: "12 de Noviembre de 2026",   frase: "Estas fotos que editaste de nuestras manos son de mis favoritas." },
    { src: "img/foto24.jpg", fecha: "12 de Noviembre de 2026",   frase: "Somos nosotros abrazandonos :D" },
  { src: "img/foto25.jpg", fecha: "12 de Noviembre de 2026",   frase: "El snopy hermoso que quedo, me encanto." },
  { src: "img/foto26.jpg", fecha: "23 de Noviembre de 2024",   frase: "El chat donde me dedicas mi cancion favorita (Die with a smile)." },
  { src: "img/foto27.jpg", fecha: "12 de Noviembre de 2026",   frase: "Fin hasta ahora del recorrido, mi amor por ti es muy grande :)" }
];

// Canciones de fondo (archivos MP3 dentro de /musica)
const CANCIONES = [
  { src: "musica/Milky - Just The Way You Are.mp3", titulo: "Pible" },
  { src: "musica/Amor.mp3", titulo: "Amor" },
  { src: "musica/Contigo.mp3", titulo: "Contigo" }
];

/* ============ CARRUSEL DE FOTOS ============ */
const pista = document.getElementById("pistaFotos");
const puntos = document.getElementById("puntosFotos");

FOTOS.forEach((f, i) => {
  const s = document.createElement("figure");
  s.className = "slide";
  const img = document.createElement("img");
  img.src = f.src; img.alt = f.frase; img.loading = i < 2 ? "eager" : "lazy";
  img.onerror = () => { // si aún no existe la foto, muestra un espacio rosado
    const v = document.createElement("div");
    v.className = "vacia"; v.textContent = "♡ Foto " + (i + 1);
    img.replaceWith(v);
  };
  const fecha = document.createElement("p"); fecha.className = "fecha"; fecha.textContent = f.fecha;
  const frase = document.createElement("p"); frase.className = "frase"; frase.textContent = "“" + f.frase + "”";
  s.append(img, fecha, frase);
  pista.append(s);

  const p = document.createElement("button");
  p.setAttribute("aria-label", "Foto " + (i + 1));
  p.onclick = () => irA(i);
  puntos.append(p);
});

let actual = 0;
function irA(i) {
  actual = (i + FOTOS.length) % FOTOS.length;
  pista.scrollTo({ left: actual * pista.clientWidth, behavior: "smooth" });
}
function marcar() {
  actual = Math.round(pista.scrollLeft / pista.clientWidth);
  [...puntos.children].forEach((p, i) => p.classList.toggle("activo", i === actual));
}
pista.addEventListener("scroll", marcar, { passive: true });
document.querySelector("#carruselFotos .izq").onclick = () => irA(actual - 1);
document.querySelector("#carruselFotos .der").onclick = () => irA(actual + 1);
marcar();

/* ============ MÚSICA DE FONDO ============ */
const audio = new Audio();
const panel = document.getElementById("musica");
const btnPlay = document.getElementById("btnPlay");
const vol = document.getElementById("volumen");
const titulo = document.getElementById("tituloCancion");
let n = 0, volumenBase = 0.5;

function cargar(i) {
  n = i % CANCIONES.length;
  audio.src = CANCIONES[n].src;
  titulo.textContent = CANCIONES[n].titulo;
}
audio.addEventListener("ended", () => { cargar(n + 1); audio.play().catch(() => {}); });
audio.volume = volumenBase;
cargar(0);

btnPlay.onclick = () => audio.paused ? audio.play().catch(() => {}) : audio.pause();
vol.oninput = () => { volumenBase = +vol.value; audio.volume = volumenBase; };

// Para etapas siguientes: bajar la música mientras suena un audio tuyo
window.bajarMusica = () => { audio.volume = volumenBase * 0.15; };
window.subirMusica = () => { audio.volume = volumenBase; };

/* ============ PANTALLA DE ENTRADA ============ */
document.getElementById("btnEntrar").onclick = () => {
  audio.play().catch(() => {});
  pararCollage();
  panel.hidden = false;
  document.getElementById("entrada").classList.add("fuera");
  document.body.classList.remove("bloqueado");
};

/* ============ BÚSQUEDA DEL TESORO 1 ============ */
/* Edita aquí: acertijo, clave (la frase de la notita) y texto que aparece al acertar */
const ZONAS = [
  { pista: "La primera silla donde te encontre sentada esperandome :D", clave: "AMOR", texto: "Esa vez que ti vi sentada con un polo rojo y cargando la bolsa de regalo es un momento que no sale de mi mente." },
  { pista: "Lugar donde te entregue algo muy especial.", clave: "MI VIDA", texto: "Entregarte en ese momento el anillo fue algo que siempre llevare en mi corazon, fue ese momento donde queria estar contigo aunque no tenia muy claro mis inseguridades." },
  { pista: "Momento donde pasamos una de las mejores salidas.", clave: "CARIÑO", texto: "Recuerdo como me mirabas cuando te contaba la historia de mi vida en diferentes casas, esos pequeños gestos que haces me encantan te amo demasiado." },
  { pista: "Cerca de donde pasamos la mayor parte del tiempo", clave: "PIENSO", texto: "Cada arbol en el que hemos estado lleva recuerdos muy bonitos, y siempre que lo veo me imagino tu y yo sentados conversando o abrazandonos." },
  { pista: "Esta en la pagina :)", clave: "C5jRvhbx", texto: "Me diverti y gusto el proceso de hacerte la pagina aprendi nuevas cosas haciendola, con ello tambien ver cada sentimiento que tengo contigo." }
];
const MENSAJE_1 = "A veces pienso en lo bonito que es tenerte en mi vida y en todas las pequeñas cosas que hacen que mi amor por ti sea tan grande, te quiero por quien eres, por tu forma de pensar, por tus ocurrencias, por tus sonrisas, por tus sueños y también por esas pequeñas acciones que quizá tú no notas, pero que para mí te hacen especial. Me gusta compartir contigo los momentos importantes, pero también aquellos que parecen no tener nada fuera de lo común como caminar juntos, conversar sobre cualquier cosa, reírnos de alguna broma, escucharte contarme algo de tu día o simplemente estar a tu lado sin necesidad de decir demasiado. Porque contigo he aprendido que el amor no siempre necesita grandes cosas. A veces está en una mirada, en un abrazo inesperado, en una palabra de cariño o en la tranquilidad de saber que estamos compartiendo un momento juntos. Quiero que sepas que admiro a la persona que eres y a la persona en la que te estás convirtiendo. Me encanta verte perseguir tus sueños, descubrir nuevas cosas y esforzarte por aquello que consideras importante. No quiero quererte solamente por los momentos bonitos. También quiero aprender a acompañarte cuando tengas días difíciles, escucharte cuando necesites hablar y respetar esos momentos en los que simplemente necesites estar contigo misma. No sé cuántos recuerdos nos esperan, cuántas cosas nuevas aprenderemos ni cuántos caminos nos tocará recorrer, pero sí sé que tendremos muchos mas con el tiempo que paso, ya que contigo construyo esta historia, quiero seguir descubriéndote, seguir enamorándome de tus pequeños detalles y encontrar nuevas razones para sonreír a tu lado. Gracias por permitirme compartir una parte de tu vida. Te quiero profundamente, mi amor. Y espero que nunca dudes de lo especial que eres para mí.";
const MENSAJE_BLOQUEADO = "Hay algo que he comprendido con el tiempo y es que querernos mucho no significa que siempre sepamos cómo hacerlo de la mejor manera. A veces aparecen inseguridades, pensamientos, temores o situaciones que nos hacen sentir que no estamos recibiendo lo que esperamos. Yo también he tenido esos momentos. A veces me preocupo demasiado, interpreto ciertos detalles de una manera que quizá no corresponde y termino sintiendo miedo de no estar siendo querido con la misma intensidad con la que yo quiero. Pero también recuerdo que tú me has compartido tus propios temores, especialmente ese miedo de darlo todo y sentir que la otra persona no hace lo mismo. Y no quisiera que ninguno de los dos tuviera que vivir nuestra relación con ese miedo. Sé que hubo momentos en los que mis decisiones pudieron hacerte sentir que no podías contar conmigo de la misma manera. Especialmente cuando me alejé y dejamos de hablarnos. No quiero minimizar lo que pudiste sentir ni esperar que olvides esas experiencias solamente porque ahora estamos juntos otra vez. Quiero demostrarte, con mis acciones y no solamente con palabras, que puedo aprender de mis errores. Quiero escucharte sin interrumpirte, comprenderte antes de responder, hablar de lo que me incomoda sin asumir cosas y no alejarme cuando tengamos alguna dificultad. También quiero trabajar en mis propias inseguridades. No quiero que cada pequeño desacuerdo me haga dudar de cuánto me quieres, ni que tengas que demostrarme constantemente tus sentimientos para que yo pueda estar tranquilo. Y de ti no espero todo perfecto, quiero que seas mas abierta conmigo, no ocultes tus miedos no sientas que te estoy forzando a demostrar cariño o sentir que siempre debes saber cómo actuar conmigo. Quiero que puedas expresarte libremente, que me cuentes lo que te duele y que también tengas la confianza de decirme cuando algo no te hace sentir bien. Me gustaría que aprendamos a cuidarnos de una manera más bonita, que si algo nos incomoda podamos conversarlo, que si alguno necesita tiempo podamos comunicarlo y que, cuando cometamos errores, podamos reconocerlos y buscar soluciones juntos. Quiero que seamos un equipo. Que ambos podamos sentir que tenemos a alguien que nos escucha, nos respeta, nos acompaña y también nos impulsa a crecer. Sé que cambiar algunas maneras de pensar y actuar requiere tiempo, pero quiero comenzar por mí. No te prometo que nunca volveremos a equivocarnos, te prometo que quiero seguir aprendiendo a construir una relación más sana, segura y bonita contigo. Te quiero, y quiero que este amor también sea un lugar donde ambos podamos sentirnos tranquilos y libres de ser nosotros mismos.";

// Ignora mayúsculas, tildes, signos y espacios de más
const limpiar = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9ñ ]/g, "").replace(/\s+/g, " ").trim();

const guardar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
const leer = (k, def) => { try { return JSON.parse(localStorage.getItem(k)) ?? def; } catch (e) { return def; } };

const hechas = leer("zonasHechas", []);
let zonaSel = null;
const $ = id => document.getElementById(id);
const zonasEl = $("zonas");

$("mapa").onerror = function () { this.removeAttribute("src"); this.alt = "♡ Aquí irá el mapa (img/mapa.jpg)"; };

ZONAS.forEach((z, i) => {
  const b = document.createElement("button");
  b.textContent = "Zona " + (i + 1);
  b.onclick = () => abrirZona(i);
  zonasEl.append(b);
});

function abrirZona(i) {
  zonaSel = i;
  [...zonasEl.children].forEach((b, j) => b.classList.toggle("activa", j === i));
  $("panelZona").hidden = false;
  $("zonaTitulo").textContent = "Zona " + (i + 1);
  $("zonaPista").textContent = "“" + ZONAS[i].pista + "”";
  $("zonaError").textContent = "";
  $("zonaInput").value = "";
  const lista = hechas.includes(i);
  $("zonaForm").hidden = lista;
  $("zonaTexto").hidden = !lista;
  $("zonaTexto").textContent = lista ? ZONAS[i].texto : "";
}

function comprobar() {
  if (zonaSel === null) return;
  if (limpiar($("zonaInput").value) === limpiar(ZONAS[zonaSel].clave)) {
    if (!hechas.includes(zonaSel)) hechas.push(zonaSel);
    guardar("zonasHechas", hechas);
    abrirZona(zonaSel);
    actualizar();
  } else {
    $("zonaError").textContent = "Esa no es la frase. Revisa la notita.";
  }
}
$("zonaBtn").onclick = comprobar;
$("zonaInput").addEventListener("keydown", e => { if (e.key === "Enter") comprobar(); });

function actualizar() {
  [...zonasEl.children].forEach((b, i) => b.classList.toggle("hecha", hechas.includes(i)));
  $("progreso").textContent = hechas.length + " de " + ZONAS.length + " zonas completadas";
  $("final1").hidden = hechas.length < ZONAS.length;
}

$("btnFinal1").onclick = () => {
  $("btnFinal1").hidden = true;
  $("mensaje1").hidden = false;
};
$("mensaje1Texto").textContent = MENSAJE_1;
$("mensajeBloqueado").textContent = MENSAJE_BLOQUEADO;

// El botón se habilita desde la Etapa 3 llamando a habilitarDesbloqueo()
window.habilitarDesbloqueo = () => {
  $("btnDesbloquear").disabled = false;
  $("avisoDesbloqueo").hidden = true;
};
$("btnDesbloquear").onclick = () => {
  document.querySelector(".difuminado").classList.add("libre");
  $("btnDesbloquear").hidden = true;
  guardar("mensajeLibre", true);
};
if (leer("mensajeLibre", false)) document.querySelector(".difuminado").classList.add("libre");
if (leer("tesoro2Completo", false)) window.habilitarDesbloqueo();

actualizar();
if (hechas.length === ZONAS.length) { $("btnFinal1").hidden = true; $("mensaje1").hidden = false; }

/* ============ BÚSQUEDA DEL TESORO 2 (regalos) ============ */
/* Edita aquí: código numérico de cada regalo y el texto que aparece al acertar (puede quedar vacío "") */
const REGALOS = [
  { codigo: "2112", texto: "Ami no me llamaba tanto la atencion la navidad pero contigo siento que es un momento demasiado especial el cual quiero vivir y sentir, por ello la tarjeta de papanoel." },
  { codigo: "0142", texto: "Como me encanto este peluche, lo vi y dije lo tienes que tenerr, sabes existe momentos donde me imagino un lugar donde ambos vivamos, y me emociona saber todas las cosas que colocariamos en ella :D." },
  { codigo: "1112", texto: "Este anillo es demasiado especial, cada momento me imagino mas una conexion mas fuerte entre nosotros y me gustaria que tu tambien tengas ese compromiso que yo quiero tener contigo a tu lado, sabes como todo cambio en la relacion asi que este pronto se hara realidad." },
  { codigo: "0911", texto: "Sabes recordar cada momento viendo todas las fotos que tenia  de nosotros me hizo soltar una lagrima, definitivamente se que tu eres esa persona con la que quiero compartir mi vida." },
  { codigo: "6014", texto: "Este regalo es de parte de mi madre, ella te tiene bastante aprecio y deves en cuando me pregunta por ti a veces me da consejos de como comportarme en la relacion, es como un apoyo en lo que estamos formando." },
  { codigo: "1812", texto: "Este regalito es muy especial para mi dartelo ya que es algo que me encanta verlo, cuidalo mucho amor te amo demasiado y quisiera que siempre cuando sientas que algo va mal siempre cuenta conmigo que estoy para ti." }
];
const MENSAJE_FIN_2 = "¡Completaste todos los regalos! Ya puedes volver arriba para ver el mensaje final :O";

const regalosHechos = leer("regalosHechos", []);
let regaloSel = null;
const regalosEl = $("regalos");

REGALOS.forEach((r, i) => {
  const b = document.createElement("button");
  b.textContent = "Regalo " + (i + 1);
  b.onclick = () => abrirRegalo(i);
  regalosEl.append(b);
});

function abrirRegalo(i) {
  regaloSel = i;
  [...regalosEl.children].forEach((b, j) => b.classList.toggle("activa", j === i));
  $("panelRegalo").hidden = false;
  $("regaloTitulo").textContent = "Regalo " + (i + 1);
  $("regaloError").textContent = "";
  $("regaloInput").value = "";
  const lista = regalosHechos.includes(i);
  $("regaloForm").hidden = lista;
  $("regaloTexto").hidden = !lista || !REGALOS[i].texto;
  $("regaloTexto").textContent = REGALOS[i].texto;
}

function comprobarRegalo() {
  if (regaloSel === null) return;
  const dado = $("regaloInput").value.replace(/\s/g, "");
  if (dado === REGALOS[regaloSel].codigo) {
    if (!regalosHechos.includes(regaloSel)) regalosHechos.push(regaloSel);
    guardar("regalosHechos", regalosHechos);
    abrirRegalo(regaloSel);
    actualizar2();
  } else {
    $("regaloError").textContent = "Ese código no es. Revisa el regalo e inténtalo otra vez.";
  }
}
$("regaloBtn").onclick = comprobarRegalo;
$("regaloInput").addEventListener("keydown", e => { if (e.key === "Enter") comprobarRegalo(); });

function actualizar2() {
  [...regalosEl.children].forEach((b, i) => b.classList.toggle("hecha", regalosHechos.includes(i)));
  $("progreso2").textContent = regalosHechos.length + " de " + REGALOS.length + " regalos completados";
  const todo = regalosHechos.length === REGALOS.length;
  $("final2").hidden = !todo;
  $("final2").textContent = MENSAJE_FIN_2;
  if (todo) { guardar("tesoro2Completo", true); window.habilitarDesbloqueo(); }
}
actualizar2();

/* ============ AUDIOS (carrusel) ============ */
/* Edita aquí: título, tipo y archivo (dentro de /audios) */
const AUDIOS = [
  { titulo: "Amor mio", tipo: "Cada letra de esta cancion me representa, me encantas.", src: "audios/Amormio.mp3" },
  { titulo: "Estoy orgulloso de ti", tipo: "Un mensaje mío",      src: "audios/audio2.m4a" },
  { titulo: "Coming up roses", tipo: "Tell me your fers", src: "audios/Cominguproses.mp3" },
  { titulo: "Feliz Navidadd ", tipo: "Un mensaje especial para ti",      src: "audios/audio4.m4a" },
  { titulo: "Last Christmas", tipo: "Como me gusta esta cancion y recordar como la escuchaba a tu lado", src: "audios/lastchristmas.mp3" }
];

const pistaA = $("pistaAudios"), puntosA = $("puntosAudios");
const reproductores = [];
AUDIOS.forEach((a, i) => {
  const s = document.createElement("figure");
  s.className = "slide audio";
  const t = document.createElement("h3"); t.textContent = a.titulo;
  const tp = document.createElement("p"); tp.className = "tipo"; tp.textContent = a.tipo;
  const au = document.createElement("audio");
  au.controls = true; au.preload = "none"; au.src = a.src;
  // solo uno a la vez, y la música de fondo baja mientras suena
  au.addEventListener("play", () => {
    reproductores.forEach(o => { if (o !== au) o.pause(); });
    window.bajarMusica();
  });
  const subir = () => { if (!reproductores.some(o => !o.paused)) window.subirMusica(); };
  au.addEventListener("pause", subir);
  au.addEventListener("ended", subir);
  reproductores.push(au);
  s.append(t, tp, au);
  pistaA.append(s);
  const p = document.createElement("button");
  p.setAttribute("aria-label", "Audio " + (i + 1));
  p.onclick = () => irAudio(i);
  puntosA.append(p);
});
let audioActual = 0;
function irAudio(i) {
  audioActual = (i + AUDIOS.length) % AUDIOS.length;
  pistaA.scrollTo({ left: audioActual * pistaA.clientWidth, behavior: "smooth" });
}
function marcarAudio() {
  audioActual = Math.round(pistaA.scrollLeft / pistaA.clientWidth);
  [...puntosA.children].forEach((p, i) => p.classList.toggle("activo", i === audioActual));
}
pistaA.addEventListener("scroll", marcarAudio, { passive: true });
$("audIzq").onclick = () => irAudio(audioActual - 1);
$("audDer").onclick = () => irAudio(audioActual + 1);
marcarAudio();

/* ============ TARJETAS MOTIVACIONALES ============ */
/* Edita aquí: agrega, quita o cambia frases */
const MENSAJES = [
  "Eres más fuerte de lo que crees.",
  "Cada día das lo mejor de ti, eso admiro de ti.",
  "Los días difíciles pasan.",
  "Confía en lo que hagas porque siempre lo haces de la mejor forma.",
  "Mereces todo lo bonito que se viene en el futuro.",
  "No tienes que hacerlo todo perfecto, con tu esfuerzo y intento sale bien.",
  "Tu esfuerzo de cada dia es un avance hacia el futuro.",
  "Siempre estoy orgulloso de ti.",
  "Te admiro por todo el trabajo que haces con tus estudios."
];
const mazo = $("mazo");
function crearTarjeta(texto, nueva) {
  const c = document.createElement("button");
  c.className = "tarjeta" + (nueva ? " nueva" : "");
  c.textContent = texto;
  c.style.setProperty("--giro", (Math.random() * 8 - 4).toFixed(1) + "deg");
  c.onclick = () => {
    c.classList.add("cae");
    // al caer, vuelve a entrar por debajo del mazo: el ciclo nunca termina
    setTimeout(() => { c.remove(); mazo.prepend(crearTarjeta(texto, true)); ordenar(); }, 900);
  };
  return c;
}
function ordenar() { [...mazo.children].forEach((c, i) => c.style.zIndex = i + 1); }
MENSAJES.forEach(m => mazo.append(crearTarjeta(m, false)));
ordenar();

/* ============ COLLAGE ANIMADO DE LA PANTALLA DE ENTRADA ============ */
const sinMovimiento = matchMedia("(prefers-reduced-motion: reduce)").matches;
const collage = $("collage");
let intervaloCollage = null, siguienteFoto = 0;
const TOTAL_TILES = 15; // en celular se ven 12, en computadora 15

for (let i = 0; i < TOTAL_TILES; i++) {
  const t = document.createElement("div");
  t.className = "tile";
  const img = document.createElement("img");
  img.alt = "";
  img.src = FOTOS[siguienteFoto++ % FOTOS.length].src;
  img.onerror = () => img.remove(); // si no hay foto aún, queda el color pastel
  img.style.animationDelay = "-" + (Math.random() * 14).toFixed(1) + "s";
  t.append(img);
  collage.append(t);
}
if (!sinMovimiento) {
  // cada 2.5 s una casilla al azar cambia de foto con un desvanecido
  intervaloCollage = setInterval(() => {
    const imgs = collage.querySelectorAll(".tile img");
    if (!imgs.length) return;
    const img = imgs[Math.floor(Math.random() * imgs.length)];
    img.classList.add("oculta");
    setTimeout(() => {
      img.src = FOTOS[siguienteFoto++ % FOTOS.length].src;
      img.classList.remove("oculta");
    }, 900);
  }, 2500);
}
function pararCollage() { clearInterval(intervaloCollage); }
