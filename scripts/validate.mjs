#!/usr/bin/env node
/* Checks the question bank, lessons, examiner lines and app shell before a deploy.
   Run:  node scripts/validate.mjs        (no dependencies)
   Exits non-zero on any error; warnings are printed but do not fail. */
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import vm from 'node:vm';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (f) => readFileSync(path.join(root, f), 'utf8');
const errors = [], warnings = [];
const err = (m) => errors.push(m), warn = (m) => warnings.push(m);

const html = read('index.html');

/* ---- constants taken from index.html so this never drifts from the app ---- */
function grab(name) {
  const m = html.match(new RegExp('var ' + name + ' = (\\[[\\s\\S]*?\\n?\\]);'));
  if (!m) { err('Could not find ' + name + ' in index.html'); return []; }
  return vm.runInNewContext('(' + m[1] + ')');
}
const TOPICS = new Set(grab('TOPICS').map((t) => t[0]));
const TAGS = new Set(grab('TAGS'));
const EX_AREAS = new Set(grab('EX_AREAS').map((a) => a[0]));
const EX_EXAMS = new Set(grab('EX_EXAMS').map((e) => e[0]).filter((k) => k !== 'full'));
const TYPES = new Set(['mcq', 'card', 'scenario', 'oral']);

/* ---- load the data files exactly as the browser does ---- */
const scripts = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map((m) => m[1]);
const dataOnDisk = readdirSync(root).filter((f) => /^data-.*\.js$/.test(f));
for (const f of dataOnDisk) if (!scripts.includes(f)) err(`${f} exists but index.html does not load it`);
const win = {};
const ctx = vm.createContext({ window: win });
for (const f of scripts) {
  if (!existsSync(path.join(root, f))) { err(`index.html loads ${f}, which does not exist`); continue; }
  try { vm.runInContext(read(f), ctx, { filename: f }); } catch (e) { err(`${f}: ${e.message}`); }
}
const BANK = win.BANK || [], LESSONS = win.LESSONS || [], EXAMINER = win.EXAMINER || [];
const str = (v) => typeof v === 'string' && v.trim().length > 0;

/* ---- question bank ---- */
const ids = new Set();
for (const it of BANK) {
  const id = it && it.id;
  if (!str(id)) { err('Bank item without an id: ' + JSON.stringify(it).slice(0, 80)); continue; }
  if (ids.has(id)) err(`${id}: duplicate id`);
  ids.add(id);
  if (!TYPES.has(it.type)) err(`${id}: unknown type "${it.type}"`);
  if (!TOPICS.has(it.topic)) err(`${id}: unknown topic "${it.topic}"`);
  if (it.type === 'card') {
    if (!str(it.front)) err(`${id}: flashcard has no front`);
    if (!str(it.back)) err(`${id}: flashcard has no back`);
  } else if (!str(it.q)) err(`${id}: missing question text (q)`);
  if (it.type === 'oral' && !str(it.answer)) err(`${id}: oral question has no model answer`);
  if (!str(it.ref)) warn(`${id}: no source reference (ref)`);
  if (it.tags !== undefined) {
    if (!Array.isArray(it.tags)) err(`${id}: tags is not a list`);
    else for (const t of it.tags) if (!TAGS.has(t)) err(`${id}: unknown tag "${t}"`);
  }
  if (it.type === 'mcq' || it.type === 'scenario') {
    if (!Array.isArray(it.choices) || it.choices.length < 2) err(`${id}: needs at least two choices`);
    else {
      if (!it.choices.every(str)) err(`${id}: has an empty choice`);
      if (new Set(it.choices).size !== it.choices.length) err(`${id}: has duplicate choices`);
      if (!Number.isInteger(it.a) || it.a < 0 || it.a >= it.choices.length) err(`${id}: answer index (a) is not one of the choices`);
    }
    if (!str(it.exp)) warn(`${id}: no explanation (exp)`);
  }
}

/* ---- lessons ---- */
const lessonIds = new Set();
for (const l of LESSONS) {
  const id = l && l.id;
  if (!str(id)) { err('Lesson without an id'); continue; }
  if (lessonIds.has(id)) err(`lesson ${id}: duplicate id`);
  lessonIds.add(id);
  if (!TOPICS.has(l.topic)) err(`lesson ${id}: unknown topic "${l.topic}"`);
  if (!str(l.title)) err(`lesson ${id}: missing title`);
  if (!Array.isArray(l.body) || !l.body.length) err(`lesson ${id}: empty body`);
  for (const t of l.tags || []) if (!TAGS.has(t)) err(`lesson ${id}: unknown tag "${t}"`);
  for (const q of l.quiz || []) if (!ids.has(q)) err(`lesson ${id}: quiz refers to missing item "${q}"`);
}

/* ---- examiner ---- */
const exIds = new Set();
for (const l of EXAMINER) {
  const id = l && l.id;
  if (!str(id)) { err('Examiner line without an id'); continue; }
  if (exIds.has(id)) err(`examiner ${id}: duplicate id`);
  exIds.add(id);
  if (!EX_AREAS.has(l.area)) err(`examiner ${id}: unknown area "${l.area}"`);
  for (const e of l.exams || []) if (!EX_EXAMS.has(e)) err(`examiner ${id}: unknown exam "${e}"`);
  if (!str(l.q) || !str(l.model)) err(`examiner ${id}: missing question or model answer`);
  if (!Array.isArray(l.points) || !l.points.length) { err(`examiner ${id}: no key points`); continue; }
  const pats = [];
  l.points.forEach((p, i) => {
    if (!p || !str(p.t) || !str(p.ask) || !Array.isArray(p.kw) || !p.kw.length) err(`examiner ${id}: point ${i + 1} is incomplete`);
    else pats.push(...p.kw);
  });
  for (const w of l.wrong || []) if (w && Array.isArray(w.kw)) pats.push(...w.kw);
  for (const k of pats) {
    if (k instanceof RegExp || (k && typeof k.test === 'function')) continue;
    if (typeof k !== 'string') { err(`examiner ${id}: keyword pattern is not text`); continue; }
    try { new RegExp(k); } catch (e) { err(`examiner ${id}: bad pattern /${k}/ (${e.message})`); }
  }
}

/* ---- app shell: everything the page needs must be in the offline cache list ---- */
const sw = read('sw.js');
const m = sw.match(/var FILES = (\[[\s\S]*?\]);/);
if (!m) err('sw.js: FILES list not found');
else {
  const files = vm.runInNewContext('(' + m[1] + ')');
  const need = new Set([...scripts, 'index.html', 'manifest.webmanifest']);
  for (const u of html.matchAll(/(?:href|src)="((?:assets|data-)[^"]+)"|url\((assets\/[^)]+)\)/g)) need.add(u[1] || u[2]);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  for (const ic of manifest.icons || []) need.add(ic.src);
  for (const f of need) if (!files.includes(f)) err(`sw.js: FILES is missing ${f} (it would not work offline)`);
  for (const f of files) if (f !== './' && !existsSync(path.join(root, f))) err(`sw.js: FILES lists ${f}, which does not exist`);
}

/* ---- report ---- */
const count = (t) => BANK.filter((i) => i.type === t).length;
console.log(`${BANK.length} items (${count('mcq')} quiz, ${count('card')} flashcards, ${count('scenario')} scenarios, ${count('oral')} oral), ` +
  `${LESSONS.length} lessons, ${EXAMINER.length} examiner lines.`);
for (const w of warnings) console.log('warning  ' + w);
for (const e of errors) console.log('ERROR    ' + e);
console.log(errors.length ? `\nFAILED: ${errors.length} error(s), ${warnings.length} warning(s).` : `\nOK. ${warnings.length} warning(s).`);
process.exit(errors.length ? 1 : 0);
