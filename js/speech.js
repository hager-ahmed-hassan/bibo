/* الصوت: نطق (TTS) وتعرّف على الكلام (ASR) — مع بدائل واضحة لو المتصفح مش داعم. */

let soundOn = true;
export function setSoundEnabled(v) {
  soundOn = Boolean(v);
  if (!soundOn && typeof window !== "undefined" && "speechSynthesis" in window) {
    try { window.speechSynthesis.cancel(); } catch (e) {}
  }
}
export function soundEnabled() { return soundOn; }

export const tts = {
  _unlocked: false,
  get supported() { return typeof window !== "undefined" && "speechSynthesis" in window; },
  /* فتح الصوت على الموبايل: لازم أول ضغطة من المستخدم */
  unlock() {
    if (!this.supported || this._unlocked) return;
    try {
      const u = new SpeechSynthesisUtterance(" ");
      u.volume = 0;
      u.lang = "en-US";
      window.speechSynthesis.speak(u);
      this._unlocked = true;
    } catch (e) {}
  },
  speak(text, opts = {}) {
    if (!this.supported || !soundOn) return false;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = opts.lang || "en-US";
      u.rate = opts.rate || 1;
      u.pitch = opts.pitch || 1;
      const voices = window.speechSynthesis.getVoices();
      const en = voices.find(v => /en[-_](US|GB)/i.test(v.lang));
      if (en) u.voice = en;
      if (opts.onend) u.onend = opts.onend;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  },
  cancel() { if (this.supported) window.speechSynthesis.cancel(); }
};

export const asr = {
  get Ctor() {
    if (typeof window === "undefined") return null;
    return window.SpeechRecognition || window.webkitSpeechRecognition || null;
  },
  get supported() { return Boolean(this.Ctor); },
  create(opts = {}) {
    const Ctor = this.Ctor;
    if (!Ctor) return null;
    const rec = new Ctor();
    rec.lang = opts.lang || "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    return rec;
  }
};

export function normalizeWord(w) {
  return (w || "").toLowerCase().replace(/[^a-z']/g, "");
}

function lev(a, b) {
  if (a === b) return 0;
  const m = a.length, n = b.length;
  if (!m) return n; if (!n) return m;
  let prev = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    const cur = [i];
    for (let j = 1; j <= n; j++) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    prev = cur;
  }
  return prev[n];
}

/* مقارنة اللي اتقال بالجملة الأصلية */
export function compareSpeech(target, spoken) {
  const tw = target.split(/\s+/).map(normalizeWord).filter(Boolean);
  const sw = spoken.split(/\s+/).map(normalizeWord).filter(Boolean);
  const used = new Array(sw.length).fill(false);
  const words = tw.map(w => {
    let idx = sw.findIndex((s, i) => !used[i] && s === w);
    if (idx < 0 && w.length > 3) {
      idx = sw.findIndex((s, i) => !used[i] && lev(s, w) <= 1);
    }
    if (idx >= 0) { used[idx] = true; return { w, ok: true, heard: sw[idx] }; }
    return { w, ok: false, heard: null };
  });
  const correct = words.filter(x => x.ok).length;
  return {
    words,
    total: tw.length,
    correct,
    score: tw.length ? Math.round((correct / tw.length) * 100) : 0,
    missed: words.filter(x => !x.ok).map(x => x.w)
  };
}

/* نغمة صغيرة من Web Audio — من غير أي ملف صوتي.
   بتشتغل بس بعد ضغطة من المستخدم (زي أي صوت في المتصفح). */
export const chime = {
  ctx: null,
  play(kind = "poke", volume = 0.055) {
    if (!soundOn) return false;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!this.ctx) this.ctx = new AC();
      if (this.ctx.state === "suspended") this.ctx.resume();
      const now = this.ctx.currentTime;
      const notes = kind === "day" ? [523.25, 659.25, 783.99, 1046.5]
        : kind === "task" ? [659.25, 880]
        : kind === "kids" ? [783.99, 1046.5]
        : [523.25, 659.25];
      notes.forEach((f, i) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = "sine";
        o.frequency.value = f;
        const t = now + i * 0.085;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(volume, t + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.30);
        o.connect(g).connect(this.ctx.destination);
        o.start(t);
        o.stop(t + 0.32);
      });
      return true;
    } catch (e) { return false; }
  }
};
