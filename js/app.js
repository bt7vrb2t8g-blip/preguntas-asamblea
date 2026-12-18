(function () {
  "use strict";

  var PREGUNTAS = window.PREGUNTAS || [];
  var ESTUDIOS = window.ESTUDIOS || [];
  var TEMAS = window.TEMAS || [];
  var CIFRAS = window.CIFRAS || [];
  var SERIES = window.SERIES;

  var estudioPorId = {};
  ESTUDIOS.forEach(function (e) { estudioPorId[e.id] = e; });

  var estado = { texto: "", tema: "", estudio: "", criticas: false };

  // ───────── utilidades ─────────
  function $(sel) { return document.querySelector(sel); }
  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) { n.setAttribute(k, attrs[k]); });
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // Normaliza para buscar sin tildes ni mayúsculas.
  function norm(s) {
    return String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }
  function sinHtml(s) { return String(s || "").replace(/<[^>]+>/g, " "); }

  PREGUNTAS.forEach(function (p) {
    p._texto = norm([p.pregunta, p.corta, sinHtml(p.detalle), (p.cifras || []).join(" "), p.fuente, p.tema].join(" "));
  });

  // Resalta los términos buscados en texto plano (no dentro de etiquetas).
  function resaltar(html, terminos) {
    if (!terminos.length) return html;
    return html.replace(/(^|>)([^<]+)(?=<|$)/g, function (m, pre, txt) {
      var n = norm(txt);
      var marcas = [];
      terminos.forEach(function (t) {
        var i = n.indexOf(t);
        while (i !== -1) { marcas.push([i, i + t.length]); i = n.indexOf(t, i + t.length); }
      });
      if (!marcas.length) return m;
      marcas.sort(function (a, b) { return a[0] - b[0]; });
      var out = "", pos = 0;
      marcas.forEach(function (r) {
        if (r[0] < pos) return;
        out += txt.slice(pos, r[0]) + "<mark>" + txt.slice(r[0], r[1]) + "</mark>";
        pos = r[1];
      });
      return pre + out + txt.slice(pos);
    });
  }

  // ───────── pestañas ─────────
  function mostrarVista(v) {
    document.querySelectorAll(".tab").forEach(function (t) { t.classList.toggle("active", t.dataset.view === v); });
    document.querySelectorAll(".view").forEach(function (s) { s.classList.toggle("active", s.id === "view-" + v); });
    if (v === "ensayo" && !$("#flash").innerHTML) siguienteFlash();
  }
  document.querySelectorAll(".tab").forEach(function (t) {
    t.addEventListener("click", function () { mostrarVista(t.dataset.view); });
  });

  // ───────── filtros ─────────
  var selEstudio = $("#f-estudio");
  ESTUDIOS.filter(function (e) { return e.estado === "cargado"; }).forEach(function (e) {
    selEstudio.appendChild(el("option", { value: e.id }, esc(e.sigla)));
  });

  // ───────── búsqueda por tema ─────────
  var VACIAS = ("a al ante como con cual cuales cuando cuanto cuantos de del el en es esta este esto la las lo los mas me mi no o para pero por porque que se si sin sobre su sus un una uno y ya hay ser fue son van va hace hacer puede tiene tienen dice decir sobre entre desde hasta cual quien quienes donde").split(" ");
  var SINONIMOS = {
    jubilado: ["pension", "jubila"], jubilados: ["pension", "jubila"], jubilacion: ["pension", "jubila"], pensionistas: ["pension"],
    gobierno: ["estado", "pge"], fiscal: ["pge", "estado"], presupuesto: ["pge"], estado: ["estado", "pge"],
    sueldo: ["sueldo", "remuneracion", "salario"], salario: ["salario", "sueldo", "sbu"], decimos: ["decimo"], decimo: ["decimo"],
    plata: ["usd", "ingreso"], dinero: ["usd", "ingreso", "recursos"], recaudacion: ["recaud", "ingreso"],
    reservas: ["reserva", "capitalizado"], quiebra: ["agota", "reserva", "deficit"], agotamiento: ["agota"], acaba: ["agota"], acaban: ["agota"],
    deuda: ["deuda", "40 %", "no pag"], mora: ["mora"], empleadores: ["patronal", "empleador"], empresas: ["patronal", "empleador", "privado"],
    trabajadores: ["trabajador", "afiliado", "personal"], afiliados: ["afiliado"], campesino: ["campesino", "ssc"],
    actuario: ["actuari"], ley: ["ley", "legal", "codigo"], constitucion: ["constitu"], alternativas: ["alternativ", "opcion", "medida"]
  };
  function terminosDe(texto) {
    return norm(texto).replace(/[¿?¡!.,;:()«»"]/g, " ").split(/\s+/).filter(function (t) {
      return t && (t.length > 2 || /\d/.test(t)) && VACIAS.indexOf(t) === -1;
    });
  }
  function variantes(t) {
    var v = [t];
    if (t.length > 4 && /es$/.test(t)) v.push(t.slice(0, -2));
    if (t.length > 3 && /s$/.test(t)) v.push(t.slice(0, -1));
    if (SINONIMOS[t]) v = v.concat(SINONIMOS[t]);
    return v;
  }
  function coincide(texto, t) { return variantes(t).some(function (v) { return texto.indexOf(v) !== -1; }); }
  // Puntaje de relevancia: más peso si el término está en la pregunta.
  function puntaje(p, terminos) {
    var pts = 0, hits = 0, q = norm(p.pregunta), c = norm(p.corta);
    terminos.forEach(function (t) {
      if (!coincide(p._texto, t)) return;
      hits++;
      pts += coincide(q, t) ? 4 : coincide(c, t) ? 2 : 1;
    });
    return hits >= Math.ceil(terminos.length / 2) ? pts + hits * 3 : 0;
  }

  function filtrar(ignorarTema) {
    var terminos = terminosDe(estado.texto);
    var lista = PREGUNTAS.filter(function (p) {
      if (!ignorarTema && estado.tema && p.tema !== estado.tema) return false;
      if (estado.estudio && p.estudios.indexOf(estado.estudio) === -1) return false;
      if (estado.criticas && !p.critica) return false;
      p._pts = terminos.length ? puntaje(p, terminos) : 1;
      return p._pts > 0;
    });
    if (terminos.length) lista.sort(function (a, b) { return b._pts - a._pts; });
    return lista;
  }

  // Panel con cifras, gráficos y fuentes relacionadas con la búsqueda.
  function pintarRelacionado(lista) {
    var cont = $("#relacionado");
    cont.innerHTML = "";
    var terminos = terminosDe(estado.texto);
    if (!terminos.length) return;
    var caja = el("div", { class: "rel" });
    caja.appendChild(el("div", { class: "rel-head" }, "<h2>Todo sobre «" + esc(estado.texto.trim()) + "»</h2><span class='muted small'>" + lista.length + (lista.length === 1 ? " pregunta relacionada" : " preguntas relacionadas") + "</span>"));

    var kpis = CIFRAS.filter(function (c) {
      var t = norm([c.etiqueta, c.nota, c.base, c.reforma].join(" "));
      return terminos.some(function (x) { return coincide(t, x); });
    });
    if (kpis.length) {
      caja.appendChild(el("h3", { class: "sec" }, "Cifras clave"));
      var k = el("div", { class: "kpis" });
      kpis.forEach(function (c) { k.appendChild(kpiCard(c)); });
      caja.appendChild(k);
    }

    var todo = norm(estado.texto);
    var verCap = /reserv|agot|capitaliz|liquidez|quiebra|acaba|2029|2030|2031|2032|anos de vida|años/.test(todo);
    var verCor = /corriente|deficit|faltante|anual|ingreso|gasto|aporte|recaud|decimo/.test(todo);
    if (verCap || verCor) caja.appendChild(el("h3", { class: "sec" }, "Gráficos"));
    if (verCap) {
      var g1 = el("div", { class: "card chart-card" }, "<h3>Reservas del fondo IVM (balance capitalizado)</h3><p class='muted small'>Millones de USD al 31 de diciembre de cada año.</p>");
      var c1 = el("div", { class: "chart" }); g1.appendChild(c1); caja.appendChild(g1);
      grafico(c1, "capitalizado", 2025, 2034);
    }
    if (verCor) {
      var g2 = el("div", { class: "card chart-card" }, "<h3>Déficit anual (balance corriente)</h3><p class='muted small'>Millones de USD.</p>");
      var c2 = el("div", { class: "chart" }); g2.appendChild(c2); caja.appendChild(g2);
      grafico(c2, "corriente", 2026, 2040);
    }

    var cuenta = {};
    lista.forEach(function (p) { p.estudios.forEach(function (id) { cuenta[id] = (cuenta[id] || 0) + 1; }); });
    var ids = Object.keys(cuenta);
    if (ids.length) {
      caja.appendChild(el("h3", { class: "sec" }, "Fuentes que lo respaldan"));
      var f = el("div", { class: "fuentes-rel" });
      ids.sort(function (a, b) { return cuenta[b] - cuenta[a]; }).forEach(function (id) {
        var e = estudioPorId[id];
        if (e) f.appendChild(el("span", null, "<b>" + esc(e.sigla) + "</b> · " + esc(e.documento) + " (" + cuenta[id] + ")"));
      });
      caja.appendChild(f);
    }
    if (lista.length) caja.appendChild(el("h3", { class: "sec" }, "Preguntas y respuestas"));
    cont.appendChild(caja);
  }

  function pintarChips() {
    var base = filtrar(true);
    var cont = $("#chips");
    cont.innerHTML = "";
    var todos = el("button", { type: "button", class: "chip" + (estado.tema ? "" : " active") },
      "Todos<span class='n'>" + base.length + "</span>");
    todos.onclick = function () { estado.tema = ""; render(); };
    cont.appendChild(todos);
    TEMAS.forEach(function (t) {
      var n = base.filter(function (p) { return p.tema === t; }).length;
      if (!n && estado.tema !== t) return;
      var b = el("button", { type: "button", class: "chip" + (estado.tema === t ? " active" : "") },
        esc(t) + "<span class='n'>" + n + "</span>");
      b.onclick = function () { estado.tema = estado.tema === t ? "" : t; render(); };
      cont.appendChild(b);
    });
  }

  function tarjeta(p, terminos, abierta) {
    var d = el("details", { class: "card qa", id: p.id });
    if (abierta) d.open = true;
    var tag = p.critica ? "<span class='tag crit'>Difícil</span>" : "";
    d.appendChild(el("summary", null, "<span class='q'>" + resaltar(esc(p.pregunta), terminos) + "</span>" + tag));
    var body = el("div", { class: "body" });
    body.appendChild(el("p", { class: "corta" }, "<b class='lbl'>Respuesta en 30 segundos</b>" + resaltar(esc(p.corta), terminos)));
    if (p.detalle) body.appendChild(el("div", { class: "detalle" }, resaltar(p.detalle, terminos)));
    if (p.cifras && p.cifras.length) {
      var c = el("div", { class: "cifras" });
      p.cifras.forEach(function (x) { c.appendChild(el("span", { class: "cifra" }, resaltar(esc(x), terminos))); });
      body.appendChild(c);
    }
    var meta = el("div", { class: "meta" });
    meta.appendChild(el("span", { class: "fuente" }, esc(p.fuente)));
    var acciones = el("span");
    var bCopiar = el("button", { type: "button", class: "ghost" }, "Copiar respuesta");
    bCopiar.onclick = function () {
      var txt = p.pregunta + "\n\n" + p.corta + "\n\nFuente: " + p.fuente;
      copiar(txt, bCopiar);
    };
    var bLink = el("button", { type: "button", class: "ghost" }, "Copiar enlace");
    bLink.onclick = function () {
      copiar(location.href.split("#")[0] + "#" + p.id, bLink);
    };
    acciones.appendChild(bCopiar);
    acciones.appendChild(document.createTextNode(" "));
    acciones.appendChild(bLink);
    meta.appendChild(acciones);
    body.appendChild(meta);
    d.appendChild(body);
    return d;
  }

  function copiar(txt, btn) {
    var ok = function () {
      var t = btn.textContent; btn.textContent = "Copiado"; setTimeout(function () { btn.textContent = t; }, 1400);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(txt).then(ok);
    } else {
      var ta = el("textarea"); ta.value = txt; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); ok(); } catch (e) { /* sin soporte */ }
      document.body.removeChild(ta);
    }
  }

  function render() {
    pintarChips();
    var lista = filtrar(false);
    var terminos = terminosDe(estado.texto);
    pintarRelacionado(lista);
    var cont = $("#list");
    cont.innerHTML = "";
    $("#count").textContent = lista.length === 1 ? "1 pregunta" : lista.length + " preguntas";
    if (!lista.length) {
      cont.appendChild(el("p", { class: "empty" }, "No hay preguntas sobre ese tema. Pruebe con otras palabras o con uno de los temas sugeridos."));
      return;
    }
    if (terminos.length) {
      // Al buscar: lista ordenada por relevancia; las 3 primeras abiertas.
      lista.forEach(function (p, i) { cont.appendChild(tarjeta(p, terminos, i < 3)); });
      return;
    }
    var abrir = lista.length <= 3;
    TEMAS.forEach(function (t) {
      var grupo = lista.filter(function (p) { return p.tema === t; });
      if (!grupo.length) return;
      cont.appendChild(el("h2", { class: "group-title" }, esc(t)));
      grupo.forEach(function (p) { cont.appendChild(tarjeta(p, terminos, abrir)); });
    });
  }

  var timer;
  $("#q").addEventListener("input", function (e) {
    clearTimeout(timer);
    timer = setTimeout(function () {
      estado.texto = e.target.value;
      if (estado.texto.trim()) { estado.tema = ""; mostrarVista("preguntas"); }
      render();
    }, 150);
  });
  selEstudio.addEventListener("change", function (e) { estado.estudio = e.target.value; render(); });
  $("#f-criticas").addEventListener("change", function (e) { estado.criticas = e.target.checked; render(); });

  var SUGERIDOS = ["Décimos", "Pensiones", "Deuda del Estado", "Reservas", "PGE", "Trabajadores", "Mora patronal", "Alternativas", "Causas del déficit", "Seguro Campesino"];
  (function () {
    var cont = $("#sugerencias");
    cont.appendChild(el("span", { class: "lbl" }, "Temas frecuentes:"));
    SUGERIDOS.forEach(function (t) {
      var b = el("button", { type: "button" }, esc(t));
      b.onclick = function () { $("#q").value = t; estado.texto = t; estado.tema = ""; mostrarVista("preguntas"); render(); $("#relacionado").scrollIntoView({ block: "start" }); };
      cont.appendChild(b);
    });
  })();

  var expandido = false;
  $("#btn-expand").addEventListener("click", function () {
    expandido = !expandido;
    document.querySelectorAll("#list details").forEach(function (d) { d.open = expandido; });
    this.textContent = expandido ? "Contraer todo" : "Expandir todo";
  });

  // Al imprimir, abrir todas las tarjetas visibles.
  var abiertasAntes = [];
  window.addEventListener("beforeprint", function () {
    abiertasAntes = [];
    document.querySelectorAll("#list details").forEach(function (d) { abiertasAntes.push(d.open); d.open = true; });
  });
  window.addEventListener("afterprint", function () {
    document.querySelectorAll("#list details").forEach(function (d, i) { d.open = !!abiertasAntes[i]; });
  });
  $("#btn-print").addEventListener("click", function () { window.print(); });

  // ───────── cifras clave ─────────
  function kpiCard(c) {
    return el("div", { class: "kpi" },
      "<div class='lbl'>" + esc(c.etiqueta) + "</div>" +
      "<div class='row'><span class='k'>Sin reforma</span><span>" + esc(c.base) + "</span></div>" +
      "<div class='row ref'><span class='k'>Con reforma</span><span>" + esc(c.reforma) + "</span></div>" +
      "<div class='nota'>" + esc(c.nota) + "</div>");
  }
  function pintarKpis() {
    var cont = $("#kpis");
    CIFRAS.forEach(function (c) { cont.appendChild(kpiCard(c)); });
  }

  function fmt(n) {
    return n.toLocaleString("es-EC", { maximumFractionDigits: 0 });
  }

  function grafico(contenedor, clave, desde, hasta) {
    if (!SERIES) return;
    var anios = SERIES.anios, idx = [];
    anios.forEach(function (a, i) { if (a >= desde && a <= hasta) idx.push(i); });
    var b = idx.map(function (i) { return SERIES.base[clave][i]; });
    var r = idx.map(function (i) { return SERIES.reforma[clave][i]; });
    var xs = idx.map(function (i) { return anios[i]; });
    var W = 860, H = 380, m = { l: 84, r: 30, t: 26, b: 34 };
    var vals = b.concat(r, [0]);
    var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
    var pad = (max - min) * 0.06; min -= pad; max += pad;
    var X = function (k) { return m.l + (W - m.l - m.r) * k / (xs.length - 1); };
    var Y = function (v) { return m.t + (H - m.t - m.b) * (max - v) / (max - min); };
    var paso = Math.pow(10, Math.floor(Math.log10((max - min) / 5)));
    [1, 2, 2.5, 5, 10].some(function (f) { if ((max - min) / (paso * f) <= 7) { paso *= f; return true; } return false; });
    var s = "<svg viewBox='0 0 " + W + " " + H + "' role='img' aria-label='Gráfico base frente a reforma'>";
    for (var v = Math.ceil(min / paso) * paso; v <= max; v += paso) {
      s += "<line x1='" + m.l + "' x2='" + (W - m.r) + "' y1='" + Y(v) + "' y2='" + Y(v) + "' stroke='" + (Math.abs(v) < 1e-9 ? "#1b2430" : "#e1e5eb") + "' stroke-width='" + (Math.abs(v) < 1e-9 ? 1.2 : 1) + "'/>";
      s += "<text x='" + (m.l - 8) + "' y='" + (Y(v) + 4) + "' text-anchor='end' font-size='12' fill='#5b6675'>" + fmt(v) + "</text>";
    }
    xs.forEach(function (a, k) {
      if (xs.length > 12 && (xs.length - 1 - k) % 2) return;
      s += "<text x='" + X(k) + "' y='" + (H - 10) + "' text-anchor='middle' font-size='12' fill='#5b6675'>" + a + "</text>";
    });
    function etiquetas(serie, color, arriba) {
      var out = "";
      serie.forEach(function (v, k) {
        if (!arriba && Math.abs(v - r[k]) < 0.005) return; // valor igual en ambos escenarios: una sola etiqueta
        var y = Y(v) + (arriba ? -9 : 17);
        out += "<text x='" + X(k).toFixed(1) + "' y='" + y.toFixed(1) + "' text-anchor='middle' font-size='11' font-weight='600' fill='" + color + "' paint-order='stroke' stroke='#fff' stroke-width='3'>" + fmt(v) + "</text>";
      });
      return out;
    }
    function linea(serie, color) {
      var d = serie.map(function (v, k) { return (k ? "L" : "M") + X(k).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ");
      var out = "<path d='" + d + "' fill='none' stroke='" + color + "' stroke-width='2.5'/>";
      serie.forEach(function (v, k) {
        out += "<circle cx='" + X(k).toFixed(1) + "' cy='" + Y(v).toFixed(1) + "' r='3.5' fill='" + color + "'><title>" + xs[k] + ": USD " + v.toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " M</title></circle>";
      });
      return out;
    }
    s += linea(b, "#b4432f") + linea(r, "#0b6fbf");
    s += etiquetas(b, "#b4432f", false) + etiquetas(r, "#0b6fbf", true) + "</svg>";
    s += "<div class='legend'><span class='b'>Sin reforma</span><span class='r'>Con reforma</span></div>";
    var dec = function (v) { return v.toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); };
    s += "<details class='tabla-datos'><summary>Ver tabla de valores</summary><table><tr><th>Año</th><th>Sin reforma</th><th>Con reforma</th><th>Diferencia</th></tr>";
    xs.forEach(function (a, k) {
      s += "<tr><td>" + a + "</td><td>" + dec(b[k]) + "</td><td>" + dec(r[k]) + "</td><td>" + dec(r[k] - b[k]) + "</td></tr>";
    });
    s += "</table></details>";
    contenedor.innerHTML = s;
  }

  // ───────── modo ensayo ─────────
  var ultimo = null;
  function siguienteFlash() {
    var pool = PREGUNTAS.filter(function (p) { return !$("#e-criticas").checked || p.critica; });
    if (!pool.length) return;
    var p;
    do { p = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && p === ultimo);
    ultimo = p;
    var f = $("#flash");
    f.innerHTML = "";
    f.appendChild(el("p", { class: "muted small" }, esc(p.tema)));
    f.appendChild(el("p", { class: "q" }, esc(p.pregunta)));
    var resp = el("div", { class: "hidden" });
    resp.appendChild(el("p", { class: "corta" }, "<b class='lbl'>Respuesta en 30 segundos</b>" + esc(p.corta)));
    if (p.cifras && p.cifras.length) {
      var c = el("div", { class: "cifras" });
      p.cifras.forEach(function (x) { c.appendChild(el("span", { class: "cifra" }, esc(x))); });
      resp.appendChild(c);
    }
    resp.appendChild(el("p", { class: "muted small" }, "Fuente: " + esc(p.fuente) + " · <a href='#" + p.id + "'>ver respuesta completa</a>"));
    var b = el("button", { type: "button" }, "Mostrar respuesta");
    b.onclick = function () { resp.classList.remove("hidden"); b.remove(); };
    f.appendChild(b);
    f.appendChild(resp);
  }
  $("#e-next").addEventListener("click", siguienteFlash);
  $("#e-criticas").addEventListener("change", siguienteFlash);

  // ───────── fuentes ─────────
  function pintarEstudios() {
    var cont = $("#estudios");
    ESTUDIOS.forEach(function (e) {
      var n = PREGUNTAS.filter(function (p) { return p.estudios.indexOf(e.id) !== -1; }).length;
      cont.appendChild(el("div", { class: "card estudio" },
        "<span class='estado " + e.estado + "'>" + (e.estado === "cargado" ? "Cargado" : "Pendiente") + "</span>" +
        "<div><h3>" + esc(e.nombre) + "</h3><div class='muted small'>" + esc(e.documento) + " · " + esc(e.fecha) +
        (n ? " · " + n + (n === 1 ? " pregunta" : " preguntas") : "") + "</div></div>"));
    });
  }

  // ───────── enlaces directos (#id) ─────────
  function irAHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var p = PREGUNTAS.filter(function (x) { return x.id === id; })[0];
    if (!p) return;
    estado = { texto: "", tema: "", estudio: "", criticas: false };
    $("#q").value = ""; selEstudio.value = ""; $("#f-criticas").checked = false;
    mostrarVista("preguntas");
    render();
    var d = document.getElementById(id);
    if (d) { d.open = true; d.scrollIntoView({ block: "start" }); }
  }
  window.addEventListener("hashchange", irAHash);

  render();
  pintarKpis();
  grafico($("#chart-cap"), "capitalizado", 2025, 2034);
  grafico($("#chart-cor"), "corriente", 2026, 2040);
  pintarEstudios();
  irAHash();
})();
