// Widget Takeoff pour l'app gratuite Scriptable (iPhone).
// Ce script contient ta clé personnelle : elle permet seulement de LIRE ta série. Ne le partage pas.
const SITE = '__SITE__';
const KEY = '__KEY__';

const fm = FileManager.local();
const folder = fm.joinPath(fm.cacheDirectory(), 'takeoff');
if (!fm.fileExists(folder)) fm.createDirectory(folder, true);
const saved = fm.joinPath(folder, 'cards.json');

async function loadCards() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const req = new Request(SITE + '/api/widget?tz=' + encodeURIComponent(tz));
    req.headers = { Authorization: 'Bearer ' + KEY };
    req.timeoutInterval = 10;
    const data = await req.loadJSON();
    if (Array.isArray(data.cards) && data.cards.length) {
      fm.writeString(saved, JSON.stringify(data));
      return data;
    }
    if (req.response.statusCode === 401) return { error: data.error };
  } catch (e) {
    // Pas de réseau : on garde la dernière réponse, elle prévoit la suite de la journée.
  }
  return fm.fileExists(saved) ? JSON.parse(fm.readString(saved)) : { error: 'Pas de réseau pour le moment' };
}

async function loadImage(path) {
  const file = fm.joinPath(folder, path.replace(/[^a-z0-9.]/gi, '_'));
  try {
    if (!fm.fileExists(file)) {
      const img = await new Request(SITE + path).loadImage();
      fm.writeImage(file, img);
    }
    return fm.readImage(file);
  } catch (e) {
    return null;
  }
}

function write(parent, text, size, color, bold) {
  const t = parent.addText(text);
  t.font = bold ? Font.boldRoundedSystemFont(size) : Font.mediumSystemFont(size);
  t.textColor = color;
  t.minimumScaleFactor = 0.6;
  return t;
}

/** Compte à rebours vivant (il avance sans recharger), sinon le titre. */
function headline(parent, card, size, color) {
  if (!card.deadline) {
    write(parent, card.title, size, color, true).lineLimit = 1;
    return;
  }
  const d = parent.addDate(new Date(card.deadline));
  d.applyTimerStyle();
  d.font = Font.boldRoundedSystemFont(size);
  d.textColor = color;
  d.minimumScaleFactor = 0.6;
  d.lineLimit = 1;
}

function flame(parent, card, size, color) {
  const row = parent.addStack();
  row.centerAlignContent();
  const icon = row.addImage(SFSymbol.named(card.mood === 'happy' ? 'checkmark.circle.fill' : 'flame.fill').image);
  icon.imageSize = new Size(size, size);
  icon.tintColor = color;
  row.addSpacer(4);
  write(row, String(card.streak), size, color, true);
  return row;
}

function weekRow(parent, card, color) {
  const row = parent.addStack();
  row.spacing = 5;
  ['L', 'M', 'M', 'J', 'V', 'S', 'D'].forEach((name, i) => {
    const cell = row.addStack();
    cell.size = new Size(20, 20);
    cell.cornerRadius = 10;
    cell.centerAlignContent();
    const on = card.week[i];
    cell.backgroundColor = new Color(card.ink, on ? 1 : 0.16);
    if (i === card.today && !on) {
      cell.borderWidth = 1.5;
      cell.borderColor = color;
    }
    write(cell, name, 10, on ? new Color(card.colors[1]) : color, true);
  });
}

async function homeWidget(w, card, family) {
  const ink = new Color(card.ink);
  const bg = new LinearGradient();
  bg.colors = card.colors.map((c) => new Color(c));
  bg.locations = [0, 1];
  w.backgroundGradient = bg;
  w.setPadding(14, 14, 14, 14);
  const img = await loadImage(card.image);

  if (family === 'small') {
    const top = w.addStack();
    flame(top, card, 18, ink);
    top.addSpacer();
    if (img) top.addImage(img).imageSize = new Size(50, 50);
    w.addSpacer();
    headline(w, card, 28, ink);
    w.addSpacer(2);
    write(w, card.text, 13, ink, false).lineLimit = 2;
    return;
  }
  const row = w.addStack();
  row.centerAlignContent();
  const left = row.addStack();
  left.layoutVertically();
  flame(left, card, 18, ink);
  left.addSpacer(4);
  headline(left, card, 34, ink);
  left.addSpacer(2);
  write(left, card.text, 14, ink, false).lineLimit = 2;
  left.addSpacer(10);
  weekRow(left, card, ink);
  row.addSpacer();
  if (img) row.addImage(img).imageSize = new Size(92, 92);
}

/** Widgets de l'écran verrouillé : iOS impose une seule couleur. */
function lockWidget(w, card, family) {
  const ink = Color.white();
  if (family === 'accessoryInline') {
    write(w, card.streak > 0 ? 'Série : ' + card.streak + (card.mood === 'happy' ? ' ✓' : ' à garder') : card.title, 12, ink, false);
    return;
  }
  if (family === 'accessoryCircular') {
    w.addAccessoryWidgetBackground = true;
    const col = w.addStack();
    col.layoutVertically();
    col.centerAlignContent();
    const icon = col.addImage(SFSymbol.named(card.mood === 'happy' ? 'checkmark' : 'flame.fill').image);
    icon.imageSize = new Size(18, 18);
    icon.tintColor = ink;
    write(col, String(card.streak), 18, ink, true);
    return;
  }
  const top = w.addStack();
  flame(top, card, 13, ink);
  headline(w, card, 20, ink);
  write(w, card.text, 12, ink, false).lineLimit = 1;
}

const data = await loadCards();
const family = config.widgetFamily || 'medium';
const widget = new ListWidget();
const now = Date.now();
if (data.error) {
  widget.backgroundColor = new Color('#14235A');
  write(widget, 'Takeoff', 16, Color.white(), true);
  widget.addSpacer(4);
  write(widget, data.error, 12, Color.white(), false).lineLimit = 4;
  widget.refreshAfterDate = new Date(now + 15 * 60000);
} else {
  const passed = data.cards.filter((c) => c.from <= now);
  const card = passed[passed.length - 1] || data.cards[0];
  const next = data.cards.find((c) => c.from > now);
  if (family.startsWith('accessory')) lockWidget(widget, card, family);
  else await homeWidget(widget, card, family);
  // iOS décide du moment exact ; on demande un passage toutes les 15 minutes, ou au prochain changement.
  widget.refreshAfterDate = new Date(Math.min(now + 15 * 60000, next ? next.from : Infinity));
}
widget.url = SITE + '/';
if (config.runsInWidget) Script.setWidget(widget);
else await widget.presentMedium();
Script.complete();
