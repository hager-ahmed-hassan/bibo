/* طبقة التخزين.
   كل الصفحات بتتكلم مع Store بس — مفيش أي صفحة بتلمس localStorage على طول.
   عشان كده نقدر نضيف SupabaseAdapter بعدين (روم مشترك) من غير ما نلمس الواجهة. */

export function dayKey(d = new Date()) {
  const p = n => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

export function addDays(key, n) {
  const [y, m, d] = key.split("-").map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + n);
  return dayKey(dt);
}

function emptyState() {
  return {
    version: 1,
    level: null,
    testResult: null,
    done: {},
    daily: { date: null, items: [], done: [] },
    streak: { last: null, count: 0, best: 0 },
    vocab: {},
    points: 0,
    challenge: { date: null, done: false },
    quizzes: {},
    kids: { age: "6-8" },
    settings: { rate: 1, bearName: "", sound: true, name: "", nameAsked: false },
    notes: {},
    read: {},
    cups: { counts: { beginner: 0, intermediate: 0, fluency: 0 }, log: [], lastKey: "" }
  };
}

export class LocalAdapter {
  constructor(key = "englearn.v1") { this.key = key; }
  async load() {
    try {
      const raw = localStorage.getItem(this.key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  async save(state) {
    try { localStorage.setItem(this.key, JSON.stringify(state)); }
    catch (e) { console.warn("مش قادر يحفظ التقدم", e); }
  }
  async clear() { try { localStorage.removeItem(this.key); } catch (e) {} }
}

/* بديل للاختبارات */
export class MemoryAdapter {
  constructor() { this.data = null; }
  async load() { return this.data; }
  async save(s) { this.data = JSON.parse(JSON.stringify(s)); }
  async clear() { this.data = null; }
}

export function createStore(adapter) {
  let state = null;
  const listeners = new Set();

  async function init() {
    const saved = await adapter.load();
    state = Object.assign(emptyState(), saved || {});
    state.streak = Object.assign({ last: null, count: 0, best: 0 }, state.streak || {});
    state.daily = Object.assign({ date: null, items: [], done: [] }, state.daily || {});
    state.vocab = state.vocab || {};
    state.done = state.done || {};
    state.quizzes = state.quizzes || {};
    state.challenge = Object.assign({ date: null, done: false }, state.challenge || {});
    state.points = state.points || 0;
    state.settings = Object.assign({ rate: 1, bearName: "", sound: true, name: "", nameAsked: false }, state.settings || {});
    state.kids = Object.assign({ age: "6-8" }, state.kids || {});
    state.notes = state.notes || {};
    state.read = state.read || {};
    state.cups = Object.assign({ counts: {}, log: [], lastKey: "" }, state.cups || {});
    state.cups.counts = Object.assign({ beginner: 0, intermediate: 0, fluency: 0 }, state.cups.counts || {});
    if (!Array.isArray(state.cups.log)) state.cups.log = [];
    return state;
  }

  function get() { return state; }
  function emit() { listeners.forEach(fn => fn(state)); }
  async function persist() { await adapter.save(state); emit(); }

  return {
    init,
    get,
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },

    async setLevel(level) { state.level = level; await persist(); },
    async setTestResult(result) { state.testResult = result; await persist(); },
    async setKidsAge(age) { state.kids.age = age; await persist(); },
    async setBearName(name) { state.settings.bearName = name || ""; await persist(); },
    async resetBearName() { state.settings.bearName = ""; await persist(); },
    async setSound(on) { state.settings.sound = Boolean(on); await persist(); },
    async setName(name) { state.settings.name = String(name || "").trim().slice(0, 16); state.settings.nameAsked = true; await persist(); },
    async skipName() { state.settings.name = ""; state.settings.nameAsked = true; await persist(); },
    visitorName() { return state.settings.name || ""; },
    nameAsked() { return Boolean(state.settings.nameAsked); },
    soundOn() { return state.settings.sound !== false; },

    isDone(itemId) { return Boolean(state.done[itemId]); },

    async toggleDone(itemId) {
      if (state.done[itemId]) delete state.done[itemId];
      else state.done[itemId] = dayKey();
      await persist();
      return Boolean(state.done[itemId]);
    },

    async setDone(itemId, value = true) {
      if (value) state.done[itemId] = dayKey(); else delete state.done[itemId];
      await persist();
    },

    async setDaily(items) {
      state.daily = { date: dayKey(), items, done: [] };
      await persist();
    },

    async uncompleteDaily(taskId) {
      state.daily.done = state.daily.done.filter(id => id !== taskId);
      await persist();
    },

    async completeDaily(taskId) {
      if (!state.daily.done.includes(taskId)) {
        state.daily.done.push(taskId);
        await persist();
      }
      return state.daily.done.length;
    },

    dailyAllDone() {
      return state.daily.items.length > 0 && state.daily.done.length >= state.daily.items.length;
    },

    async touchStreak() {
      const today = dayKey();
      const s = state.streak;
      if (s.last === today) return s;
      s.count = s.last === addDays(today, -1) ? s.count + 1 : 1;
      s.last = today;
      s.lastAt = new Date().toISOString();
      s.best = Math.max(s.best || 0, s.count);
      await persist();
      return s;
    },

    challengeDone() {
      return state.challenge.date === dayKey() && state.challenge.done;
    },
    async completeChallenge() {
      if (!this.challengeDone()) {
        state.challenge = { date: dayKey(), done: true };
        state.points = (state.points || 0) + 1;
        await persist();
      }
      return state.points;
    },
    async saveQuiz(stageId, score, total) {
      state.quizzes[stageId] = { score, total, date: dayKey() };
      await persist();
    },
    quizResult(stageId) { return state.quizzes[stageId] || null; },

    /* ---------- الكلمات ---------- */
    dueWords() {
      const today = dayKey();
      return Object.values(state.vocab).filter(w => !w.due || w.due <= today);
    },
    allWords() {
      return Object.values(state.vocab).sort((a, b) => (b.added || "").localeCompare(a.added || ""));
    },
    hasWord(word) { return Boolean(state.vocab[word.toLowerCase()]); },
    async addWord(word, meaning) {
      const key = word.toLowerCase();
      if (state.vocab[key]) return state.vocab[key];
      state.vocab[key] = {
        w: word, ar: meaning || "", due: dayKey(), interval: 0, reps: 0, added: dayKey()
      };
      await persist();
      return state.vocab[key];
    },
    async removeWord(word) { delete state.vocab[word.toLowerCase()]; await persist(); },
    async gradeWord(word, grade) {
      const key = word.toLowerCase();
      const w = state.vocab[key];
      if (!w) return;
      const today = dayKey();
      w.reps = (w.reps || 0) + 1;
      if (grade === "again") { w.interval = 0; w.due = today; }
      else if (grade === "good") { w.interval = Math.max(1, Math.round((w.interval || 0) * 2.2) || 1); w.due = addDays(today, w.interval); }
      else { w.interval = Math.max(3, Math.round((w.interval || 0) * 3) || 3); w.due = addDays(today, w.interval); }
      await persist();
      return w;
    },
    async setMeaning(word, meaning) {
      const key = word.toLowerCase();
      if (state.vocab[key]) { state.vocab[key].ar = meaning; await persist(); }
    },

    /* ---------- دفتر الكتابة ---------- */
    getNote(id) { return state.notes[id] || null; },
    async saveNote(id, text) {
      const clean = String(text || "").trim();
      if (!clean) { delete state.notes[id]; await persist(); return null; }
      state.notes[id] = { text: clean, at: new Date().toISOString() };
      await persist();
      return state.notes[id];
    },

    /* ---------- موضع القراءة (لكل مستوى ولكل عمر في مساحة الأطفال) ---------- */
    readState(key) {
      const r = state.read[key] || {};
      return { pos: Number(r.pos) || 0, done: Number(r.done) || 0 };
    },
    async setReadState(key, patch = {}) {
      state.read[key] = Object.assign({ pos: 0, done: 0 }, state.read[key] || {}, patch);
      await persist();
      return state.read[key];
    },

    /* ---------- الكاسات ---------- */
    cupCount(level) {
      const l = level || state.level || "beginner";
      return (state.cups.counts[l] || 0);
    },
    cupLog(level) {
      const l = level || state.level || "beginner";
      return state.cups.log.filter(c => c.level === l);
    },
    /* كأس جديد لما السلسلة توصل ٧ أيام (أو ١٤، ٢١…) */
    async maybeAwardCup() {
      const s = state.streak || {};
      if (!s.count || s.count % 7 !== 0) return null;
      const level = state.level || "beginner";
      const key = level + ":" + s.count + ":" + (s.last || "");
      if (state.cups.lastKey === key) return null;
      state.cups.lastKey = key;
      state.cups.counts[level] = (state.cups.counts[level] || 0) + 1;
      const cup = { level, index: state.cups.counts[level], at: new Date().toISOString(), day: s.last || dayKey() };
      state.cups.log.push(cup);
      await persist();
      return cup;
    },
    async resetAll() {
      const keep = { settings: state.settings };
      state = Object.assign(emptyState(), keep);
      await adapter.clear();
      await persist();
      return state;
    }
  };
}

export const store = createStore(new LocalAdapter());
