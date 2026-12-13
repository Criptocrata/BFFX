/* BotFactoryFX · la web (web-v5): lo poco que necesita JavaScript.
   ═══════════════════════════════════════════════════════════════════════════
   Todo lo que hay aquí es adorno o atajo: sin JavaScript la página se lee
   entera, el tema sigue al sistema y los botones de compra llevan a una
   dirección que funciona.

   Los textos que escribe este guion salen del atributo lang del documento:
   inglés por defecto, castellano en /es/. */
(function () {
  "use strict";
  const raiz = document.documentElement;
  raiz.classList.add("js");
  const ES = (raiz.lang || "en").toLowerCase().startsWith("es");
  const T = ES
    ? {
        tema: { system: "Tema del sistema", light: "Tema claro", dark: "Tema oscuro" },
        recomendado: (precio, lista) => `Vienes recomendado: pagas ${precio} USD en vez de ${lista}. El descuento va en la factura, sin pedirlo.`,
        comprar: (precio) => `Comprar licencia · ${precio} USD`,
        proximamente: "Próximamente",
        pausa: "Pausa", sigue: "Reanudar",
      }
    : {
        tema: { system: "System theme", light: "Light theme", dark: "Dark theme" },
        recomendado: (precio, lista) => `You were referred: you pay $${precio} instead of $${lista}. The discount is on the invoice, nothing to ask for.`,
        comprar: (precio) => `Buy a licence · $${precio}`,
        proximamente: "Coming soon",
        pausa: "Pause", sigue: "Play",
      };

  /* ── El tema: claro, oscuro o sistema ────────────────────────────────────
     El <head> ya lo aplicó antes de pintar (sin parpadeo); aquí sólo se
     atienden los botones. Sin elección, claro (03-10-2026): el claro BORRA la
     elección, y «sistema» se guarda como tal, porque es la única opción que
     mira prefers-color-scheme ([data-theme=system] en web.css). */
  const CLAVE = "bfx-web-tema";
  function leerTema() {
    try { return localStorage.getItem(CLAVE) || "light"; } catch { return "light"; }
  }
  function ponerTema(t) {
    if (t === "dark" || t === "system") raiz.setAttribute("data-theme", t);
    else raiz.removeAttribute("data-theme");
    try {
      if (t === "dark" || t === "system") localStorage.setItem(CLAVE, t);
      else localStorage.removeItem(CLAVE);
    } catch { /* sin almacenamiento: vale para esta visita */ }
    for (const b of document.querySelectorAll(".tema button")) {
      b.setAttribute("aria-pressed", String(b.dataset.tema === t));
    }
  }
  for (const grupo of document.querySelectorAll(".tema")) {
    for (const b of grupo.querySelectorAll("button")) {
      const etiqueta = T.tema[b.dataset.tema];
      b.title = etiqueta; b.setAttribute("aria-label", etiqueta);
      b.addEventListener("click", () => ponerTema(b.dataset.tema));
    }
  }
  ponerTema(leerTema());

  /* ── La impresora del tique ──────────────────────────────────────────────
     Imprime las líneas cuando el tique entra en pantalla, y luego grapa el de
     BotFactoryFX. Una vez: no vuelve a imprimir al subir y bajar. */
  const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const factura = document.querySelector(".factura-rejilla");
  if (factura) {
    const tique = factura.querySelector(".tique");
    const imprimir = () => { tique && tique.classList.add("impreso"); factura.classList.add("impresa"); };
    if (quieto || !("IntersectionObserver" in window)) imprimir();
    else {
      const o = new IntersectionObserver((entradas) => {
        if (entradas.some((e) => e.isIntersecting)) { imprimir(); o.disconnect(); }
      }, { threshold: 0.35 });
      o.observe(factura);
    }
  }

  /* ── Los vídeos ──────────────────────────────────────────────────────────
     El de la portada (data-bucle) arranca solo. Los de «How it works»
     (data-al-verse) son cuatro por página: no se descargan hasta que se
     acercan (preload=none), arrancan al entrar en pantalla y se paran al
     salir. Con el movimiento reducido ninguno arranca solo, y todos se pueden
     parar; el que alguien para a mano no vuelve a arrancar solo. */
  for (const v of document.querySelectorAll("video[data-bucle], video[data-al-verse]")) {
    const mando = document.querySelector(`[data-mando="${v.id}"]`);
    const pinta = () => { if (mando) mando.textContent = v.paused ? T.sigue : T.pausa; };
    let aMano = false;
    if (quieto) { v.removeAttribute("autoplay"); v.pause(); }
    else if (v.hasAttribute("data-bucle")) v.play().catch(() => {});
    v.addEventListener("play", pinta); v.addEventListener("pause", pinta); pinta();
    if (mando) mando.addEventListener("click", () => {
      aMano = !v.paused;
      if (v.paused) v.play().catch(() => {}); else v.pause();
    });
    if (v.hasAttribute("data-al-verse") && !quieto && "IntersectionObserver" in window) {
      new IntersectionObserver((entradas) => {
        for (const e of entradas) {
          if (e.isIntersecting && !aMano) v.play().catch(() => {});
          else if (!e.isIntersecting && !v.paused) v.pause();
        }
      }, { threshold: 0.4 }).observe(v);
    }
  }

  /* ── El índice de «How it works» ─────────────────────────────────────────
     Marca el capítulo que se está leyendo, y en un teléfono lo trae a la
     vista dentro de la tira. */
  const indice = document.querySelector(".indice");
  if (indice && "IntersectionObserver" in window) {
    const enlaces = new Map([...indice.querySelectorAll("a")].map((a) => [a.getAttribute("href").slice(1), a]));
    const o = new IntersectionObserver((entradas) => {
      for (const e of entradas) {
        const a = e.isIntersecting && enlaces.get(e.target.id);
        if (!a) continue;
        for (const x of enlaces.values()) x.removeAttribute("aria-current");
        a.setAttribute("aria-current", "location");
        const tira = a.closest("ol");
        if (tira) tira.scrollTo({ left: a.parentElement.offsetLeft - 16, behavior: quieto ? "auto" : "smooth" });
      }
    }, { rootMargin: "-45% 0px -50% 0px" });
    for (const s of document.querySelectorAll(".capitulo")) o.observe(s);
  }

  /* ── La recomendación: ?ref=BFR-… ────────────────────────────────────────
     Se pregunta al cobro si el código vale y a cuánto sale ANTES de enseñar
     un precio: prometer uno que el botón no va a cobrar es peor que no decir
     nada. El código es BFR-, no un número de pedido (03-10-2026): ése abre la
     compra y no se publica. Vale para los dos programas desde el 22-10-2026,
     así que cada botón pregunta por el suyo; la caja grande, sólo por
     BotFactoryFX. */
  const ref = (new URLSearchParams(location.search).get("ref") || "").trim().toUpperCase();
  const botones = [...document.querySelectorAll("a[data-cobro]")];
  const grandes = botones.filter((b) => !b.dataset.producto);
  const deBfq = botones.filter((b) => b.dataset.producto === "quarantine");
  const caja = document.getElementById("recomendado");
  const pedirPrecio = (producto, suyos, conCaja) => {
    if (!suyos.length || !suyos[0].dataset.cobro) return;
    fetch(suyos[0].dataset.cobro + "/recomendacion?" + new URLSearchParams({ producto, ref }))
      .then((r) => r.json())
      .then((v) => {
        if (!v || !v.vale || v.venta === "cerrada") return;
        const precio = String(Number(v.precio));
        if (conCaja && caja) { caja.textContent = T.recomendado(precio, suyos[0].dataset.lista || "999"); caja.hidden = false; }
        for (const b of suyos) if (b.dataset.conPrecio !== undefined) b.textContent = T.comprar(precio);
      })
      .catch(() => {});
  };
  /* La venta cerrada (24-10-2026): la tienda lo dice en /recomendacion. Hasta el 11-11-2026 los botones pasaban a
     «Apúntate», con el descuento de la lista de espera, y llevaban a ella; desde ese día dicen sólo «Próximamente» y no llevan
     a ninguna parte. El dueño: «de momento, estamos a la espera. No quiero tirarme a la piscina sin saber si hay
     agua». Reabrir no pide republicar la web: con la venta abierta vuelven solos a «Comprar licencia». */
  const cerrar = (b) => {
    b.textContent = T.proximamente;
    b.dataset.cerrada = "";
    b.removeAttribute("href");
    b.setAttribute("aria-disabled", "true");
    b.classList.add("boton-cerrado");
  };
  if (botones.length && botones[0].dataset.cobro) {
    fetch(botones[0].dataset.cobro + "/recomendacion?producto=fx")
      .then((r) => r.json())
      .then((v) => { if (v && v.venta === "cerrada") for (const b of botones) cerrar(b); })
      .catch(() => {});
  }
  if (ref && /^BFR-[2-9A-HJ-NP-Z]{8}-[2-9A-HJ-NP-Z]{8}$/.test(ref)) {
    pedirPrecio("fx", grandes, true);
    pedirPrecio("quarantine", deBfq, false);
  }

  /* ── Comprar ─────────────────────────────────────────────────────────────
     A NUESTRA página de compra, con lo que se compra y el código de quien lo
     recomendó, y allí el comprador deja el correo al que irá su enlace y se
     crea la factura (04-10-2026). Hasta ese día el botón creaba la factura y
     mandaba derecho a Plisio: quien cerraba esa pestaña antes de que la red
     confirmara se quedaba sin su descarga, y nadie le escribía. Sin
     JavaScript, el botón sigue siendo un enlace de correo que funciona. */
  for (const boton of botones) {
    boton.addEventListener("click", (e) => {
      if (boton.dataset.cerrada !== undefined) { e.preventDefault(); return; }
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      /* La página de compra de ESTA lengua: la marca de la cabecera lleva a
         su portada, y la de compra cuelga de ella. */
      const marca = document.querySelector("a.marca");
      const casa = new URL((marca && marca.getAttribute("href")) || "./", location.href);
      const compra = new URL("descarga/", casa);
      compra.searchParams.set("comprar", boton.dataset.producto || "fx");
      if (ref) compra.searchParams.set("ref", ref);
      location.href = compra.toString();
    });
  }

  /* La fábrica (13-12-2026): sus tarjetas van dentro de filas plegadas, una por
     mercado. Si el enlace lleva a una (#q-…, la vuelta desde su expediente), se
     abre su fila y se va a ella; sin esto, el navegador se quedaba arriba.
     Va antes de «Contar la visita»: su prueba ejecuta desde ahí hasta el final. */
  function abrirLoDelAncla() {
    try {
      const el = location.hash.length > 1 && document.getElementById(decodeURIComponent(location.hash.slice(1)));
      if (!el) return;
      let cerrado = false;
      for (let d = el.closest("details"); d; d = d.parentElement && d.parentElement.closest("details")) {
        if (!d.open) { d.open = true; cerrado = true; }
      }
      if (cerrado) el.scrollIntoView();
    } catch { /* nada */ }
  }
  abrirLoDelAncla();
  window.addEventListener("hashchange", abrirLoDelAncla);

  /* ── Contar la visita (15-11-2026) ───────────────────────────────────────
     Sin cookies y sin saber quién eres: a nuestro contador (servidor/visitas,
     otro Worker nuestro, como la tienda) sólo van la ruta de esta página, el
     nombre de la web de la que vienes y, si el enlace lo trae, el ?de=… de un
     anuncio (o «recomendado» si trae un ?ref= válido, sin el código). Allí
     sólo se suman totales del día. Quien abra cualquier página con
     #no-me-cuentes o #dont-count-me no se cuenta más en ese navegador; lo
     explica la página Legal. Contar nunca puede romper la página. */
  try {
    const VISITAS = "https://botfactoryfx-visitas.criptonauta-trickle488.workers.dev/v";
    let fuera = !navigator.sendBeacon || navigator.webdriver || location.hostname !== "botfactoryfx.com";
    try {
      if (/^#(no-me-cuentes|dont-count-me)$/.test(location.hash)) localStorage.setItem("bfx-no-contar", "1");
      if (localStorage.getItem("bfx-no-contar")) fuera = true;
    } catch { /* sin almacenamiento local se cuenta igual: no hay nada que recordar */ }
    if (!fuera) {
      const r = document.referrer ? new URL(document.referrer).hostname : "";
      const de = (new URLSearchParams(location.search).get("de") || "").toLowerCase();
      const anuncio = /^[a-z0-9-]{1,24}$/.test(de) ? de
        : /^BFR-[2-9A-HJ-NP-Z]{8}-[2-9A-HJ-NP-Z]{8}$/.test(ref) ? "recomendado" : "";
      navigator.sendBeacon(VISITAS, JSON.stringify({ p: location.pathname, r, de: anuncio }));
    }
  } catch { /* nada */ }
})();
