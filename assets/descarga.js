/* La página de después de pagar (web-v5): estado del pedido, la descarga por
   sistema, la licencia y la recomendación. Sirve a las dos lenguas: los
   textos salen de data-lengua del <main>.

   La recomendación (03-10-2026): el enlace lleva el código BFR- que da la
   tienda, NO el número de pedido —ése abre la compra y un banner lo
   publicaría—, y quien recomienda deja aquí, una vez, su dirección de TRON y
   un correo. Con eso se le paga cada venta sin que tenga que escribirnos.
   Desde el 05-10-2026 también la de Bitcoin: cobra en la moneda con que paga
   quien compra con su código, USDT o BTC.

   Lo que habla con el cobro es lo mismo que en web-v3/descarga.html, que es
   donde está explicado: /estado se pregunta con frenado (una pestaña olvidada
   toda la noche no son diez mil peticiones), /licencia firma con la huella, y
   /descarga entrega el fichero de ESTE producto y de ESTE sistema. */
(function () {
  "use strict";
  /* La versión del texto de la casilla del desistimiento que se acepta al comprar (24-10-2026). */
  const ACEPTA = "desistimiento-2026-10";
  /* Y la del consentimiento de la lista de espera: servidor/src/lista-de-espera.ts, ACEPTA_LISTA. La del 25-10-2026
     añadía el 10 % de descuento; desde el 15-12-2026, sin descuento («lista-2026-12»). */
  const ACEPTA_LISTA = "lista-2026-12";
  /* De dónde se cargó este guion: el QR del pago (qr-pago.js) está a su lado. */
  const AQUI = document.currentScript && document.currentScript.src ? document.currentScript.src : location.href;
  const main = document.querySelector("main[data-api]");
  if (!main) return;
  const API = main.dataset.api;
  const SITIO = main.dataset.sitio;
  const ES = main.dataset.lengua === "es";
  const LOCALE = ES ? "es-ES" : "en-GB";
  /** Una cifra de USDT como se dice: «100», «150,5» o «150.5». */
  const usdt = (x) => Number(x).toLocaleString(LOCALE, { maximumFractionDigits: 2, useGrouping: false });
  /** Con su moneda. La de BTC, con sus ocho decimales y punto: como la enseñan el monedero y el explorador. */
  const cifra = (x, moneda) => (moneda === "BTC" ? `${Number(x).toFixed(8)} BTC` : `${usdt(x)} USDT`);
  /** Lo que se le debe, en las monedas en que tiene algo: «100 USDT y 0.00161290 BTC»; o nada. */
  const loPendiente = (r) => [
    ...(Number(r.pendiente) > 0 ? [cifra(r.pendiente, "USDT")] : []),
    ...(Number(r.pendienteBtc) > 0 ? [cifra(r.pendienteBtc, "BTC")] : []),
  ].join(ES ? " y " : " and ");
  /** ¿Están ya las dos direcciones? Las guardadas antes del 05-10-2026 sólo traen la de TRON. */
  const completo = (r) => Boolean(r.cobro && r.cobro.btc);
  const fecha = (ms) => new Date(ms).toLocaleDateString(LOCALE, { day: "numeric", month: "short", year: "numeric" });
  const fechaHora = (ms) => new Date(ms).toLocaleString(LOCALE, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
  const T = ES
    ? {
        sistemas: { windows: "Windows", "macos-arm64": "un Mac con chip de Apple", "macos-x64": "un Mac con Intel", linux: "Linux" },
        sugerido: (s) => `Parece que estás en ${s}: es el botón resaltado.`,
        sugeridoMac: "Parece que estás en un Mac. Los de finales de 2020 en adelante llevan chip de Apple (M1–M4); los anteriores, Intel.",
        /* Sólo Linux por ahora (06-11-2026): a quien llega desde otro sistema se le dice, en vez de resaltarle nada. */
        otroSistema: (s) => `Parece que estás en ${s}: escríbeme con tu número de pedido y te mando esa versión.`,
        ventas: (r) => {
          const quien = r.ventas === 1 ? "Ya ha comprado una persona con tu código." : `Ya han comprado ${r.ventas} personas con tu código.`;
          const lo = loPendiente(r);
          const falta = lo ? (completo(r) ? ` Van de camino ${lo}.` : ` Te esperan ${lo}: dinos a dónde mandarlos.`) : "";
          return quien + falta;
        },
        pendienteSinDireccion: (r) => `Te esperan ${loPendiente(r)}. Déjanos tus direcciones y te los mandamos.`,
        pago: (p) => `${cifra(p.importe, p.moneda)} pagados el ${fecha(p.en)} · `,
        verTx: "ver la transacción",
        guardar: "Guardar", guardando: "Guardando…",
        errores: {
          direccion: "Eso no es una dirección de TRON. Comprueba que empiece por T y que no falte ni sobre ninguna letra. Una de Ethereum o de Bitcoin no vale en esta casilla: tiene que ser de TRON (TRC-20).",
          "direccion-btc": "Eso no es una dirección de Bitcoin. Empieza por bc1, por 1 o por 3: comprueba que no falte ni sobre ninguna letra. Una de la red de pruebas (tb1…) o de otra moneda no vale.",
          correo: "Ese correo no parece un correo.",
          acepto: "Marca la casilla de la descarga y el desistimiento: sin ella no podemos empezar la compra.",
          aceptoLista: "Marca la casilla: sin ella no podemos guardar tu correo.",
          tope: "Ya lo has cambiado tres veces desde aquí. Para cambiarlo otra vez, escríbenos.",
          otro: "No se ha podido guardar. Inténtalo otra vez en un minuto.",
        },
        pegaHuella: "Pega primero la huella que te enseña el programa.",
        firmando: "Firmando…", dameLicencia: "Dame mi licencia",
        sinCambios: "Ya tienes la licencia en tres máquinas. Escríbenos y lo vemos.",
        noEmitida: "No ha podido emitirse. Escríbenos con tu número de pedido.",
        sinConexion: "No se ha podido conectar. Inténtalo otra vez en un minuto.",
        creando: "Creando tu factura…",
        apuntando: "Apuntando…",
        listaFallo: "No se ha podido apuntar. Inténtalo otra vez en un minuto.",
        precio: (x) => `${usdt(x)} USD`,
        vienesRecomendado: "Vienes recomendado: el descuento ya va en el precio.",
        confirmando: (moneda, n) => {
          const tarda = moneda === "BTC" ? "con Bitcoin suele llevar de 10 a 60 minutos, y con una comisión baja, horas; el pago no se pierde, y te escribiremos en cuanto se confirme"
            : moneda === "USDT_TRX" || moneda === "TRX" ? "con TRON es cosa de un minuto" : "suele tardar unos minutos";
          const lleva = typeof n === "number" && n > 0 ? ` Lleva ${n} ${n === 1 ? "confirmación" : "confirmaciones"}.` : "";
          return `La red lo está confirmando: ${tarda}.${lleva}`;
        },
        teEscribiremos: (c) => `En cuanto se confirme el pago te escribimos a ${c} con el enlace de esta página.`,
        sinCobro: "El cobro no contesta ahora mismo. Inténtalo en un minuto, o escríbenos a support@botfactoryfx.com y te mandamos la factura a mano.",
        /* El cobro directo (11-11-2026): servidor/src/cobro-directo.ts. */
        sinCobroUsdt: "El cobro con esa moneda no contesta ahora mismo. El USDT por TRON sí funciona: elígelo arriba y pulsa otra vez.",
        directoHasta: (ms) => `Esta cantidad queda reservada para tu pedido hasta el ${fechaHora(ms)}.`,
        /* Y en Bitcoin (11-11-2026): servidor/src/cobro-btc.ts. */
        btcHasta: (ms) => `Este precio vale hasta el ${fechaHora(ms)}.`,
        sinCobroDirecto: (l) => l.includes("USDT_TRX") && l.includes("BTC")
          ? "El cobro con esa moneda no contesta ahora mismo. El USDT por TRON y el Bitcoin sí funcionan: elige uno arriba y pulsa otra vez."
          : l.includes("BTC") ? "El cobro con esa moneda no contesta ahora mismo. El Bitcoin sí funciona: elígelo arriba y pulsa otra vez."
            : "El cobro con esa moneda no contesta ahora mismo. El USDT por TRON sí funciona: elígelo arriba y pulsa otra vez.",
        reclamo: {
          comprobando: "Comprobando…",
          exacto: "Es la cantidad exacta: tu pedido se dará por pagado en un minuto, aquí mismo.",
          exactoBtc: "Lo vemos: tu pedido se dará por pagado aquí mismo en cuanto la red lo confirme.",
          "de-menos-abierto": "Esa transacción manda menos de lo pedido. Si envías lo que falta a la misma dirección dentro de la hora, se da por pagado; si no, lo miramos a mano.",
          tx: "Eso no es un identificador de transacción: son 64 letras y cifras (a veces empieza por 0x).",
          "tx-usada": "Esa transacción ya se usó para un pedido.",
          "no-llega": "Todavía no la vemos confirmada, o no paga a nuestra dirección. Si acabas de enviarla, espera un par de minutos y prueba otra vez.",
          anterior: "Esa transacción es anterior a tu pedido: no puede ser su pago.",
          "de-otro-pedido": "Esa cantidad exacta es la de otro pedido. Comprueba que sea tu transacción.",
          "sin-respuesta": "No hemos podido consultar la red ahora mismo. Prueba en un minuto.",
          frenado: "Demasiados intentos seguidos: prueba dentro de un minuto.",
          "venta-cerrada": "La venta está cerrada y los pagos ya no se comprueban aquí. Escríbenos a support@botfactoryfx.com con tu número de pedido y la transacción, y lo miramos a mano.",
          otro: "No se ha podido comprobar. Escríbenos a support@botfactoryfx.com con tu número de pedido y la transacción.",
        },
        mejoraUsada: "Este pedido ya se usó para pasarse a BotFactoryFX.",
        numeroMal: "Eso no parece un número de pedido: empieza por BFX o BFQ y lleva dos grupos de ocho letras y cifras.",
        noEsNuestro: "Ese número no es de ningún pedido nuestro. Revisa que esté entero, o escríbenos.",
        copiado: "Copiado",
        mejoraNoVale: "Este pedido no da el descuento. Escríbenos con tu número de pedido y lo miramos.",
        ref: "es/",
      }
    : {
        sistemas: { windows: "Windows", "macos-arm64": "a Mac with Apple silicon", "macos-x64": "an Intel Mac", linux: "Linux" },
        sugerido: (s) => `Looks like you’re on ${s}: it’s the highlighted button.`,
        sugeridoMac: "Looks like you’re on a Mac. Macs from late 2020 on have Apple silicon (M1–M4); older ones, Intel.",
        otroSistema: (s) => `Looks like you’re on ${s}: write to me with your order number and I’ll send you that version.`,
        ventas: (r) => {
          const quien = r.ventas === 1 ? "One person has bought with your code." : `${r.ventas} people have bought with your code.`;
          const lo = loPendiente(r);
          const falta = lo ? (completo(r) ? ` ${lo} are on their way to you.` : ` ${lo} are waiting for you: tell us where to send them.`) : "";
          return quien + falta;
        },
        pendienteSinDireccion: (r) => `${loPendiente(r)} are waiting for you. Leave your addresses and we’ll send them.`,
        pago: (p) => `${cifra(p.importe, p.moneda)} paid on ${fecha(p.en)} · `,
        verTx: "see the transaction",
        guardar: "Save", guardando: "Saving…",
        errores: {
          direccion: "That isn’t a TRON address. Check that it starts with T and that no letter is missing or extra. An Ethereum or Bitcoin address won’t work in this box: it has to be TRON (TRC-20).",
          "direccion-btc": "That isn’t a Bitcoin address. It starts with bc1, 1 or 3: check that no letter is missing or extra. A testnet address (tb1…) or one for another coin won’t work.",
          correo: "That email doesn’t look right.",
          acepto: "Tick the box about the download and withdrawal: we can’t start the purchase without it.",
          aceptoLista: "Tick the box: we can’t keep your email without it.",
          tope: "You’ve already changed it three times from here. To change it again, write to us.",
          otro: "It couldn’t be saved. Try again in a minute.",
        },
        pegaHuella: "Paste the fingerprint the program shows you first.",
        firmando: "Signing…", dameLicencia: "Get my licence",
        sinCambios: "Your licence is already on three machines. Write to us and we’ll sort it out.",
        noEmitida: "It couldn’t be issued. Write to us with your order number.",
        sinConexion: "Couldn’t connect. Try again in a minute.",
        creando: "Creating your invoice…",
        apuntando: "Signing you up…",
        listaFallo: "It couldn’t be done. Try again in a minute.",
        precio: (x) => `$${usdt(x)}`,
        vienesRecomendado: "You were referred: the discount is already in the price.",
        confirmando: (moneda, n) => {
          const tarda = moneda === "BTC" ? "with Bitcoin it usually takes 10 to 60 minutes, and with a low fee, hours; the payment isn’t lost, and we’ll email you as soon as it confirms"
            : moneda === "USDT_TRX" || moneda === "TRX" ? "on TRON it takes about a minute" : "it usually takes a few minutes";
          const lleva = typeof n === "number" && n > 0 ? ` ${n} ${n === 1 ? "confirmation" : "confirmations"} so far.` : "";
          return `The network is confirming it: ${tarda}.${lleva}`;
        },
        teEscribiremos: (c) => `As soon as the payment confirms we email ${c} the link to this page.`,
        sinCobro: "Checkout isn’t answering right now. Try again in a minute, or write to support@botfactoryfx.com and we’ll send you the invoice by hand.",
        /* Direct payment (11-11-2026): servidor/src/cobro-directo.ts. */
        sinCobroUsdt: "Checkout isn’t answering for that coin right now. USDT on TRON works: choose it above and press again.",
        directoHasta: (ms) => `This amount is reserved for your order until ${fechaHora(ms)}.`,
        /* And in Bitcoin (11-11-2026): servidor/src/cobro-btc.ts. */
        btcHasta: (ms) => `This price holds until ${fechaHora(ms)}.`,
        sinCobroDirecto: (l) => l.includes("USDT_TRX") && l.includes("BTC")
          ? "Checkout isn’t answering for that coin right now. USDT on TRON and Bitcoin work: choose one above and press again."
          : l.includes("BTC") ? "Checkout isn’t answering for that coin right now. Bitcoin works: choose it above and press again."
            : "Checkout isn’t answering for that coin right now. USDT on TRON works: choose it above and press again.",
        reclamo: {
          comprobando: "Checking…",
          exacto: "That’s the exact amount: your order will show as paid within a minute, right here.",
          exactoBtc: "We see it: your order will show as paid right here as soon as the network confirms it.",
          "de-menos-abierto": "That transaction sends less than the amount asked. If you send the rest to the same address within the hour, it counts as paid; if not, we’ll look at it by hand.",
          tx: "That isn’t a transaction ID: it’s 64 letters and digits (sometimes starting with 0x).",
          "tx-usada": "That transaction has already been used for an order.",
          "no-llega": "We don’t see it confirmed yet, or it doesn’t pay our address. If you’ve just sent it, wait a couple of minutes and try again.",
          anterior: "That transaction is older than your order: it can’t be its payment.",
          "de-otro-pedido": "That exact amount belongs to another order. Check that it’s your transaction.",
          "sin-respuesta": "We couldn’t reach the network just now. Try again in a minute.",
          frenado: "Too many tries in a row: try again in a minute.",
          "venta-cerrada": "Sales are closed and payments are no longer checked here. Write to support@botfactoryfx.com with your order number and the transaction, and we’ll look at it by hand.",
          otro: "It couldn’t be checked. Write to support@botfactoryfx.com with your order number and the transaction.",
        },
        mejoraUsada: "This order has already been used to move up to BotFactoryFX.",
        mejoraNoVale: "This order doesn’t carry the discount. Write to us with your order number and we’ll look into it.",
        ref: "",
        numeroMal: "That doesn’t look like an order number: it starts with BFX or BFQ and has two groups of eight letters and digits.",
        noEsNuestro: "That number isn’t one of our orders. Check that it’s complete, or write to us.",
        copiado: "Copied",
      };

  /* El sistema del visitante, para resaltar su botón. Con userAgentData se
     sabe hasta la arquitectura; sin ella (Safari, Firefox) un Mac no dice si
     es Apple o Intel, y entonces se resaltan los dos y se explica. */
  async function sistemaProbable() {
    const ua = navigator.userAgent || "";
    const d = navigator.userAgentData;
    if (d && d.getHighEntropyValues) {
      try {
        const v = await d.getHighEntropyValues(["platform", "architecture"]);
        if (/mac/i.test(v.platform)) return v.architecture === "arm" ? "macos-arm64" : v.architecture === "x86" ? "macos-x64" : "mac";
        if (/win/i.test(v.platform)) return "windows";
        if (/linux|chrome os/i.test(v.platform)) return "linux";
      } catch { /* sigue por el agente */ }
    }
    if (/Windows/.test(ua)) return "windows";
    if (/Macintosh|Mac OS X/.test(ua)) return "mac";
    if (/Linux/.test(ua) && !/Android/.test(ua)) return "linux";
    return null;
  }

  const params = new URLSearchParams(location.search);
  /* «l=es» lo pone la tienda en la vuelta de Plisio y en el correo al
     comprador (04-10-2026): la página de la raíz ya hizo con él lo suyo —pasar
     a la castellana—, y arrastrado haría que «EN» volviera aquí. */
  if (params.has("l")) {
    params.delete("l");
    try { history.replaceState(null, "", location.pathname + (params.toString() ? `?${params}` : "") + location.hash); } catch { /* nada */ }
  }
  const pedido = (params.get("p") || "").trim().toUpperCase();
  /* La factura de Plisio, cuando se llega aquí ANTES de pagar (04-10-2026): la
     web manda primero a esta página, con su número y su dirección para
     guardarla, y desde aquí se paga. Sólo si es de Plisio: un «pagar» de otro
     sitio no se convierte en botón, que un enlace así se puede fabricar. */
  const pagar = (() => {
    try {
      const u = new URL(params.get("pagar") || "");
      return u.protocol === "https:" && (u.hostname === "plisio.net" || u.hostname.endsWith(".plisio.net")) ? u.toString() : null;
    } catch { return null; }
  })();
  /* La dirección para guardar: ésta, sin la factura. */
  const enlaceCompra = (() => { const u = new URL(location.href); u.searchParams.delete("pagar"); u.hash = ""; return u.toString(); })();
  const otro = document.getElementById("otro-idioma");
  if (otro) {
    otro.href = otro.getAttribute("href") + location.search;
    // Cambiar de lengua aquí es elegirla: sin esto la inglesa devolvería a la
    // española por la marca que dejó la compra.
    otro.addEventListener("click", () => { try { sessionStorage.setItem("bfx-web-idioma", ES ? "en" : "es"); } catch { /* nada */ } });
  }
  const ver = (id) => {
    for (const s of ["comprar", "lista", "lista-hecha", "sin-pedido", "por-pagar", "directo", "directo-btc", "cargando", "confirmando", "esperando", "listo", "revisar", "cerrado"]) {
      const el = document.getElementById(s);
      if (el) el.hidden = s !== id;
    }
  };

  /* Quien llega sin número, o con uno que no es nuestro, lo escribe aquí
     (04-10-2026): el correo de Plisio trae el número, no esta página. Se
     acepta pegado de cualquier manera —en minúsculas, con espacios o la
     dirección entera—: se busca el número dentro. */
  const buscar = document.getElementById("buscar-pedido");
  const numeroError = document.getElementById("numero-error");
  const casilla = document.getElementById("numero");
  if (buscar) {
    buscar.addEventListener("submit", (e) => {
      e.preventDefault();
      const m = (casilla.value || "").toUpperCase().replace(/\s+/g, "").match(/BF[XQ]-[2-9A-HJ-NP-Z]{8}-[2-9A-HJ-NP-Z]{8}/);
      if (!m) { numeroError.textContent = T.numeroMal; numeroError.hidden = false; return; }
      const u = new URL(location.href); u.search = ""; u.hash = ""; u.searchParams.set("p", m[0]);
      location.href = u.toString();
    });
  }
  const sinPedido = (motivo) => {
    if (motivo && numeroError) { numeroError.textContent = motivo; numeroError.hidden = false; }
    if (casilla && pedido) casilla.value = pedido;
    ver("sin-pedido");
  };
  /* ── Comprar (04-10-2026) ────────────────────────────────────────────────
     El botón de la web trae aquí lo que se compra. Se enseña con su precio
     —el de verdad, con el descuento de quien recomendó si lo hay—, se pide el
     correo al que irá el enlace de esta página cuando se confirme el pago, y
     sólo entonces se crea la factura, con el correo ya puesto para que Plisio
     no lo pida otra vez. */
  const queCompra = params.get("comprar");
  if (!pedido && (queCompra === "fx" || queCompra === "quarantine")) {
    montarCompra(queCompra, (params.get("ref") || "").trim().toUpperCase(), (params.get("pase") || "").trim());
    return;
  }
  /* `pase` (06-11-2026): el pase del dueño, para su ronda de compra con la venta cerrada. Va a la tienda, que sólo
     guarda su huella; al crear la factura la dirección cambia y el pase ya no viaja con ella. */
  function montarCompra(producto, ref, pase) {
    const NOMBRES = { fx: "BotFactoryFX", quarantine: "BFQuarantine" };
    document.getElementById("comprar-producto").textContent = NOMBRES[producto];
    const q = new URLSearchParams({ producto });
    if (ref) q.set("ref", ref);
    if (pase) q.set("pase", pase);
    /* La venta cerrada (24-10-2026): si la tienda lo dice, la lista de espera en vez de la compra. Hasta saberlo
       se queda «Un momento»; sin respuesta, la compra, como siempre. Ver servidor/src/lista-de-espera.ts. */
    fetch(`${API}/recomendacion?${q}`)
      .then((r) => r.json())
      .then((v) => {
        if (v && v.venta === "cerrada") { montarLista(producto); return; }
        if (v && v.precio) document.getElementById("comprar-precio").textContent = T.precio(v.precio);
        if (v && v.vale) {
          const nota = document.getElementById("comprar-recomendado");
          nota.textContent = T.vienesRecomendado;
          nota.hidden = false;
        }
        ver("comprar");
      })
      .catch(() => { ver("comprar"); /* el precio sale en la factura igualmente */ });
    const formulario = document.getElementById("comprar-form");
    /* Quien elige Bitcoin lee antes de pagar que puede tardar horas (04-10-2026):
       la tercera compra de prueba pasó de la hora, y sin aviso eso parece un fallo. */
    const avisoBtc = document.getElementById("aviso-btc");
    const pintaAviso = () => {
      const marcada = formulario.querySelector('input[name="moneda"]:checked');
      if (avisoBtc) avisoBtc.hidden = !marcada || marcada.value !== "BTC";
    };
    formulario.addEventListener("change", pintaAviso);
    pintaAviso();
    const casilla = document.getElementById("comprar-correo");
    const error = document.getElementById("comprar-error");
    const seguir = document.getElementById("comprar-seguir");
    formulario.addEventListener("submit", async (e) => {
      e.preventDefault();
      error.hidden = true;
      const correo = (casilla.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
        error.textContent = T.errores.correo; error.hidden = false; casilla.focus();
        return;
      }
      /* La casilla del desistimiento (24-10-2026): sin marcar no se compra, y la
         tienda guarda qué texto se aceptó y cuándo (ACEPTA). Ver legal/. */
      const acepto = document.getElementById("comprar-acepto");
      if (acepto && !acepto.checked) {
        error.textContent = T.errores.acepto; error.hidden = false; acepto.focus();
        return;
      }
      const dice = seguir.textContent;
      let alternativas = [];
      seguir.disabled = true;
      seguir.textContent = T.creando;
      try {
        const marcada = formulario.querySelector('input[name="moneda"]:checked');
        const elegida = marcada ? marcada.value : "";
        const cuerpo = { producto, correo, lengua: ES ? "es" : "en", moneda: elegida };
        if (ref) cuerpo.ref = ref;
        if (pase) cuerpo.pase = pase;
        /* Cómo nos conoció (11-10-2026): sólo si lo dijo. Es opcional, y la
           tienda calla lo que no reconoce: nunca impide comprar. */
        const origen = document.getElementById("comprar-origen");
        if (origen && origen.value) cuerpo.origen = origen.value;
        if (acepto && acepto.checked) cuerpo.acepta = ACEPTA;
        const r = await fetch(`${API}/comprar`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(cuerpo),
        });
        const v = await r.json().catch(() => null);
        if (v && v.error === "correo") throw new Error("correo");
        /* Plisio no crea la factura con esa moneda y la tienda cobra directo en otra (11-11-2026): el USDT por TRON, el
           Bitcoin o los dos. `alternativa` sola es la de la tienda de antes del Bitcoin directo. */
        if (v && (v.alternativas || v.alternativa)) {
          alternativas = Array.isArray(v.alternativas) ? v.alternativas : [v.alternativa];
          throw new Error("alternativa");
        }
        // Una factura de Plisio (`pagar`) o un cobro directo (`directo`, `directoBtc`: lo que da /estado).
        if (!r.ok || !v || !v.pedido || !(v.pagar || v.directo || v.directoBtc)) throw new Error("sin factura");
        // Para decirle, en el paso de pagar, a dónde le escribiremos. Sólo en esta pestaña.
        try { sessionStorage.setItem(`bfx-correo-${v.pedido}`, correo); } catch { /* nada */ }
        const u = new URL(location.href); u.search = ""; u.hash = "";
        u.searchParams.set("p", v.pedido);
        if (v.pagar) u.searchParams.set("pagar", v.pagar);
        location.replace(u.toString());
      } catch (err) {
        error.textContent = err && err.message === "correo" ? T.errores.correo
          : err && err.message === "alternativa" ? T.sinCobroDirecto(alternativas) : T.sinCobro;
        error.hidden = false;
        seguir.disabled = false;
        seguir.textContent = dice;
      }
    });
  }

  /* ── La lista de espera (24-10-2026) ──────────────────────────────────────
     Con la venta cerrada: el correo, el consentimiento, y la tienda le escribe
     para confirmar. Sin confirmar no está en la lista. */
  function montarLista(producto) {
    const NOMBRES = { fx: "BotFactoryFX", quarantine: "BFQuarantine" };
    document.getElementById("lista-producto").textContent = NOMBRES[producto];
    const form = document.getElementById("lista-form");
    const correoL = document.getElementById("lista-correo");
    const aceptoL = document.getElementById("lista-acepto");
    const errorL = document.getElementById("lista-error");
    const boton = document.getElementById("lista-seguir");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errorL.hidden = true;
      const correo = (correoL.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) {
        errorL.textContent = T.errores.correo; errorL.hidden = false; correoL.focus();
        return;
      }
      if (!aceptoL.checked) {
        errorL.textContent = T.errores.aceptoLista; errorL.hidden = false; aceptoL.focus();
        return;
      }
      const dice = boton.textContent;
      boton.disabled = true;
      boton.textContent = T.apuntando;
      try {
        const r = await fetch(`${API}/lista`, {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ correo, producto, lengua: ES ? "es" : "en", acepta: ACEPTA_LISTA }),
        });
        const v = await r.json().catch(() => null);
        if (!r.ok || !v || !v.ok) throw new Error(v && v.error === "correo" ? "correo" : "otro");
        document.getElementById("lista-a").textContent = correo;
        ver("lista-hecha");
      } catch (err) {
        errorL.textContent = err && err.message === "correo" ? T.errores.correo : T.listaFallo;
        errorL.hidden = false;
        boton.disabled = false;
        boton.textContent = dice;
      }
    });
    ver("lista");
  }

  if (!/^BF[XQ]-[2-9A-HJ-NP-Z]{8}-[2-9A-HJ-NP-Z]{8}$/.test(pedido)) { sinPedido(pedido ? T.numeroMal : null); return; }
  for (const el of document.querySelectorAll(".num")) el.textContent = pedido;

  /* El paso de pagar: la dirección para guardar, copiarla, y el botón a la factura. */
  const elEnlace = document.getElementById("enlace-compra");
  if (elEnlace) elEnlace.textContent = enlaceCompra;
  const botonPagar = document.getElementById("pagar");
  if (botonPagar && pagar) botonPagar.href = pagar;
  const correoDeLaCompra = (() => { try { return sessionStorage.getItem(`bfx-correo-${pedido}`); } catch { return null; } })();
  const avisoDeCorreo = document.getElementById("por-pagar-correo");
  if (avisoDeCorreo && correoDeLaCompra) { avisoDeCorreo.textContent = T.teEscribiremos(correoDeLaCompra); avisoDeCorreo.hidden = false; }
  const copiar = document.getElementById("copiar-enlace");
  if (copiar) {
    copiar.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(enlaceCompra); copiar.textContent = T.copiado; }
      catch { /* el enlace se puede seleccionar a mano: .licencia lleva user-select: all */ }
    });
  }
  /* ── El cobro directo (11-11-2026) ────────────────────────────────────────
     USDT por TRON a nuestra dirección, sin pasarela (servidor/src/cobro-directo.ts). La dirección y la cantidad las
     da la tienda (/estado), nunca la dirección de esta página: un enlace se puede fabricar. La cantidad se enseña
     con punto y dos decimales, como la escribe un monedero. */
  let directoActual = null;
  const copiarAlPulsar = (id, texto) => {
    const b = document.getElementById(id);
    if (!b) return;
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(texto()); b.textContent = T.copiado; }
      catch { /* se puede seleccionar a mano: .licencia lleva user-select: all */ }
    });
  };
  copiarAlPulsar("directo-copiar-enlace", () => enlaceCompra);
  copiarAlPulsar("directo-copiar-importe", () => (directoActual ? directoActual.importe : ""));
  copiarAlPulsar("directo-copiar-direccion", () => (directoActual ? directoActual.direccion : ""));
  const poner = (id, texto) => { const el = document.getElementById(id); if (el) el.textContent = texto; };
  /* Caducado (11-11-2026): ni la cantidad ni la dirección, para que nadie pague a un pedido que ya no se mira; sí el
     camino a uno nuevo y el formulario de «ya he pagado». */
  const caducar = (prefijo, caducado) => {
    const pagarlo = document.getElementById(`${prefijo}-pagar`);
    const fuera = document.getElementById(`${prefijo}-caducado`);
    if (pagarlo) pagarlo.hidden = Boolean(caducado);
    if (fuera) fuera.hidden = !caducado;
  };
  const otraVez = `?comprar=${pedido.startsWith("BFQ") ? "quarantine" : "fx"}`;
  /* El QR del pago (11-11-2026): para pagar con el móvil escaneando la pantalla. Se carga sólo aquí, cuando hace falta,
     y se dibuja una vez por texto (la página pregunta a la tienda cada pocos segundos). Si no se puede, no sale: la
     dirección y la cantidad siguen ahí para copiarlas. */
  let qrPago = null;
  async function pintaQR(id, texto) {
    const caja = document.getElementById(id);
    if (!caja || caja.dataset.texto === texto) return;
    try {
      qrPago = qrPago || import(new URL("qr-pago.js", AQUI).href);
      const { svgQR } = await qrPago;
      const dibujo = caja.querySelector(".qr");
      dibujo.replaceChildren(svgQR(texto, document, caja.querySelector("figcaption").textContent));
      caja.dataset.texto = texto;
      caja.hidden = false;
    } catch {
      caja.hidden = true;
    }
  }
  for (const a of document.querySelectorAll(".directo-otra-vez")) a.href = otraVez;
  function pintaDirecto(d) {
    directoActual = d;
    poner("directo-enlace", enlaceCompra);
    poner("directo-importe", `${Number(d.importe).toFixed(2)} USDT`);
    poner("directo-direccion", d.direccion);
    poner("directo-hasta", T.directoHasta(d.hasta));
    // En TRON no hay un enlace de pago que lean todos los monederos: el QR lleva sólo la dirección.
    if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(d.direccion)) pintaQR("directo-qr", d.direccion);
    caducar("directo", d.caducado);
    const aviso = document.getElementById("directo-correo");
    if (aviso && correoDeLaCompra) { aviso.textContent = T.teEscribiremos(correoDeLaCompra); aviso.hidden = false; }
  }
  /* ── El Bitcoin directo (11-11-2026) ──────────────────────────────────────
     Una dirección sólo de este pedido (servidor/src/cobro-btc.ts) y el precio en BTC, que vale una hora. Lo da la
     tienda (/estado), como el de TRON. El botón abre el monedero con la dirección y la cantidad puestas (BIP21), y sólo
     con un enlace «bitcoin:» de la tienda: cualquier otra cosa no se convierte en botón. */
  let btcActual = null;
  copiarAlPulsar("btc-copiar-enlace", () => enlaceCompra);
  copiarAlPulsar("btc-copiar-importe", () => (btcActual ? btcActual.importe : ""));
  copiarAlPulsar("btc-copiar-direccion", () => (btcActual ? btcActual.direccion : ""));
  function pintaDirectoBtc(d) {
    btcActual = d;
    poner("btc-enlace", enlaceCompra);
    poner("btc-importe", `${d.importe} BTC`);
    poner("btc-direccion", d.direccion);
    poner("btc-hasta", T.btcHasta(d.hasta));
    const abrir = document.getElementById("btc-abrir");
    if (abrir) {
      const vale = typeof d.uri === "string" && /^bitcoin:bc1[a-z0-9]{20,90}\?amount=\d+\.\d{8}$/.test(d.uri);
      abrir.hidden = !vale;
      if (vale) abrir.href = d.uri;
      // El QR, con el mismo enlace «bitcoin:»: la dirección y la cantidad, como lo leen los monederos (BIP21).
      if (vale) pintaQR("btc-qr", d.uri);
    }
    caducar("btc", d.caducado);
    const aviso = document.getElementById("btc-correo");
    if (aviso && correoDeLaCompra) { aviso.textContent = T.teEscribiremos(correoDeLaCompra); aviso.hidden = false; }
  }
  /* «Ya he pagado y no aparece»: su transacción. La tienda nunca entrega sola con esto —una transacción es pública—;
     lo exacto lo da por pagado la vigilancia, y lo demás lo mira una persona (la página pasa a «revisar»). */
  /* Los dos formularios, el de TRON y el de Bitcoin (11-11-2026): la misma ruta de la tienda, que sabe de qué es el pedido. */
  for (const prefijo of ["directo", "btc"]) {
    const reclamar = document.getElementById(`${prefijo}-reclamar`);
    if (!reclamar) continue;
    reclamar.addEventListener("submit", async (e) => {
      e.preventDefault();
      const respuesta = document.getElementById(`${prefijo}-reclamar-respuesta`);
      const boton = reclamar.querySelector("button");
      const tx = (document.getElementById(`${prefijo}-tx`).value || "").trim();
      const decir = (texto) => { respuesta.textContent = texto; respuesta.hidden = false; };
      decir(T.reclamo.comprobando);
      boton.disabled = true;
      try {
        const r = await fetch(`${API}/directo/reclamar`, {
          method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pedido, tx }),
        });
        const v = await r.json().catch(() => null);
        if (r.status === 429) decir(T.reclamo.frenado);
        else if (v && v.exacto) decir(prefijo === "btc" ? T.reclamo.exactoBtc : T.reclamo.exacto);
        else if (v && v.estado && v.estado !== "esperando") { respuesta.hidden = true; mirar(); }
        else decir((v && T.reclamo[v.error]) || T.reclamo.otro);
      } catch {
        decir(T.reclamo["sin-respuesta"]);
      } finally {
        boton.disabled = false;
      }
    });
  }
  /* Resuelto el pedido —pagado, cerrado o para revisar—, la factura sobra en la dirección. */
  const sinFactura = () => { if (pagar) { try { history.replaceState(null, "", enlaceCompra); } catch { /* nada */ } } };

  for (const a of document.querySelectorAll("[data-sistema]")) {
    a.href = `${API}/descarga?p=${encodeURIComponent(pedido)}&sistema=${a.dataset.sistema}`;
  }
  sistemaProbable().then((s) => {
    if (!s) return;
    const marcar = (id) => {
      const a = document.querySelector(`[data-sistema="${id}"]`);
      if (a) { a.classList.remove("boton-linea"); a.classList.add("boton-ambar"); }
    };
    const caja = document.getElementById("sugerido");
    /* Sólo los sistemas que tienen botón: Linux. Windows y macOS, escribiendo (16-12-2026; antes, «próximamente»). */
    if (document.querySelector(`[data-sistema="${s}"]`)) { marcar(s); if (caja) caja.textContent = T.sugerido(T.sistemas[s]); }
    else if (caja) caja.textContent = T.otroSistema(s === "mac" ? T.sistemas["macos-arm64"].replace(/ con .*| with .*/, "") : (T.sistemas[s] || s));
  });

  let espera = 3000;
  async function mirar() {
    let v;
    try {
      const r = await fetch(`${API}/estado?p=${encodeURIComponent(pedido)}`);
      v = await r.json();
    } catch {
      setTimeout(mirar, espera);
      return;
    }
    if (v.estado === "listo") {
      document.getElementById("quedan-descargas").textContent = v.descargasRestantes ?? "—";
      document.getElementById("quedan-huellas").textContent = v.huellasRestantes ?? "—";
      /* El nombre de lo que compró: los dos nombres son una copia de
         servidor/src/catalogo.ts, que es lo que dice la factura. */
      const NOMBRES = { fx: "BotFactoryFX", quarantine: "BFQuarantine" };
      const nombre = NOMBRES[v.producto] ?? NOMBRES.fx;
      for (const a of document.querySelectorAll("[data-sistema]")) {
        a.setAttribute("aria-label", `${nombre} · ${a.textContent.trim()}`);
      }
      // Los dos traen código desde el 22-10-2026, y vale para cualquiera de
      // los dos: un 10 % de descuento y un 10 % de comisión en cada uno.
      pintaRecomendacion(v.recomendacion);
      pintaPasarse(v.mejora);
      sinFactura();
      ver("listo");
      return;
    }
    if (v.estado === "revisar") { sinFactura(); ver("revisar"); return; }
    if (v.estado === "cerrado") { sinFactura(); ver("cerrado"); return; }
    if (v.estado === "desconocido") { sinPedido(T.noEsNuestro); return; }
    /* Plisio ya vio el pago y la red lo confirma (04-10-2026): «pago recibido»,
       con lo que suele tardar esa moneda y las confirmaciones que lleva, y se
       mira más a menudo, que el cambio a la descarga está al caer. */
    if (v.estado === "confirmando") {
      const texto = document.getElementById("confirmando-texto");
      if (texto) texto.textContent = T.confirmando(v.moneda, v.confirmaciones);
      sinFactura();
      ver("confirmando");
      espera = Math.min(espera * 1.2, 20_000);
      setTimeout(mirar, espera);
      return;
    }
    /* Un cobro directo (11-11-2026): la dirección y la cantidad exacta, mientras no llegue. La tienda mira la cadena
       cada minuto, así que aquí se pregunta a menudo, sin pasar de 20 s. */
    if (v.directo) {
      pintaDirecto(v.directo);
      ver("directo");
      espera = v.directo.caducado ? 60_000 : Math.min(espera * 1.2, 20_000);
      setTimeout(mirar, espera);
      return;
    }
    /* Y en Bitcoin (11-11-2026): la red lo ve en un minuto o dos; la confirmación, la página la enseña como cualquier
       pago que se confirma («confirmando»). */
    if (v.directoBtc) {
      pintaDirectoBtc(v.directoBtc);
      ver("directo-btc");
      espera = v.directoBtc.caducado ? 60_000 : Math.min(espera * 1.2, 20_000);
      setTimeout(mirar, espera);
      return;
    }
    // Con la factura en la mano, el paso de pagar; sin ella, ya pagó y espera a la red.
    ver(pagar ? "por-pagar" : "esperando");
    espera = Math.min(espera * 1.4, 60_000);
    setTimeout(mirar, espera);
  }
  /* ── Pasarse a BotFactoryFX (03-10-2026) ──────────────────────────────────
     Sólo en un pedido de BFQuarantine. Su número es el que da el descuento, y
     esta página ya lo tiene: no se teclea en ningún sitio, ni viaja en un
     enlace. El precio lo dice la tienda (/estado), no esta página. */
  const pasarse = document.getElementById("pasarse");
  const botonPasarse = document.getElementById("pasarse-boton");
  function pintaPasarse(m) {
    if (!pasarse) return;
    pasarse.hidden = !m;
    if (!m) return;
    const precio = String(Number(m.precio));
    for (const s of pasarse.querySelectorAll(".precio")) s.textContent = precio;
    botonPasarse.hidden = Boolean(m.usada);
    document.getElementById("pasarse-usada").hidden = !m.usada;
  }
  if (botonPasarse) {
    botonPasarse.addEventListener("click", async () => {
      const error = document.getElementById("pasarse-error");
      error.hidden = true;
      const dice = botonPasarse.innerHTML;
      botonPasarse.disabled = true;
      botonPasarse.textContent = T.creando;
      try {
        const r = await fetch(`${API}/comprar`, {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ producto: "fx", mejora: pedido, lengua: ES ? "es" : "en" }),
        });
        const v = await r.json();
        if (!v || !v.pagar || !v.pedido) throw new Error(v && v.motivo ? v.motivo : "sin factura");
        // Plisio vuelve a /descarga/, la inglesa: que sepa en qué lengua se compró.
        try { sessionStorage.setItem("bfx-web-idioma", ES ? "es" : "en"); } catch { /* nada */ }
        /* A la página del pedido NUEVO, con su factura, y no derecho a Plisio
           (04-10-2026): el mismo paso de pagar que trae la web. */
        const nueva = new URL(location.href); nueva.search = ""; nueva.hash = "";
        nueva.searchParams.set("p", v.pedido); nueva.searchParams.set("pagar", v.pagar);
        location.href = nueva.toString();
      } catch (e) {
        botonPasarse.innerHTML = dice;
        botonPasarse.disabled = false;
        error.textContent = e.message === "mejora-usada" ? T.mejoraUsada
          : e.message === "mejora-no-vale" ? T.mejoraNoVale : T.sinConexion;
        error.hidden = false;
      }
    });
  }

  /* ── La recomendación ────────────────────────────────────────────────── */
  const recomendar = document.getElementById("recomendar");
  const formulario = document.getElementById("cobro");
  const hecho = document.getElementById("cobro-hecho");
  const errorCobro = document.getElementById("cobro-error");
  const botonGuardar = document.getElementById("cobro-guardar");
  let cambiando = false;

  function pintaRecomendacion(r) {
    if (!recomendar) return;
    recomendar.hidden = !r;
    if (!r) return;
    document.getElementById("enlace-ref").textContent = `${SITIO}${T.ref}?ref=${r.codigo}`;
    document.getElementById("codigo-ref").textContent = r.codigo;

    // Con dirección: se dice a dónde se paga, y se puede cambiar mientras
    // queden veces. Sin ella, o cambiándola: el formulario.
    // Con las dos direcciones; a quien sólo dejó la de TRON, el formulario le
    // pide la que falta.
    const conDireccion = completo(r) && !cambiando;
    hecho.hidden = !conDireccion;
    formulario.hidden = conDireccion;
    if (r.cobro) {
      document.getElementById("cobro-hecho-tron").textContent = r.cobro.tron;
      document.getElementById("cobro-hecho-btc").textContent = r.cobro.btc || "";
      document.getElementById("cobro-hecho-correo").textContent = r.cobro.correo;
      document.getElementById("cobro-tron").value = r.cobro.tron;
      document.getElementById("cobro-btc").value = r.cobro.btc || "";
      document.getElementById("cobro-correo").value = r.cobro.correo;
    }
    document.getElementById("cobro-cambiar").hidden = r.cambiosRestantes === 0;
    document.getElementById("cobro-sin-cambios").hidden = r.cambiosRestantes !== 0;
    const espera = document.getElementById("cobro-pendiente");
    espera.hidden = completo(r) || !loPendiente(r);
    if (!espera.hidden) espera.textContent = T.pendienteSinDireccion(r);

    const ventas = document.getElementById("ya-recomendadas");
    ventas.hidden = !(r.ventas > 0);
    if (r.ventas > 0) ventas.textContent = T.ventas(r);

    const lista = document.getElementById("pagos");
    lista.replaceChildren();
    for (const p of r.pagos || []) {
      const li = document.createElement("li");
      li.append(T.pago(p));
      const a = document.createElement("a");
      // Cada pago, en el explorador de su cadena.
      a.href = p.moneda === "BTC"
        ? `https://mempool.space/tx/${encodeURIComponent(p.tx)}`
        : `https://tronscan.org/#/transaction/${encodeURIComponent(p.tx)}`;
      a.rel = "noreferrer";
      a.textContent = T.verTx;
      li.append(a);
      lista.append(li);
    }
    lista.hidden = !(r.pagos && r.pagos.length);
  }

  document.getElementById("cobro-cambiar").addEventListener("click", () => {
    cambiando = true;
    hecho.hidden = true;
    formulario.hidden = false;
    document.getElementById("cobro-tron").focus();
  });

  formulario.addEventListener("submit", async (e) => {
    e.preventDefault();
    const tron = document.getElementById("cobro-tron").value.trim();
    const btc = document.getElementById("cobro-btc").value.trim();
    const correo = document.getElementById("cobro-correo").value.trim();
    const falla = (texto) => { errorCobro.textContent = texto; errorCobro.hidden = false; };
    errorCobro.hidden = true;
    // Lo que se ve a simple vista se dice sin preguntar a nadie; la suma de
    // control de la dirección la comprueba la tienda.
    if (!/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(tron)) { falla(T.errores.direccion); return; }
    // Bitcoin: bc1… —todo en minúsculas o todo en mayúsculas— o las de siempre, 1… y 3….
    if (!/^(bc1[02-9ac-hj-np-z]{8,87}|BC1[02-9AC-HJ-NP-Z]{8,87}|[13][1-9A-HJ-NP-Za-km-z]{25,34})$/.test(btc)) {
      falla(T.errores["direccion-btc"]);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(correo)) { falla(T.errores.correo); return; }
    botonGuardar.disabled = true;
    botonGuardar.textContent = T.guardando;
    try {
      const r = await fetch(`${API}/cobro`, {
        method: "POST", headers: { "content-type": "application/json" },
        body: JSON.stringify({ pedido, tron, btc, correo, lengua: ES ? "es" : "en" }),
      });
      const v = await r.json();
      if (r.ok && v.recomendacion) {
        cambiando = false;
        pintaRecomendacion(v.recomendacion);
      } else {
        falla(T.errores[v && v.error] || T.errores.otro);
      }
    } catch {
      falla(T.sinConexion);
    }
    botonGuardar.disabled = false;
    botonGuardar.textContent = T.guardar;
  });

  mirar();

  const pedir = document.getElementById("pedir");
  pedir.addEventListener("click", async () => {
    const error = document.getElementById("error-licencia");
    const huella = document.getElementById("huella").value.trim();
    error.hidden = true;
    if (!huella) { error.textContent = T.pegaHuella; error.hidden = false; return; }
    pedir.disabled = true;
    pedir.textContent = T.firmando;
    try {
      const r = await fetch(`${API}/licencia`, {
        method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ pedido, huella }),
      });
      const v = await r.json();
      if (v.licencia) {
        document.getElementById("clave").textContent = v.licencia;
        document.getElementById("salida").hidden = false;
        if (typeof v.huellasRestantes === "number") document.getElementById("quedan-huellas").textContent = v.huellasRestantes;
      } else if (v.huellasRestantes === 0) {
        error.textContent = T.sinCambios; error.hidden = false;
      } else {
        error.textContent = v.error || T.noEmitida; error.hidden = false;
      }
    } catch {
      error.textContent = T.sinConexion; error.hidden = false;
    }
    pedir.disabled = false;
    pedir.textContent = T.dameLicencia;
  });
})();
