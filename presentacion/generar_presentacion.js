const pptxgen = require('pptxgenjs');
const fs = require('fs');
const { applyTheme } = require('/root/.claude/skills/synced/ab2b5a76-d2bd-42bb-a3ad-2496f7038b9f_69fe5d61-8b0b-4757-9577-ee839218629b/pptx/scripts/apply_theme.js');
const THEME = { name: 'Bruno Studio', headFontFace: 'Baloo 2', bodyFontFace: 'Nunito',
  colors: { dk1:'3A2517', lt1:'FFFFFF', dk2:'7A6556', lt2:'FFF6E6', accent1:'A0673F', accent2:'5DBB7A', accent3:'FFC93C', accent4:'63C3EE', accent5:'F59E80', accent6:'6E4128', hlink:'A0673F', folHlink:'6E4128' } };
const K = { crema:'FFF6E6', blanco:'FFFFFF', arena:'F6E3C4', linea:'EED9BA', tinta:'3A2517', suave:'7A6556', marron:'A0673F', marronO:'6E4128', verde:'5DBB7A', amarillo:'FFC93C', celeste:'63C3EE', mejilla:'F59E80', sverde:'DDF3E3', samar:'FFF0C2', sceles:'DCF1FB', smarron:'EBD7C6' };
const img = n => 'image/png;base64,' + fs.readFileSync('img/' + n + '.png').toString('base64');
const pres = new pptxgen(); pres.layout = 'LAYOUT_16x9'; pres.title = 'BRUNO STUDIO — Centro de operaciones'; pres.author = 'Bruno Studio';
pres.theme = { headFontFace: 'Baloo 2', bodyFontFace: 'Nunito' };
const H = 'Baloo 2', B = 'Nunito';
pres.defineSlideMaster({ title: 'CONTENIDO', background: { color: K.crema },
  objects: [ { placeholder: { options: { name: 'title', type: 'title', x: 1.2, y: 0.32, w: 8.3, h: 0.62, fontFace: H, fontSize: 28, bold: true, color: K.tinta, margin: 0, valign: 'middle', align: 'left' }, text: '' } },
             { placeholder: { options: { name: 'sub', type: 'body', x: 1.2, y: 0.92, w: 8.3, h: 0.36, fontFace: B, fontSize: 12, color: K.suave, margin: 0, valign: 'top', align: 'left' }, text: '' } } ],
  slideNumber: { x: 9.2, y: 5.22, w: 0.4, h: 0.25, fontFace: B, fontSize: 9, color: K.suave } });
pres.defineSlideMaster({ title: 'PORTADA', background: { color: K.celeste } });
pres.defineSlideMaster({ title: 'CIERRE', background: { color: K.marron } });

// helpers ---------------------------------------------------------------
const card = (s, x, y, w, h, fill, o = {}) => s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x, y, w, h, rectRadius: o.r ?? 0.16, fill: { color: fill }, line: o.line ? { color: o.line, width: o.lw || 1.25, dashType: o.dash || 'solid' } : { type: 'none' }, objectName: o.name });
const T = (s, text, x, y, w, h, o = {}) => s.addText(text, { x, y, w, h, isTextBox: true, margin: 0, fontFace: o.font || B, fontSize: o.size || 14, bold: !!o.bold, color: o.color || K.tinta, align: o.align || 'left', valign: o.valign || 'top', charSpacing: o.cs, lineSpacingMultiple: o.lsm, fit: 'none', objectName: o.name, paraSpaceAfter: o.psa });
const chipW = (t, size = 9) => t.length * size * 0.0098 + 0.32;
const chip = (s, t, x, y, fill, color = K.tinta, size = 9) => { const w = chipW(t.toUpperCase(), size); card(s, x, y, w, 0.3, fill, { r: 0.15 }); T(s, t.toUpperCase(), x, y, w, 0.3, { size, bold: true, color, align: 'center', valign: 'middle', cs: 1 }); return w; };
const dot = (s, x, y, d, fill, line) => s.addShape(pres.shapes.OVAL, { x, y, w: d, h: d, fill: { color: fill }, line: line ? { color: line, width: 2.5 } : { type: 'none' } });
const head = (s, num, title, sub, section) => {
  const sl = s; dot(sl, 0.5, 0.34, 0.58, K.marron); T(sl, num, 0.5, 0.34, 0.58, 0.58, { font: H, size: 18, bold: true, color: K.blanco, align: 'center', valign: 'middle' });
  sl.addText(title, { placeholder: 'title' }); if (sub) sl.addText(sub, { placeholder: 'sub' }); };
const slide = (section, num, title, sub) => { const s = pres.addSlide({ masterName: 'CONTENIDO', sectionTitle: section }); head(s, num, title, sub); return s; };
const label = (s, t, x, y, w = 4) => T(s, t.toUpperCase(), x, y, w, 0.22, { size: 9, bold: true, color: K.marron, cs: 1.2 });
const kpi = (s, x, y, w, h, lab, val, note, dc, o = {}) => { card(s, x, y, w, h, o.fill || K.blanco, { line: o.fill ? null : K.linea });
  dot(s, x + 0.2, y + 0.22, 0.12, dc); T(s, lab.toUpperCase(), x + 0.38, y + 0.17, w - 0.5, 0.22, { size: 9, bold: true, color: K.suave, cs: 1 });
  T(s, val, x + 0.2, y + 0.42, w - 0.35, 0.62, { font: H, size: o.vs || 30, bold: true, color: K.tinta, valign: 'middle' });
  T(s, note, x + 0.2, y + h - 0.48, w - 0.35, 0.4, { size: 10.5, color: K.suave }); };
const bar = (s, x, y, w, lab, val, frac, col) => { T(s, lab, x, y, w * 0.62, 0.26, { size: 11, bold: true }); T(s, val, x + w * 0.55, y, w * 0.45, 0.26, { size: 11, bold: true, color: K.suave, align: 'right' });
  card(s, x, y + 0.3, w, 0.13, K.arena, { r: 0.065 }); card(s, x, y + 0.3, Math.max(0.13, w * frac), 0.13, col, { r: 0.065 }); };

// 1 · PORTADA ------------------------------------------------------------
pres.addSection({ title: 'Portada' });
{ const s = pres.addSlide({ masterName: 'PORTADA', sectionTitle: 'Portada' });
  dot(s, 6.0, 0.55, 3.6, K.amarillo); s.addShape(pres.shapes.OVAL, { x: 4.9, y: 4.55, w: 6.2, h: 2.6, fill: { color: K.verde }, line: { type: 'none' } });
  s.addImage({ data: img('body'), x: 6.55, y: 0.75, w: 2.7, h: 3.6, altText: 'Bruno, el osito de la marca, de cuerpo entero con su bufanda verde' });
  const w0 = chip(s, 'Plan estratégico y creativo · 2026–2027', 0.6, 0.7, K.blanco);
  T(s, 'BRUNO\nSTUDIO', 0.6, 1.15, 5.2, 2.1, { font: H, size: 66, bold: true, color: K.blanco, lsm: 0.82 });
  T(s, 'El centro de operaciones de nuestra productora infantil: identidad, producción, metas y números en un solo lugar.', 0.6, 3.35, 4.9, 0.8, { size: 15, bold: true, color: K.tinta });
  let x = 0.6; for (const [t, f] of [['3 a 8 años', K.blanco], ['YouTube · TikTok · Instagram', K.samar], ['2 socios · 50/50', K.blanco]]) x += chip(s, t, x, 4.45, f) + 0.12; }

// 2 · MAPA ---------------------------------------------------------------
pres.addSection({ title: 'Mapa del plan' });
{ const s = pres.addSlide({ masterName: 'CONTENIDO', sectionTitle: 'Mapa del plan' });
  s.addImage({ data: img('head'), x: 0.46, y: 0.28, w: 0.66, h: 0.66, altText: 'Cara de Bruno' });
  s.addText('El plan en 7 bloques', { placeholder: 'title' }); s.addText('Cada bloque tiene sus slides. Todo es editable.', { placeholder: 'sub' });
  const items = [['01', 'Identidad', 'Personaje, colores, logos y redes', K.samar], ['02', 'Situación', 'De dónde partimos y adónde vamos', K.sverde], ['03', 'Monetización', 'Dos caminos al Programa de Socios', K.sceles], ['04', 'Producción', 'Qué, cuándo y con qué herramientas', K.smarron],
                 ['05', 'Universo', 'Diez categorías de historias', K.samar], ['06', 'Metas', '90 días y resultados reales', K.sverde], ['07', 'Rentabilidad', 'Simulación, niveles y 50/50', K.sceles]];
  items.forEach(([n, t, d, f], i) => { const row = i < 4 ? 0 : 1, col = i < 4 ? i : i - 4; const w = 2.1, gap = 0.2; const x0 = row ? 0.5 + (w + gap) / 2 : 0.5;
    const x = x0 + col * (w + gap), y = 1.55 + row * 1.85; card(s, x, y, w, 1.6, f);
    dot(s, x + 0.2, y + 0.2, 0.5, K.marron); T(s, n, x + 0.2, y + 0.2, 0.5, 0.5, { font: H, size: 15, bold: true, color: K.blanco, align: 'center', valign: 'middle' });
    T(s, t, x + 0.2, y + 0.8, w - 0.35, 0.34, { font: H, size: 15, bold: true }); T(s, d, x + 0.2, y + 1.12, w - 0.35, 0.4, { size: 10.5, color: K.suave }); }); }

// 01 · IDENTIDAD -----------------------------------------------------------
pres.addSection({ title: '01 · Identidad' });
{ const s = slide('01 · Identidad', '01', 'Conocé a Bruno', 'Un oso curioso, divertido y aventurero que descubre el mundo en pequeñas historias.');
  card(s, 0.5, 1.45, 3.4, 3.75, K.samar, { name: 'marco' }); // marco (tapado abajo)
  s.addShape(pres.shapes.OVAL, { x: 0.7, y: 4.25, w: 3.0, h: 0.8, fill: { color: K.sverde }, line: { type: 'none' } });
  s.addImage({ data: img('body'), x: 1.08, y: 1.6, w: 2.25, h: 3.0, altText: 'Bruno de cuerpo entero' });
  T(s, 'Bruno, el osito curioso', 4.2, 1.45, 5.3, 0.45, { font: H, size: 22, bold: true });
  T(s, 'Propuesta 2D de referencia para el modelado 3D estilizado: formas redondas, cabeza grande y bufanda verde como rasgo fijo.', 4.2, 1.92, 5.3, 0.62, { size: 13, color: K.suave });
  label(s, 'Personalidad', 4.2, 2.65); let x = 4.2; for (const p of ['Curioso', 'Inocente', 'Gracioso', 'Creativo', 'Cariñoso']) x += chip(s, p, x, 2.92, K.blanco) + 0.1;
  const kw = 1.68; [['Público', '3–8', 'años · contenido para su edad', K.amarillo], ['Formato', '3D', 'animación estilizada', K.celeste], ['Tono', '100%', 'original y seguro', K.verde]].forEach(([a, b, c, d], i) => kpi(s, 4.2 + i * (kw + 0.13), 3.45, kw, 1.75, a, b, c, d)); }
{ const s = slide('01 · Identidad', '01', 'Paleta y tipografías', 'Colores cálidos y alegres, letras redondas y amigables.');
  const sw = [['Marrón Bruno', 'A0673F'], ['Crema', 'F6E3C4'], ['Verde hoja', '5DBB7A'], ['Amarillo sol', 'FFC93C'], ['Celeste cielo', '63C3EE'], ['Tinta', '3A2517']];
  const w = 1.36, g = 0.13; sw.forEach(([n, h], i) => { const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 1.45, h, { line: h === 'F6E3C4' ? K.linea : null }); T(s, n, x, 3.0, w, 0.28, { size: 12, bold: true }); T(s, '#' + h, x, 3.27, w, 0.25, { size: 10.5, color: K.suave }); });
  card(s, 0.5, 3.75, 4.4, 1.45, K.blanco, { line: K.linea }); T(s, 'Aa', 0.72, 3.82, 1.4, 1.2, { font: H, size: 60, bold: true, color: K.marron, valign: 'middle' }); T(s, 'Baloo 2', 2.15, 4.05, 2.6, 0.38, { font: H, size: 20, bold: true }); T(s, 'Títulos, logos y números grandes', 2.15, 4.45, 2.6, 0.5, { size: 12, color: K.suave });
  card(s, 5.1, 3.75, 4.4, 1.45, K.blanco, { line: K.linea }); T(s, 'Aa', 5.32, 3.82, 1.4, 1.2, { font: B, size: 60, bold: true, color: K.marron, valign: 'middle' }); T(s, 'Nunito', 6.75, 4.05, 2.6, 0.38, { font: B, size: 20, bold: true }); T(s, 'Textos, subtítulos y etiquetas', 6.75, 4.45, 2.6, 0.5, { size: 12, color: K.suave }); }
{ const s = slide('01 · Identidad', '01', 'Tres propuestas de logo', 'Elegimos una (o combinamos) antes de diseñar el banner definitivo.');
  const w = 2.9, g = 0.2; const cards = [['A · Logotipo', 'Minúsculas redondas y un sol amarillo sobre la “o”.', K.samar], ['B · Isotipo + logotipo', 'La cara de Bruno: créditos, miniaturas y merch.', K.sceles], ['C · Avatar de perfil', 'Se lee bien a 40 px en las tres redes.', K.sverde]];
  cards.forEach(([t, d, f], i) => { const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 3.75, f); card(s, x + 0.2, 1.65, w - 0.4, 2.0, K.blanco);
    T(s, t, x + 0.25, 3.85, w - 0.5, 0.38, { font: H, size: 16, bold: true }); T(s, d, x + 0.25, 4.25, w - 0.5, 0.75, { size: 12, color: K.suave }); });
  T(s, 'bruno', 0.75, 1.95, 2.4, 1.2, { font: H, size: 54, bold: true, color: K.marron, align: 'center', valign: 'middle' }); dot(s, 2.62, 2.03, 0.2, K.amarillo);
  s.addImage({ data: img('head'), x: 3.75, y: 2.05, w: 1.0, h: 1.0, altText: 'Isotipo: cara de Bruno' }); T(s, 'bruno', 4.8, 2.0, 1.5, 0.75, { font: H, size: 32, bold: true, color: K.marronO, valign: 'middle' }); T(s, 'STUDIO', 4.85, 2.7, 1.4, 0.3, { size: 11, bold: true, color: K.marron, cs: 4 });
  dot(s, 7.4, 1.8, 1.7, K.amarillo, K.blanco); s.addImage({ data: img('head'), x: 7.6, y: 2.0, w: 1.3, h: 1.3, altText: 'Avatar: cara de Bruno en círculo amarillo' }); }
{ const s = slide('01 · Identidad', '01', 'La identidad en las redes', 'Banner de YouTube con zona segura, y perfiles de TikTok e Instagram.');
  // banner 2560x1440 a escala
  const bx = 0.5, by = 1.45, bw = 5.4, bh = 3.04; card(s, bx, by, bw, bh, K.celeste, { r: 0.12, name: 'Banner YouTube' });
  dot(s, bx + 3.9, by - 0.35, 1.8, K.amarillo); s.addShape(pres.shapes.OVAL, { x: bx - 0.6, y: by + 2.3, w: 4.2, h: 1.6, fill: { color: K.sverde }, line: { type: 'none' } }); s.addShape(pres.shapes.OVAL, { x: bx + 2.2, y: by + 2.45, w: 3.6, h: 1.6, fill: { color: K.verde }, line: { type: 'none' } });
  // tapar lo que sobresale del banner
  s.addShape(pres.shapes.RECTANGLE, { x: bx - 0.7, y: by + bh, w: bw + 1.6, h: 1.2, fill: { color: K.crema }, line: { type: 'none' } }); s.addShape(pres.shapes.RECTANGLE, { x: bx + bw, y: by - 0.5, w: 1.0, h: bh + 0.6, fill: { color: K.crema }, line: { type: 'none' } }); s.addShape(pres.shapes.RECTANGLE, { x: bx, y: by - 0.5, w: bw + 0.3, h: 0.5, fill: { color: K.crema }, line: { type: 'none' } });
  const sw = bw * 1546 / 2560, sh = bh * 423 / 1440, sx = bx + (bw - sw) / 2, sy = by + (bh - sh) / 2;
  s.addShape(pres.shapes.ROUNDED_RECTANGLE, { x: sx, y: sy, w: sw, h: sh, rectRadius: 0.06, fill: { type: 'none' }, line: { color: K.blanco, width: 1.5, dashType: 'dash' } });
  s.addImage({ data: img('head'), x: sx + 0.12, y: sy + 0.06, w: 0.78, h: 0.78, altText: 'Cara de Bruno' }); T(s, 'bruno', sx + 1.0, sy + 0.0, 2.2, 0.55, { font: H, size: 28, bold: true, color: K.blanco }); T(s, 'Historias nuevas cada semana', sx + 1.02, sy + 0.52, 2.3, 0.3, { size: 11, bold: true });
  s.addImage({ data: img('body'), x: bx + 0.25, y: by + 1.75, w: 0.95, h: 1.27, altText: 'Bruno' });
  T(s, 'Banner de YouTube (2560 × 1440). La zona punteada (1546 × 423) es la que se ve en todos los dispositivos.', bx, by + bh + 0.12, bw, 0.5, { size: 10.5, color: K.suave });
  const phone = (x, name, grid, handle, cap) => { card(s, x, 1.45, 1.6, 3.2, K.tinta, { r: 0.22 }); card(s, x + 0.08, 1.53, 1.44, 3.04, K.crema, { r: 0.18 });
    dot(s, x + 0.53, 1.72, 0.54, K.amarillo); s.addImage({ data: img('head'), x: x + 0.58, y: 1.77, w: 0.44, h: 0.44, altText: 'Avatar de Bruno' }); T(s, handle, x + 0.1, 2.32, 1.4, 0.22, { size: 9, bold: true, align: 'center' });
    grid.forEach((c, i) => { const cols = 3, tw = 0.4, th = name === 'TikTok' ? 0.66 : 0.4; card(s, x + 0.17 + (i % cols) * (tw + 0.04), 2.66 + Math.floor(i / cols) * (th + 0.04), tw, th, c, { r: 0.04 }); });
    T(s, cap, x - 0.1, 4.8, 1.8, 0.3, { size: 10, color: K.suave, align: 'center' }); };
  phone(6.25, 'TikTok', [K.celeste, K.amarillo, K.verde, K.smarron, K.celeste, K.amarillo], '@bruno.studio', 'TikTok · alcance');
  phone(8.0, 'Instagram', [K.amarillo, K.celeste, K.sverde, K.verde, K.smarron, K.celeste, K.samar, K.amarillo, K.verde], 'bruno.studio', 'Instagram · marca'); }

// 02 · SITUACIÓN -----------------------------------------------------------
pres.addSection({ title: '02 · Situación' });
{ const s = slide('02 · Situación', '02', 'De dónde partimos', 'Un canal con historia, pero sin contenido: arrancamos de cero con base.');
  const w = 2.12, g = 0.14; [['Suscriptores', '~1.000', 'canal antiguo reutilizado', K.amarillo], ['Contenido', '0', 'videos: se eliminó todo', K.celeste], ['Equipo', '2', 'socios', K.verde], ['Monetización', '¿?', 'pendiente de verificar', K.mejilla]].forEach(([a, b, c, d], i) => kpi(s, 0.5 + i * (w + g), 1.45, w, 1.55, a, b, c, d));
  card(s, 0.5, 3.2, 5.0, 2.0, K.marron); chip(s, 'Objetivo principal', 0.75, 3.42, K.amarillo); T(s, 'Entrar al Programa de Socios de YouTube y cobrar por anuncios', 0.75, 3.85, 4.5, 1.2, { font: H, size: 22, bold: true, color: K.blanco });
  card(s, 5.7, 3.2, 3.8, 2.0, K.sceles); chip(s, 'Objetivo secundario', 5.95, 3.42, K.blanco); T(s, 'Construir una marca infantil internacional', 5.95, 3.85, 3.35, 1.2, { font: H, size: 22, bold: true }); }
{ const s = slide('02 · Situación', '02', 'Cada plataforma tiene un rol', 'YouTube cobra; TikTok e Instagram traen gente y construyen marca.');
  const w = 2.9, g = 0.2; [['YouTube', 'Monetización', 'Videos largos y Shorts. Acá se cobra.', K.samar, 3], ['TikTok', 'Alcance', 'Descubrimiento: que nos conozcan nuevas familias.', K.sverde, 2], ['Instagram', 'Marca', 'Crecimiento, comunidad y posicionamiento.', K.sceles, 2]].forEach(([n, r, d, f, p], i) => {
    const x = 0.5 + i * (w + g); card(s, x, 1.55, w, 3.4, f); T(s, n, x + 0.3, 1.8, w - 0.6, 0.6, { font: H, size: 28, bold: true });
    for (let k = 0; k < 3; k++) dot(s, x + 0.3 + k * 0.32, 2.55, 0.22, k < p ? K.marron : K.blanco);
    T(s, 'PRIORIDAD', x + 1.35, 2.55, 1.2, 0.22, { size: 9, bold: true, color: K.suave, cs: 1 }); chip(s, r, x + 0.3, 3.05, K.blanco); T(s, d, x + 0.3, 3.55, w - 0.6, 1.0, { size: 13, color: K.suave }); }); }

// 03 · MONETIZACIÓN ----------------------------------------------------------
pres.addSection({ title: '03 · Monetización' });
{ const s = slide('03 · Monetización', '03', 'Dos caminos al Programa de Socios', 'Priorizamos los videos largos; los Shorts generan alcance.');
  card(s, 0.5, 1.4, 9.0, 0.7, K.samar); T(s, '1.000', 0.75, 1.42, 1.6, 0.66, { font: H, size: 30, bold: true, valign: 'middle' }); T(s, 'suscriptores: requisito común a los dos caminos. Ya tenemos ~1.000; hay que confirmar el número exacto.', 2.35, 1.42, 6.9, 0.66, { size: 13, bold: true, valign: 'middle' });
  const path = (x, f, ch, chf, chc, t, a, al, b, bl, barl, barv, col) => { card(s, x, 2.3, 4.4, 2.9, f); chip(s, ch, x + 0.25, 2.48, chf, chc); T(s, t, x + 0.25, 2.85, 4.0, 0.45, { font: H, size: 20, bold: true });
    [[a, al], [b, bl]].forEach(([v, l], i) => { const cx = x + 0.25 + i * 2.0; card(s, cx, 3.38, 1.9, 1.05, K.blanco); T(s, v, cx + 0.15, 3.42, 1.7, 0.5, { font: H, size: 24, bold: true, valign: 'middle' }); T(s, l, cx + 0.15, 3.93, 1.7, 0.45, { size: 10, color: K.suave }); });
    bar(s, x + 0.25, 4.55, 3.9, barl, barv, 0, col); };
  path(0.5, K.sverde, 'Prioritario', K.marron, K.blanco, 'Camino A · Videos largos', '4.000 h', 'en 12 meses · hasta el 31/01/2027', '8.000 h', 'en 365 días · desde el 01/02/2027', 'Horas válidas (12 meses)', '0 / 8.000 h', K.verde);
  path(5.1, K.sceles, 'Para alcance', K.blanco, K.tinta, 'Camino B · YouTube Shorts', '10 M', 'vistas válidas en 90 días · hoy', '20 M', 'en 90 días · desde el 01/02/2027', 'Vistas Shorts (90 días)', '0 / 20 M', K.celeste);
  s.addNotes('Desde el 01/02/2027, para cobrar anuncios de Shorts hay que sostener 10 M de vistas calificadas cada 90 días. Con la meta de 90 días (8.000 h) el plan ya apunta al umbral nuevo del camino A. Fuente: blog oficial de YouTube.'); }
{ const s = slide('03 · Monetización', '03', 'Fechas clave y reglas a tener en cuenta', 'Las reglas cambian el 01/02/2027: el plan ya apunta al umbral nuevo.');
  s.addShape(pres.shapes.LINE, { x: 1.2, y: 1.85, w: 7.6, h: 0, line: { color: K.linea, width: 4 } });
  [['15/12/2026', 'Arranca el plan', K.celeste], ['31/01/2027', 'Último día con 4.000 h / 10 M', K.amarillo], ['01/02/2027', 'Nuevos umbrales: 8.000 h / 20 M', K.marron], ['Mes 3', 'Meta: 8.000 h acumuladas', K.verde]].forEach(([d, t, c], i) => { const cx = 1.2 + i * (7.6 / 3); dot(s, cx - 0.15, 1.7, 0.3, c, K.crema); T(s, d, cx - 1.1, 2.08, 2.2, 0.4, { font: H, size: 17, bold: true, align: 'center' }); T(s, t, cx - 1.2, 2.46, 2.4, 0.45, { size: 10.5, color: K.suave, align: 'center' }); });
  const w = 2.12, g = 0.14; [['Shorts no suma horas', 'Las horas de Shorts no cuentan para las 4.000 / 8.000 h: solo suman videos largos públicos.', K.samar], ['Contenido para niños', 'Sin anuncios personalizados ni comentarios: el ingreso por vista es más bajo.', K.sceles], ['Nada repetitivo', 'YouTube no monetiza contenido repetitivo o producido en masa.', K.sverde], ['Revisión de YouTube', 'Cumplir los números no alcanza: YouTube revisa y aprueba.', K.arena]].forEach(([t, d, f], i) => {
    const x = 0.5 + i * (w + g); card(s, x, 3.2, w, 2.0, f); T(s, t, x + 0.2, 3.36, w - 0.35, 0.62, { font: H, size: 15, bold: true }); T(s, d, x + 0.2, 3.98, w - 0.35, 1.15, { size: 11, color: K.suave }); }); }

// 04 · PRODUCCIÓN -------------------------------------------------------------
pres.addSection({ title: '04 · Producción' });
{ const s = slide('04 · Producción', '04', 'Qué publicamos y cada cuánto', 'Tres formatos, un ritmo diario.');
  const w = 2.9, g = 0.2; [['Shorts', '5–10', 'por día', '30–60 segundos', K.samar, K.amarillo], ['Episodios largos', '2', 'por semana', '8–12 minutos', K.sverde, K.verde], ['Recopilaciones', '1', 'por semana', '20–30 minutos', K.sceles, K.celeste]].forEach(([n, v, u, d, f, c], i) => {
    const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 1.9, f); chip(s, n, x + 0.25, 1.62, K.blanco); T(s, v, x + 0.25, 1.98, 1.6, 0.8, { font: H, size: 44, bold: true, valign: 'middle' }); T(s, u, x + 1.55, 2.2, 1.3, 0.4, { font: H, size: 15, bold: true, valign: 'middle' }); dot(s, x + 0.27, 2.95, 0.12, c); T(s, d, x + 0.47, 2.88, 2.2, 0.27, { size: 12, bold: true, color: K.suave }); });
  label(s, 'Producción mensual aproximada', 0.5, 3.55, 5);
  const kw = 2.12, kg = 0.14; [['Shorts originales', '150–300', 'por mes', K.amarillo], ['Episodios', '8', 'por mes', K.verde], ['Recopilaciones', '4', 'por mes', K.celeste], ['Publicaciones', '462–912', 'Shorts ×3 redes + 12 largos', K.marron]].forEach(([a, b, c, d], i) => kpi(s, 0.5 + i * (kw + kg), 3.82, kw, 1.4, a, b, c, d, { vs: 24 })); }
{ const s = slide('04 · Producción', '04', 'La semana y el mes tipo', 'Las primeras semanas: mucho volumen y formatos distintos, sin perder calidad.');
  const days = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom']; const w = 1.2, g = 0.1;
  days.forEach((d, i) => { const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 2.0, K.blanco, { line: K.linea }); T(s, d, x + 0.14, 1.55, 1.0, 0.36, { font: H, size: 16, bold: true });
    let y = 1.95; const it = (t, f, c) => { card(s, x + 0.1, y, w - 0.2, 0.36, f, { r: 0.1 }); T(s, t, x + 0.1, y, w - 0.2, 0.36, { size: 8.5, bold: true, color: c || K.tinta, align: 'center', valign: 'middle' }); y += 0.42; };
    it('Shorts ×5–10', K.samar); if (d === 'Mar' || d === 'Vie') it('Episodio', K.verde, K.blanco); if (d === 'Dom') it('Recopilación', K.celeste); if (d === 'Lun') it('Guiones', K.arena); if (d === 'Jue') it('Métricas', K.arena); });
  const mw = 2.12, mg = 0.14; [['Semana 1', 'Probar formatos', K.samar], ['Semana 2', 'Probar formatos', K.samar], ['Semana 3', 'Repetir aciertos', K.sverde], ['Semana 4', 'Repetir y medir', K.sverde]].forEach(([n, t, f], i) => {
    const x = 0.5 + i * (mw + mg); card(s, x, 3.65, mw, 1.55, f); T(s, n, x + 0.2, 3.78, 1.8, 0.36, { font: H, size: 16, bold: true }); T(s, t, x + 0.2, 4.15, 1.8, 0.3, { size: 12, bold: true, color: K.marron }); T(s, '35–70 Shorts · 2 episodios · 1 recopilación', x + 0.2, 4.5, 1.8, 0.6, { size: 10.5, color: K.suave }); }); }
{ const s = slide('04 · Producción', '04', 'Herramientas de producción', 'Higgsfield es opcional: no queremos depender de sus créditos.');
  const tools = [['Claude', 'Programación, automatización y generación de escenas', K.samar], ['ChatGPT', 'Guiones, creatividad, identidad visual y estrategia', K.sverde], ['Blender', 'Personajes, escenarios y animaciones 3D', K.sceles], ['After Effects', 'Edición y postproducción', K.arena], ['Higgsfield', 'Escenas especiales y producciones premium', K.crema]];
  const w = 1.7, g = 0.125; tools.forEach(([n, d, f], i) => { const x = 0.5 + i * (w + g); const opt = n === 'Higgsfield'; card(s, x, 1.55, w, 3.0, f, opt ? { line: K.marron, dash: 'dash', lw: 1.5 } : {});
    dot(s, x + 0.25, 1.78, 0.62, K.blanco); T(s, String(i + 1), x + 0.25, 1.78, 0.62, 0.62, { font: H, size: 20, bold: true, color: K.marron, align: 'center', valign: 'middle' });
    T(s, n, x + 0.22, 2.6, w - 0.3, 0.4, { font: H, size: 14.5, bold: true }); T(s, d, x + 0.22, 3.05, w - 0.35, 1.0, { size: 11.5, color: K.suave }); if (opt) chip(s, 'Opcional', x + 0.22, 4.1, K.marron, K.blanco); });
  s.addImage({ data: img('head'), x: 8.35, y: 4.6, w: 0.62, h: 0.62, altText: 'Bruno' }); T(s, 'Todo contenido original, con recursos de uso comercial.', 0.5, 4.78, 7.6, 0.3, { size: 12, bold: true, color: K.marron }); }

// 05 · UNIVERSO ----------------------------------------------------------------
pres.addSection({ title: '05 · Universo' });
{ const s = slide('05 · Universo', '05', 'Diez mundos para contar historias', 'Los mismos personajes, historias siempre nuevas.');
  const cats = [['Aventuras', 'Viajes y exploraciones', 'aventuras', K.samar], ['Amigos', 'Amistad y pequeñas historias', 'amigos', K.sverde], ['Cocinero', 'Situaciones con alimentos', 'cocinero', K.sceles], ['Aprendé', 'Colores, números, animales', 'aprende', K.samar], ['Profesiones', 'Astronauta, bombero y más', 'profesiones', K.sverde],
                ['Inventor', 'Máquinas y experimentos', 'inventor', K.sceles], ['Misterios', 'Pequeñas incógnitas', 'misterios', K.samar], ['Sueños', 'Mundos fantásticos', 'suenos', K.sverde], ['Musical', 'Canciones originales', 'musical', K.sceles], ['Especiales', 'Producciones con Higgsfield', 'especiales', K.arena]];
  const w = 1.7, g = 0.125, h = 1.78; cats.forEach(([n, d, ic, f], i) => { const x = 0.5 + (i % 5) * (w + g), y = 1.42 + Math.floor(i / 5) * (h + 0.14);
    card(s, x, y, w, h, K.blanco, { line: K.linea }); card(s, x + 0.08, y + 0.08, w - 0.16, 0.78, f, { r: 0.12 }); dot(s, x + w / 2 - 0.3, y + 0.17, 0.6, K.blanco); s.addImage({ data: img('ic_' + ic), x: x + w / 2 - 0.2, y: y + 0.27, w: 0.4, h: 0.4, altText: 'Ícono ' + n });
    T(s, n, x + 0.15, y + 0.95, w - 0.25, 0.35, { font: H, size: 13.5, bold: true }); T(s, d, x + 0.15, y + 1.3, w - 0.25, 0.42, { size: 10.5, color: K.suave }); }); }
{ const s = slide('05 · Universo', '05', 'Un universo que crece', 'Reutilizamos personajes, escenarios y recursos para producir rápido sin repetir historias.');
  const w = 2.9, g = 0.2; [['Personajes secundarios', ['Amigos del bosque', 'Familia de Bruno', 'Vecinos del barrio', 'A definir'], K.samar], ['Escenarios recurrentes', ['Casa de Bruno', 'El bosque', 'La cocina', 'El taller', 'Cielo de los sueños'], K.sverde], ['Recursos reutilizables', ['Modelos 3D', 'Escenarios', 'Música propia', 'Intro y cierre'], K.sceles]].forEach(([t, its, f], i) => {
    const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 2.65, f); T(s, t, x + 0.25, 1.6, w - 0.4, 0.42, { font: H, size: 15, bold: true }); its.forEach((it, j) => { card(s, x + 0.25, 2.1 + j * 0.38, w - 0.5, 0.32, K.blanco, { r: 0.1 }); T(s, it, x + 0.4, 2.1 + j * 0.38, w - 0.7, 0.32, { size: 11.5, bold: true, valign: 'middle' }); }); });
  card(s, 0.5, 4.3, 9.0, 0.9, K.marron); s.addImage({ data: img('head'), x: 0.72, y: 4.38, w: 0.74, h: 0.74, altText: 'Bruno' }); T(s, 'Se reutilizan personajes, escenarios y recursos. Las historias son siempre nuevas.', 1.65, 4.3, 7.6, 0.9, { font: H, size: 18, bold: true, color: K.blanco, valign: 'middle' }); }

// 06 · METAS -------------------------------------------------------------------
pres.addSection({ title: '06 · Metas' });
{ const s = slide('06 · Metas', '06', 'Metas de los primeros 3 meses', 'Metas propuestas, no previsiones garantizadas. Supone 4 min promedio por vista en largos.');
  const w = 2.9, g = 0.2; [['Mes 1', '2.667 h', K.samar, K.amarillo], ['Mes 2', '5.333 h', K.sverde, K.verde], ['Mes 3', '8.000 h', K.sceles, K.celeste]].forEach(([m, h, f, c], i) => {
    const x = 0.5 + i * (w + g); card(s, x, 1.45, w, 3.75, f); chip(s, m, x + 0.25, 1.62, K.blanco); T(s, h, x + 0.25, 1.98, 2.5, 0.65, { font: H, size: 34, bold: true, valign: 'middle' }); T(s, 'horas válidas acumuladas', x + 0.25, 2.6, 2.5, 0.25, { size: 10.5, color: K.suave });
    [['Shorts', '0 / 150–300'], ['Videos largos', '0 / 12'], ['Vistas Shorts', '0 / 300.000'], ['Vistas largos', '0 / 40.000']].forEach(([l, v], j) => bar(s, x + 0.25, 3.0 + j * 0.53, w - 0.5, l, v, 0, c)); }); }
{ const s = slide('06 · Metas', '06', 'Objetivo a 90 días', 'Si llegamos, el canal queda en condiciones de pedir el ingreso al programa con las reglas nuevas.');
  const w = 1.7, g = 0.125; [['Shorts', '450–900', 'publicados', K.amarillo], ['Videos largos', '36', '12 por mes', K.verde], ['Vistas Shorts', '900 mil', '300 mil por mes', K.celeste], ['Vistas largos', '120 mil', '40 mil por mes', K.mejilla], ['Horas válidas', '8.000', 'umbral nuevo', K.marron]].forEach(([a, b, c, d], i) => kpi(s, 0.5 + i * (w + g), 1.5, w, 1.75, a, b, c, d, { vs: 24 }));
  card(s, 0.5, 3.5, 9.0, 1.7, K.marron); s.addImage({ data: img('body'), x: 7.85, y: 3.35, w: 1.35, h: 1.8, altText: 'Bruno' });
  T(s, '8.000 h = 120.000 vistas largas × 4 minutos', 0.8, 3.68, 7.0, 0.5, { font: H, size: 20, bold: true, color: K.blanco }); T(s, 'Por eso los videos largos son la prioridad: los Shorts traen gente, pero sus horas no cuentan para el umbral.', 0.8, 4.2, 6.8, 0.8, { size: 13, color: K.arena }); }
{ const s = slide('06 · Metas', '06', 'Resultados reales', 'Completar cada fin de mes y comparar con el objetivo.');
  const hd = (t) => ({ text: t, options: { bold: true, color: K.tinta, fill: { color: K.arena }, fontSize: 11 } });
  const rows = [[hd('Métrica'), hd('Objetivo'), hd('Mes 1'), hd('Mes 2'), hd('Mes 3'), hd('Estado')]];
  [['Visualizaciones', '340.000 / mes'], ['Horas de reproducción', '2.667 h / mes'], ['Retención', 'a definir'], ['Nuevos suscriptores', 'a definir'], ['Videos con mejor rendimiento', 'top 3 del mes'], ['Costos de producción', 'a definir'], ['Ingresos', 'a definir']].forEach(([m, o]) => rows.push([{ text: m, options: { bold: true } }, o, '', '', '', 'Pendiente']));
  s.addTable(rows, { x: 0.5, y: 1.45, w: 9.0, colW: [2.6, 1.6, 1.1, 1.1, 1.1, 1.5], fontFace: B, fontSize: 11, color: K.tinta, fill: { color: K.blanco }, border: { type: 'solid', color: K.linea, pt: 1 }, rowH: 0.42, valign: 'middle', margin: [0, 0.1, 0, 0.1] }); }

// 07 · RENTABILIDAD ---------------------------------------------------------------
pres.addSection({ title: '07 · Rentabilidad' });
{ const s = slide('07 · Rentabilidad', '07', 'Cuánto podría dejar', 'Simulación orientativa con RPM de referencia. No son ingresos garantizados.');
  kpi(s, 0.5, 1.45, 2.4, 1.55, 'RPM videos largos', 'US$0,33', 'por cada 1.000 vistas', K.marron); kpi(s, 0.5, 3.15, 2.4, 1.55, 'RPM Shorts', 'US$0,03', 'por 1.000 vistas calificadas', K.amarillo);
  card(s, 3.1, 1.45, 6.4, 3.75, K.blanco, { line: K.linea });
  s.addChart(pres.charts.BAR, [{ name: 'Videos largos', labels: ['100 mil', '500 mil', '1 M', '5 M', '10 M'], values: [33, 165, 330, 1650, 3300] }, { name: 'Shorts', labels: ['100 mil', '500 mil', '1 M', '5 M', '10 M'], values: [3, 15, 30, 150, 300] }],
    { x: 3.25, y: 1.55, w: 6.1, h: 3.55, barDir: 'col', barGrouping: 'clustered', chartColors: [K.marron, K.amarillo], showTitle: true, title: 'Ingreso en US$ según visualizaciones', titleFontSize: 12, titleColor: K.tinta, titleFontFace: '+mn-lt',
      showLegend: true, legendPos: 'b', legendFontSize: 10, legendFontFace: '+mn-lt', legendColor: K.tinta, showValue: true, dataLabelPosition: 'outEnd', dataLabelFontSize: 9, dataLabelColor: K.tinta, dataLabelFontFace: '+mn-lt', dataLabelFormatCode: '"US$"0',
      catAxisLabelColor: K.suave, catAxisLabelFontSize: 10, catAxisLabelFontFace: '+mn-lt', valAxisHidden: true, valGridLine: { style: 'none' }, catGridLine: { style: 'none' }, barGapWidthPct: 60 }); }
{ const s = slide('07 · Rentabilidad', '07', 'Objetivos por nivel', 'Ingreso mensual y vistas de videos largos por mes que harían falta con RPM US$0,33.');
  const lv = [['Nivel 1', 'US$100', '~303 mil', K.sceles, 1.6], ['Nivel 2', 'US$500', '~1,5 M', K.sverde, 2.0], ['Nivel 3', 'US$1.000', '~3 M', K.samar, 2.4], ['Nivel 4', 'US$2.000', '~6,1 M', K.smarron, 2.8], ['Nivel 5', 'US$5.000', '~15,2 M', K.marron, 3.2]];
  const w = 1.7, g = 0.125, base = 5.2; lv.forEach(([n, u, v, f, h], i) => { const x = 0.5 + i * (w + g), y = base - h, dk = f === K.marron; card(s, x, y, w, h, f); chip(s, n, x + 0.2, y + 0.2, K.blanco);
    T(s, u, x + 0.2, y + 0.58, w - 0.3, 0.5, { font: H, size: 21, bold: true, color: dk ? K.blanco : K.tinta, valign: 'middle' }); T(s, v + ' vistas', x + 0.2, y + 1.08, w - 0.3, 0.28, { size: 12, bold: true, color: dk ? K.blanco : K.tinta }); });
  s.addImage({ data: img('head'), x: 0.5 + 4 * (w + g) + 0.55, y: base - 3.2 - 0.62, w: 0.62, h: 0.62, altText: 'Bruno arriba del nivel 5' });
  s.addNotes('Vistas necesarias = objetivo mensual ÷ 0,33 × 1.000, contando solo videos largos con el RPM de referencia del brief.'); }
{ const s = slide('07 · Rentabilidad', '07', 'Finanzas del mes y reparto 50/50', 'Completar cada mes: gastos, ingresos y lo que le toca a cada socio.');
  const hd = (t) => ({ text: t, options: { bold: true, fill: { color: K.arena } } }); const nt = (t) => ({ text: t, options: { bold: true, color: K.blanco, fill: { color: K.marron } } });
  const rows = [[hd('Concepto'), hd('Mes 1'), hd('Mes 2'), hd('Mes 3')], ['Gastos de IA', 'US$ 0', 'US$ 0', 'US$ 0'], ['Costos de producción', 'US$ 0', 'US$ 0', 'US$ 0'], ['Ingresos brutos', 'US$ 0', 'US$ 0', 'US$ 0'], [nt('Ganancia neta'), nt('US$ 0'), nt('US$ 0'), nt('US$ 0')], ['Socio 1 · 50 %', 'US$ 0', 'US$ 0', 'US$ 0'], ['Socio 2 · 50 %', 'US$ 0', 'US$ 0', 'US$ 0']];
  s.addTable(rows, { x: 0.5, y: 1.45, w: 5.6, colW: [2.15, 1.15, 1.15, 1.15], fontFace: B, fontSize: 11.5, color: K.tinta, fill: { color: K.blanco }, border: { type: 'solid', color: K.linea, pt: 1 }, rowH: 0.42, valign: 'middle', margin: [0, 0.1, 0, 0.1] });
  [['Socio 1', K.sceles], ['Socio 2', K.sverde]].forEach(([n, f], i) => { const x = 6.35 + i * 1.6; card(s, x, 1.45, 1.5, 2.95, f); s.addImage({ data: img('head'), x: x + 0.38, y: 1.62, w: 0.74, h: 0.74, altText: 'Bruno' }); T(s, n, x, 2.5, 1.5, 0.35, { font: H, size: 15, bold: true, align: 'center' }); T(s, '50 %', x, 2.85, 1.5, 0.55, { font: H, size: 26, bold: true, color: K.marron, align: 'center', valign: 'middle' }); T(s, 'de la ganancia neta', x + 0.1, 3.45, 1.3, 0.5, { size: 10, color: K.suave, align: 'center' }); });
  T(s, 'Los ingresos dependen de la audiencia, el país de los espectadores, la elegibilidad publicitaria y las condiciones de YouTube. El contenido infantil tiene restricciones publicitarias específicas.', 0.5, 4.6, 9.0, 0.55, { size: 11, color: K.suave }); }

// CIERRE -----------------------------------------------------------------------------
pres.addSection({ title: 'Cierre' });
{ const s = pres.addSlide({ masterName: 'CIERRE', sectionTitle: 'Cierre' });
  dot(s, 6.3, 0.75, 3.3, K.amarillo); s.addImage({ data: img('body'), x: 6.75, y: 0.9, w: 2.4, h: 3.2, altText: 'Bruno' });
  T(s, 'Reglas de oro', 0.6, 0.75, 5.4, 0.8, { font: H, size: 40, bold: true, color: K.blanco });
  const r = ['Todo original y apropiado para niños.', 'Marcado como contenido infantil.', 'Música y recursos con derechos comerciales.', 'Nada repetitivo ni recopilaciones ajenas.', 'Medir cada mes y repetir lo que funciona.'];
  s.addText(r.map((t, i) => ({ text: t, options: { bullet: true, breakLine: i < r.length - 1 } })), { x: 0.6, y: 1.7, w: 5.4, h: 2.6, isTextBox: true, fontFace: B, fontSize: 16, bold: true, color: K.blanco, paraSpaceAfter: 8, margin: 0, valign: 'top' });
  T(s, 'BRUNO STUDIO · centro de operaciones', 0.6, 4.75, 5.4, 0.35, { size: 12, color: K.arena }); }

(async () => { await pres.writeFile({ fileName: 'bruno-studio.pptx' }); await applyTheme('bruno-studio.pptx', THEME); console.log('ok'); })();
