// Gráficos del tablero: financiamiento de las décimas pensiones y balances por año del IVM.
// SVG hecho a mano, sin librerías, para que funcione también abierto desde el disco.
(function () {
  "use strict";

  var AZUL = "#1b4f80", CELESTE = "#56a8c6", NARANJA = "#d97706", ROJO = "#b4432f", GRIS = "#5b6675";

  function num(v, dec) {
    return v.toLocaleString("es-EC", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }
  function pct(v) { return num(v * 100, 1) + "%"; }
  function txt(x, y, s, o) {
    o = o || {};
    return "<text x='" + x.toFixed(1) + "' y='" + y.toFixed(1) + "' text-anchor='" + (o.a || "middle") + "' font-size='" + (o.fs || 12) +
      "' font-weight='" + (o.fw || 400) + "' fill='" + (o.c || GRIS) + "'" + (o.halo ? " paint-order='stroke' stroke='#fff' stroke-width='3.5'" : "") + ">" + s + "</text>";
  }
  function ticks(min, max, n) {
    var paso = Math.pow(10, Math.floor(Math.log10((max - min) / (n || 5))));
    [1, 2, 2.5, 5, 10].some(function (f) { if ((max - min) / (paso * f) <= (n || 5) + 1) { paso *= f; return true; } return false; });
    var out = [];
    for (var v = Math.ceil(min / paso) * paso; v <= max + 1e-9; v += paso) out.push(Math.round(v * 1e6) / 1e6 || 0);
    return out;
  }
  // Marco común: escala de bandas para X, cuadrícula, zona proyectada y años.
  function marco(o) {
    var W = o.W || 900, H = o.H || 420, m = o.m || { l: 64, r: 24, t: 40, b: 40 };
    var n = o.xs.length, bw = (W - m.l - m.r) / n;
    var X = function (k) { return m.l + bw * (k + 0.5); };
    var Y = function (v) { return m.t + (H - m.t - m.b) * (o.max - v) / (o.max - o.min); };
    var s = "<svg viewBox='0 0 " + W + " " + H + "' role='img' aria-label='" + (o.titulo || "Gráfico") + "'>";
    var kp = o.xs.indexOf(o.inicioProy);
    if (kp > 0) {
      var xp = m.l + bw * kp;
      s += "<rect x='" + xp + "' y='" + (m.t - 26) + "' width='" + (W - m.r - xp) + "' height='" + (H - m.b - m.t + 26) + "' fill='#f3f5f9'/>";
      s += "<line x1='" + xp + "' x2='" + xp + "' y1='" + (m.t - 26) + "' y2='" + (H - m.b) + "' stroke='#9aa3ae' stroke-dasharray='4 4'/>";
      s += txt((m.l + xp) / 2, m.t - 10, "HISTÓRICO", { fs: 11, c: "#3b4656" });
      s += txt((xp + W - m.r) / 2, m.t - 10, "PROYECTADO", { fs: 11, c: "#3b4656" });
    }
    if (!o.sinGrilla) ticks(o.min, o.max, o.nt).forEach(function (v) {
      s += "<line x1='" + m.l + "' x2='" + (W - m.r) + "' y1='" + Y(v) + "' y2='" + Y(v) + "' stroke='" + (v === 0 ? "#1b2430" : "#e1e5eb") + "'/>";
      s += txt(m.l - 8, Y(v) + 4, o.fmtEje ? o.fmtEje(v) : num(v), { a: "end" });
    });
    var cada = n > 16 ? Math.ceil(n / 14) : 1;
    o.xs.forEach(function (a, k) {
      if ((n - 1 - k) % cada) return;
      s += txt(X(k), H - m.b + 18, a, { c: "#3b4656" });
    });
    return { s: s, X: X, Y: Y, bw: bw, m: m, W: W, H: H, n: n, cada: cada };
  }
  function ruta(xs, ys, X, Y) {
    return ys.map(function (v, k) { return (k ? "L" : "M") + X(k).toFixed(1) + "," + Y(v).toFixed(1); }).join(" ");
  }
  function puntos(ys, X, Y, color, xs, nombre) {
    return ys.map(function (v, k) {
      return "<circle cx='" + X(k).toFixed(1) + "' cy='" + Y(v).toFixed(1) + "' r='" + (ys.length > 16 ? 3 : 4.5) + "' fill='" + color + "'>" + (nombre ? "<title>" + xs[k] + " · " + nombre + ": " + num(v, 1) + "</title>" : "") + "</circle>";
    }).join("");
  }
  function leyenda(items) {
    return "<div class='leyenda'>" + items.map(function (i) {
      return "<span><i style='background:" + i[1] + (i[2] ? ";height:4px;border-radius:2px" : "") + "'></i>" + i[0] + "</span>";
    }).join("") + "</div>";
  }
  function tabla(cab, filas) {
    return "<details class='tabla-datos'><summary>Ver tabla de valores</summary><div class='tabla-scroll'><table><tr>" +
      cab.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>" +
      filas.map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") +
      "</table></div></details>";
  }

  // ───────── Décimas pensiones ─────────
  var D = window.DECIMAS;
  function datosDecimas(desde, hasta) {
    var r = { xs: [], a05: [], a2060: [], ing: [], gasto: [] };
    D.anios.forEach(function (a, i) {
      if (a < desde || a > hasta) return;
      var base = (D.aporteJubilados[i] || 0) + (D.aporte05[i] || 0);
      r.xs.push(a); r.a05.push(base); r.a2060.push(D.aporte2060[i] || 0);
      r.ing.push(base + (D.aporte2060[i] || 0)); r.gasto.push(D.gasto[i]);
    });
    r.brecha = r.ing.map(function (v, k) { return v - r.gasto[k]; });
    return r;
  }

  function graficoCobertura(cont, d) {
    // Panel superior: gasto (línea). Panel inferior: cobertura (barras apiladas).
    var W = 900, H = 520, top = { t: 56, h: 130 }, gmin = 0, gmax = Math.max.apply(null, d.gasto) * 1.12;
    var f = marco({ xs: d.xs, min: 0, max: 1.1, W: W, H: H, m: { l: 64, r: 24, t: 230, b: 40 }, inicioProy: D.inicioProyeccion, fmtEje: function (v) { return num(v * 100) + "%"; }, nt: 5, titulo: "Cobertura del gasto" });
    var s = f.s.replace(/y='(\d+(\.\d+)?)' width='([\d.]+)' height='([\d.]+)' fill='#f3f5f9'/, function (m0, y, _, w, h) {
      return "y='" + (top.t - 26) + "' width='" + w + "' height='" + (Number(h) + Number(y) - top.t + 26) + "' fill='#f3f5f9'";
    }).replace(/y1='(\d+(\.\d+)?)' y2='([\d.]+)' stroke='#9aa3ae'/, "y1='" + (top.t - 26) + "' y2='$3' stroke='#9aa3ae'");
    s = s.replace(/(<text[^>]*>HISTÓRICO<\/text>)/, function (t) { return t.replace(/y='[\d.]+'/, "y='" + (top.t - 10) + "'"); })
         .replace(/(<text[^>]*>PROYECTADO<\/text>)/, function (t) { return t.replace(/y='[\d.]+'/, "y='" + (top.t - 10) + "'"); });
    var YG = function (v) { return top.t + 18 + (top.h - 18) * (gmax - v) / (gmax - gmin * 1); };
    var gmin2 = Math.min.apply(null, d.gasto) * 0.85;
    YG = function (v) { return top.t + 22 + (top.h - 22) * (gmax - v) / (gmax - gmin2); };
    s += txt(f.m.l - 8, top.t + 10, "Gasto (millones USD)", { a: "start", fs: 11, c: NARANJA, fw: 600 });
    var kp = d.xs.indexOf(D.inicioProyeccion);
    var hist = d.gasto.slice(0, kp < 0 ? d.gasto.length : kp + 1), proy = kp < 0 ? [] : d.gasto.slice(kp);
    s += "<path d='" + ruta(d.xs, hist, f.X, YG) + "' fill='none' stroke='" + NARANJA + "' stroke-width='3'/>";
    if (proy.length) s += "<path d='" + ruta(d.xs, proy, function (k) { return f.X(k + kp); }, YG) + "' fill='none' stroke='" + NARANJA + "' stroke-width='3' stroke-dasharray='9 6'/>";
    s += puntos(d.gasto, f.X, YG, NARANJA, d.xs, "Gasto (M USD)");
    d.gasto.forEach(function (v, k) { if (!((f.n - 1 - k) % f.cada)) s += txt(f.X(k), YG(v) - 10, num(v), { fs: 12, fw: 700, c: NARANJA, halo: true }); });
    s += "<line x1='" + f.m.l + "' x2='" + (W - f.m.r) + "' y1='" + f.Y(1) + "' y2='" + f.Y(1) + "' stroke='#9aa3ae' stroke-dasharray='5 5'/>";
    var bw = f.bw * 0.64;
    d.xs.forEach(function (a, k) {
      var c1 = d.a05[k] / d.gasto[k], c2 = d.a2060[k] / d.gasto[k], x = f.X(k) - bw / 2;
      s += "<rect x='" + x.toFixed(1) + "' y='" + f.Y(c1).toFixed(1) + "' width='" + bw.toFixed(1) + "' height='" + (f.Y(0) - f.Y(c1)).toFixed(1) + "' fill='" + AZUL + "'><title>" + a + " · Aporte 0,50 % (o 2,76 % de jubilados): " + pct(c1) + " del gasto</title></rect>";
      if (c2 > 0) s += "<rect x='" + x.toFixed(1) + "' y='" + f.Y(c1 + c2).toFixed(1) + "' width='" + bw.toFixed(1) + "' height='" + (f.Y(c1) - f.Y(c1 + c2)).toFixed(1) + "' fill='" + CELESTE + "'><title>" + a + " · Aporte 20,60 % décimos: " + pct(c2) + " del gasto</title></rect>";
      if ((f.n - 1 - k) % f.cada) return;
      s += txt(f.X(k), f.Y(c1 / 2) + 4, pct(c1), { fs: f.n > 12 ? 10 : 12, fw: 700, c: "#fff" });
      if (c2 > 0) s += txt(f.X(k), f.Y(c1 + c2) - 8, pct(c1 + c2), { fs: 13, fw: 800, c: "#1b2430" });
    });
    s += txt(f.m.l - 8, f.Y(1.1) - 8, "Cobertura (%)", { a: "start", fs: 11, c: "#3b4656", fw: 600 });
    s += "</svg>";
    s += leyenda([["Aporte 0,50 % (C.D. 609)" + (d.xs[0] < 2019 ? " / 2,76 % jubilados" : ""), AZUL], ["Aporte 20,60 % sobre décimos", CELESTE], ["Gasto (línea discontinua = proyectado)", NARANJA, 1]]);
    s += tabla(["Año", "Aporte 0,50 %", "Aporte 20,60 %", "Ingreso", "Gasto", "Cobertura"], d.xs.map(function (a, k) {
      return [a, num(d.a05[k], 2), d.a2060[k] ? num(d.a2060[k], 2) : "—", num(d.ing[k], 2), num(d.gasto[k], 2), pct(d.ing[k] / d.gasto[k])];
    }));
    cont.innerHTML = s;
  }

  // Ingreso frente a gasto con la brecha sombreada y una fila con la brecha de cada año.
  function graficoBrecha(cont, xs, ing, gasto, o) {
    var vals = ing.concat(gasto), max = Math.max.apply(null, vals) * 1.1, min = o.min != null ? o.min : -max * 0.07;
    var H = 470;
    var f = marco({ xs: xs, min: min, max: max, H: H, m: { l: 64, r: 24, t: 40, b: 92 }, inicioProy: o.inicioProy, titulo: o.titulo, fmtEje: o.fmtEje });
    var s = f.s;
    var area = ruta(xs, gasto, f.X, f.Y) + " " + ing.slice().reverse().map(function (v, j) { var k = ing.length - 1 - j; return "L" + f.X(k).toFixed(1) + "," + f.Y(v).toFixed(1); }).join(" ") + " Z";
    s += "<path d='" + area + "' fill='" + NARANJA + "' fill-opacity='.14'/>";
    // segmentos verticales que marcan la brecha de cada año
    xs.forEach(function (a, k) {
      s += "<line x1='" + f.X(k).toFixed(1) + "' x2='" + f.X(k).toFixed(1) + "' y1='" + f.Y(gasto[k]).toFixed(1) + "' y2='" + f.Y(ing[k]).toFixed(1) + "' stroke='" + ROJO + "' stroke-width='1.5' stroke-dasharray='2 3' opacity='.7'/>";
    });
    s += "<path d='" + ruta(xs, gasto, f.X, f.Y) + "' fill='none' stroke='" + NARANJA + "' stroke-width='3'/>";
    s += "<path d='" + ruta(xs, ing, f.X, f.Y) + "' fill='none' stroke='" + AZUL + "' stroke-width='3'/>";
    s += puntos(gasto, f.X, f.Y, NARANJA, xs, o.sinValores ? null : o.nGasto) + puntos(ing, f.X, f.Y, AZUL, xs, o.sinValores ? null : o.nIng);
    xs.forEach(function (a, k) {
      if (o.sinValores || (f.n - 1 - k) % f.cada) return;
      s += txt(f.X(k), f.Y(gasto[k]) - 11, o.fmt(gasto[k]), { fw: 700, c: NARANJA, halo: true });
      s += txt(f.X(k), f.Y(ing[k]) + 20, o.fmt(ing[k]), { fw: 700, c: AZUL, halo: true });
    });
    // fila de brecha
    if (!o.sinBrecha) {
    var yb = H - f.m.b + 48;
    s += "<rect x='" + (f.m.l) + "' y='" + (yb - 18) + "' width='" + (f.W - f.m.l - f.m.r) + "' height='30' rx='6' fill='#fbeeea'/>";
    s += txt(f.m.l - 8, yb + 2, "Brecha", { a: "end", fw: 700, c: ROJO, fs: 12 });
    xs.forEach(function (a, k) {
      if ((f.n - 1 - k) % f.cada) return;
      s += txt(f.X(k), yb + 2, o.fmtBrecha(o.brecha ? o.brecha[k] : ing[k] - gasto[k]), { fw: 700, c: ROJO, fs: f.n > 12 ? 11 : 12 });
    });
    }
    s += "</svg>";
    cont.innerHTML = s + leyenda([[o.nIng, AZUL, 1], [o.nGasto, NARANJA, 1], ["Brecha (gasto que no se cubre)", "rgba(217,119,6,.25)"]]) + (o.nota || "") + (o.tabla || "");
  }

  function graficoBarras(cont, xs, vals, o) {
    var min = Math.min.apply(null, vals.concat([0])) * 1.12, max = Math.max(0, Math.max.apply(null, vals)) * 1.12;
    var f = marco({ xs: xs, min: min, max: max || Math.abs(min) * 0.05, inicioProy: o.inicioProy, titulo: o.titulo });
    var s = f.s, bw = f.bw * 0.64, kp = xs.indexOf(o.inicioProy);
    vals.forEach(function (v, k) {
      var col = o.color ? o.color(v, k) : kp >= 0 && k >= kp ? CELESTE : AZUL, y0 = f.Y(0), y1 = f.Y(v);
      s += "<rect x='" + (f.X(k) - bw / 2).toFixed(1) + "' y='" + Math.min(y0, y1).toFixed(1) + "' width='" + bw.toFixed(1) + "' height='" + Math.abs(y1 - y0).toFixed(1) + "' fill='" + col + "'><title>" + xs[k] + ": " + num(v, 1) + " M USD</title></rect>";
      if (!((f.n - 1 - k) % f.cada)) s += txt(f.X(k), y1 + (v < 0 ? 18 : -8), o.fmt ? o.fmt(v) : num(v, 1), { fw: 700, c: "#1b2430", fs: f.n > 12 ? 11 : 12, halo: true });
    });
    s += "</svg>";
    cont.innerHTML = s + (o.leyenda || leyenda([["Histórico", AZUL], ["Proyectado", CELESTE]])) + (o.nota || "") + (o.tabla || "");
  }

  function pintarDecimas(desde, hasta, cs) {
    if (!D) return;
    cs = cs || { cob: document.getElementById("g-cobertura"), brecha: document.getElementById("g-ingreso-gasto"), insuf: document.getElementById("g-insuficiencia"), crec: document.getElementById("g-crecimiento") };
    var d = datosDecimas(desde, hasta);
    if (cs.cob) graficoCobertura(cs.cob, d);
    var kp = d.xs.indexOf(D.inicioProyeccion);
    if (cs.brecha) graficoBrecha(cs.brecha, d.xs, d.ing, d.gasto, {
      inicioProy: D.inicioProyeccion, titulo: "Ingreso y gasto", nIng: "Ingreso", nGasto: "Gasto",
      fmt: function (v) { return num(v); }, fmtBrecha: function (v) { return num(v); },
      nota: kp >= 0 ? "<p class='nota-graf'>Con el aporte de 20,60 % la brecha baja en 2027 a USD " + num(-d.brecha[kp], 1) + " millones, pero vuelve a crecer cada año: llega a USD " + num(-d.brecha[d.brecha.length - 1], 1) + " millones en " + d.xs[d.xs.length - 1] + ".</p>" : ""
    });
    if (cs.insuf) graficoBarras(cs.insuf, d.xs, d.brecha, { inicioProy: D.inicioProyeccion, titulo: "Insuficiencia anual de financiamiento",
      nota: "<p class='nota-graf'>Los valores negativos son el faltante de cada año: el gasto que los aportes no alcanzan a cubrir.</p>" });
    // Crecimiento relativo: índice con base en el primer año proyectado.
    var i0 = Math.max(0, kp), xs = d.xs.slice(i0), ii = d.ing.slice(i0).map(function (v) { return v / d.ing[i0] * 100; }), gi = d.gasto.slice(i0).map(function (v) { return v / d.gasto[i0] * 100; });
    var nAn = xs.length - 1, ci = ii[nAn] / 100, cg = gi[nAn] / 100;
    if (cs.crec) graficoBrecha(cs.crec, xs, ii, gi, {
      min: 95, inicioProy: null, titulo: "Crecimiento relativo", nIng: "Índice de ingreso", nGasto: "Índice de gasto",
      fmt: function (v) { return num(v, 1); }, sinBrecha: true,
      nota: "<p class='nota-graf'>Índice " + xs[0] + " = 100. Crecimiento acumulado del ingreso: " + num((ci - 1) * 100, 2) + " %; del gasto: " + num((cg - 1) * 100, 2) + " %. Tasa anual compuesta del ingreso: " + num((Math.pow(ci, 1 / nAn) - 1) * 100, 2) + " %; del gasto: " + num((Math.pow(cg, 1 / nAn) - 1) * 100, 2) + " %. El gasto crece casi el doble de rápido que el ingreso, por eso la brecha se abre cada año.</p>"
    });
  }

  // ───────── Balances por año del IVM ─────────
  var S = window.SERIES;
  function pintarBalances(esc, desde, hasta, cont) {
    if (!S || !S[esc].beneficios) return;
    var x = S[esc], xs = [], ing = [], egr = [], idx = [];
    S.anios.forEach(function (a, i) { if (a >= desde && a <= hasta) { xs.push(a); idx.push(i); } });
    idx.forEach(function (i) { ing.push(x.aportes[i] + x.estatal[i] + x.excedente[i]); egr.push(x.beneficios[i] + x.admin[i]); });
    var miles = function (v) { return num(v / 1000, 1); };
    var cor = idx.map(function (i) { return x.corriente[i]; });
    graficoBrecha(cont || document.getElementById("g-ivm-brecha"), xs, ing, egr, {
      sinValores: true, brecha: cor,
      titulo: "Ingresos y egresos del IVM", nIng: "Ingresos (aportes + Estado + excedente adm.)", nGasto: "Egresos (pensiones + gasto adm.)",
      fmt: miles, fmtBrecha: miles, fmtEje: function (v) { return num(v / 1000); },
      nota: "<p class='nota-graf'>Miles de millones de USD. La fila de brecha es el balance corriente de cada año, tal como aparece en las tablas 3.2 y 3.4 del informe: pasa de USD " + num(-cor[0], 2) + " millones en " + xs[0] + " a USD " + num(-cor[cor.length - 1], 2) + " millones en " + xs[xs.length - 1] + ". Los valores de cada componente están en la tabla.</p>"
    });
    if (cont) return;
    var cab = ["Año", "Aportes", "Aporte estatal", "Excedente gasto adm.", "Beneficios", "Gasto adm.", "Balance corriente", "Balance capitalizado"];
    var filas = [];
    S.anios.forEach(function (a, i) {
      if (a < desde || a > hasta) return;
      filas.push([a, num(x.aportes[i], 2), num(x.estatal[i], 2), num(x.excedente[i], 2), num(x.beneficios[i], 2), num(x.admin[i], 2),
        "<span class='" + (x.corriente[i] < 0 ? "neg" : "") + "'>" + num(x.corriente[i], 2) + "</span>", "<span class='" + (x.capitalizado[i] < 0 ? "neg" : "") + "'>" + num(x.capitalizado[i], 2) + "</span>"]);
    });
    document.getElementById("t-balances").innerHTML = "<div class='tabla-scroll'><table class='tabla-bal'><tr>" + cab.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>" +
      filas.map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div>";
  }

  // Botones de selección (rango de años y escenario).
  function grupo(id, fn) {
    var g = document.getElementById(id);
    if (!g) return;
    g.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      [].forEach.call(g.querySelectorAll("button"), function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", x === b); });
      fn(b.dataset);
    });
  }
  var rangoDec = { desde: 2022, hasta: 2031 }, bal = { esc: "base", desde: 2026, hasta: 2064 };
  grupo("sel-decimas", function (d) { rangoDec = { desde: +d.desde, hasta: +d.hasta }; pintarDecimas(rangoDec.desde, rangoDec.hasta); });
  grupo("sel-esc", function (d) { bal.esc = d.esc; pintarBalances(bal.esc, bal.desde, bal.hasta); });
  grupo("sel-bal", function (d) { bal.desde = +d.desde; bal.hasta = +d.hasta; pintarBalances(bal.esc, bal.desde, bal.hasta); });
  pintarDecimas(rangoDec.desde, rangoDec.hasta);
  pintarBalances(bal.esc, bal.desde, bal.hasta);
  window.GRAFICOS = { decimas: pintarDecimas, balances: pintarBalances, barras: graficoBarras };
})();

// Índice del tablero: desplazamiento suave sin cambiar el hash (el hash se usa para enlazar preguntas).
(function () {
  var ind = document.querySelector(".indice");
  if (!ind) return;
  ind.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();
    var t = document.querySelector(a.getAttribute("href"));
    if (t) t.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();

// Descarga de tablas: agrega un botón a cada tabla de datos y genera un CSV que Excel en español abre bien
// (separador «;», números con coma decimal y codificación UTF-8 con BOM).
(function () {
  function nombre(tabla) {
    var h = null;
    for (var n = tabla.parentElement; n && !h; n = n.parentElement) h = n.querySelector("h4, .bloque-t, h3, .q, summary");
    var base = (h ? h.textContent : "tabla").replace(/^\d+\s*/, "").trim();
    return base.normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^\w]+/g, "_").replace(/^_|_$/g, "").slice(0, 60).toLowerCase() || "tabla";
  }
  function csv(tabla) {
    return [].map.call(tabla.rows, function (tr) {
      return [].map.call(tr.cells, function (td) {
        var t = td.textContent.replace(/\s+/g, " ").trim().replace(/^−/, "-");
        return /[;"\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t;
      }).join(";");
    }).join("\r\n");
  }
  function descargar(tabla) {
    var blob = new Blob(["\ufeff" + csv(tabla)], { type: "text/csv;charset=utf-8" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = nombre(tabla) + ".csv";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }
  function agregar() {
    [].forEach.call(document.querySelectorAll(".tabla-datos table, #t-balances table, .tabla-seguros, .detalle table"), function (t) {
      if (t.dataset.dl) return;
      t.dataset.dl = "1";
      var b = document.createElement("button");
      b.type = "button"; b.className = "btn-dl";
      b.innerHTML = "<svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true'><path d='M12 3v12M7 10l5 5 5-5M5 21h14'/></svg> Descargar tabla (Excel)";
      b.addEventListener("click", function (e) { e.preventDefault(); e.stopPropagation(); descargar(t); });
      var ancla = t.closest(".tabla-scroll") || t;
      ancla.parentNode.insertBefore(b, ancla);
    });
  }
  agregar();
  var pend = null;
  new MutationObserver(function () { if (!pend) pend = setTimeout(function () { pend = null; agregar(); }, 50); })
    .observe(document.body, { childList: true, subtree: true });
})();

// ───────── Gráficos dentro de las preguntas ─────────
(function () {
  var VERDE = "#1d8a5a", ROJO = "#b4432f";
  var colorSigno = function (v) { return v < 0 ? ROJO : VERDE; };
  var M = function (v) { return (v < 0 ? "−" : "+") + Math.abs(v).toLocaleString("es-EC", { minimumFractionDigits: 0, maximumFractionDigits: 0 }); };
  var leyendaSigno = "<div class='leyenda'><span><i style='background:" + ROJO + "'></i>Déficit</span><span><i style='background:" + VERDE + "'></i>Superávit</span></div>";
  function tablaSimple(cab, filas) {
    return "<details class='tabla-datos'><summary>Ver tabla de valores</summary><div class='tabla-scroll'><table><tr>" + cab.map(function (c) { return "<th>" + c + "</th>"; }).join("") + "</tr>" +
      filas.map(function (f) { return "<tr>" + f.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</table></div></details>";
  }
  function escenarios(cont, nombres, vals, unidad, nota) {
    window.GRAFICOS.barras(cont, nombres, vals, { color: colorSigno, fmt: M, leyenda: leyendaSigno,
      nota: nota ? "<p class='nota-graf'>" + nota + "</p>" : "",
      tabla: tablaSimple(["Escenario", unidad], nombres.map(function (n, i) { return [n, vals[i].toLocaleString("es-EC", { minimumFractionDigits: 2, maximumFractionDigits: 2 })]; })) });
  }
  var R = {
    "cap": ["Reservas del IVM (balance capitalizado, millones de USD)", function (c) { window.graficoSeries(c, "capitalizado", 2025, 2034); }],
    "cor": ["Déficit anual del IVM (balance corriente, millones de USD)", function (c) { window.graficoSeries(c, "corriente", 2026, 2040); }],
    "ivm-brecha": ["Ingresos frente a egresos del IVM sin reforma (miles de millones de USD)", function (c) { window.GRAFICOS.balances("base", 2026, 2064, c); }],
    "decimas-brecha": ["Décimas pensiones: ingreso y gasto (millones de USD)", function (c) { window.GRAFICOS.decimas(2022, 2031, { brecha: c }); }],
    "decimas-insuf": ["Décimas pensiones: insuficiencia anual (millones de USD)", function (c) { window.GRAFICOS.decimas(2022, 2031, { insuf: c }); }],
    "decimas-cob": ["Décimas pensiones: cobertura del gasto", function (c) { window.GRAFICOS.decimas(2022, 2031, { cob: c }); }],
    "decimas-crec": ["Décimas pensiones: crecimiento relativo del ingreso y del gasto", function (c) { window.GRAFICOS.decimas(2022, 2031, { crec: c }); }],
    "ivm24-esc": ["IVM, valuación 2024: balance actuarial por escenario (millones de USD, 2025–2064)", function (c) {
      escenarios(c, ["Optimista", "Base", "Pesimista", "Legal", "Reforma integral", "Reforma urgente", "Comisión 2023"],
        [-109377.78, -168543.90, -250351.96, -110951.98, 12399.40, -29092.22, -26657.06], "Millones de USD",
        "Solo la reforma integral deja al fondo con superávit hasta 2064.");
    }],
    "ivm24-soporte": ["IVM: afiliados activos por cada pensionista (tasa de soporte)", function (c) {
      window.GRAFICOS.barras(c, ["2012", "2021", "2024", "2064"], [9.00, 4.82, 4.31, 1.11], {
        color: function (v) { return v < 3 ? ROJO : "#1b4f80"; }, fmt: function (v) { return v.toLocaleString("es-EC", { minimumFractionDigits: 2 }); },
        leyenda: "<div class='leyenda'><span><i style='background:#1b4f80'></i>Sobre el umbral crítico (3)</span><span><i style='background:" + ROJO + "'></i>Bajo el umbral crítico</span></div>",
        nota: "<p class='nota-graf'>Por debajo de 2 hacia 2045. El umbral crítico es 3 afiliados por pensionista.</p>",
        tabla: tablaSimple(["Año", "Tasa de soporte"], [["2012", "9,00"], ["2021", "4,82"], ["2024", "4,31"], ["2045", "menos de 2"], ["2064", "1,11"]]) });
    }],
    "sal24-esc": ["Seguro de Salud, valuación 2024: balance a 2034 por escenario (millones de USD)", function (c) {
      escenarios(c, ["Legal", "Alternativo", "Base", "Pesimista", "Reforma integral"], [11774.42, -320.85, -8428.23, -8714.23, 292.24], "Millones de USD",
        "El escenario legal supone que el Estado paga el 100 % de sus obligaciones; el base, que no paga.");
    }],
    "ssc24-esc": ["Seguro Social Campesino, valuación 2024: balance por escenario (millones de USD, 2024–2044)", function (c) {
      escenarios(c, ["Optimista", "Base", "Pesimista", "Legal", "Reforma integral", "Reforma urgente"], [-119.79, -1744.78, -3066.92, -1404.69, 873.25, 826.77], "Millones de USD");
    }],
    "ces24-esc": ["Cesantía, valuación 2024: superávit actuarial por escenario (millones de USD, 2025–2064)", function (c) {
      escenarios(c, ["Legal", "Pesimista", "Optimista", "Reforma integral", "Reforma urgente"], [5643.13, 4387.60, 6795.22, 12902.80, 7035.10], "Millones de USD");
    }],
    "rtr24-esc": ["Riesgos del Trabajo, valuación 2024: superávit actuarial por escenario (millones de USD, 2025–2064)", function (c) {
      escenarios(c, ["Legal", "Base", "Pesimista", "Reforma integral", "Reforma urgente"], [3612.10, 3394.80, 2978.59, 2682.05, 2195.83], "Millones de USD");
    }],
    "des24-esc": ["Desempleo, valuación 2024: superávit actuarial por escenario (millones de USD, 2025–2064)", function (c) {
      escenarios(c, ["Legal", "Reforma integral", "Reforma urgente"], [4232.37, 2008.95, 2205.37], "Millones de USD");
    }]
  };
  function pintar(raiz) {
    [].forEach.call((raiz || document).querySelectorAll(".graf-preg:not([data-ok])"), function (g) {
      var d = g.closest("details");
      if (d && !d.open) return;
      var r = R[g.dataset.g];
      g.dataset.ok = "1";
      if (!r) { g.remove(); return; }
      g.innerHTML = "<h5>" + r[0] + "</h5><div class='chart'></div>";
      r[1](g.querySelector(".chart"));
    });
  }
  document.addEventListener("toggle", function (e) { if (e.target.open) pintar(e.target); }, true);
  pintar();
  var pend = null;
  new MutationObserver(function () { if (!pend) pend = setTimeout(function () { pend = null; pintar(); }, 60); })
    .observe(document.getElementById("list") || document.body, { childList: true, subtree: true });
  window.addEventListener("beforeprint", function () { pintar(); });
})();
