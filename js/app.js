import { store, dayKey, addDays } from "./store.js";
import { SKILLS, LEVELS, ROADMAP, SHOWS, SHOWS_NOTE, SENTENCES, GLOSSARY, TEST, KIDS, EAR, CHALLENGES, challengeOfDay } from "./data.js";
import { SKILLS_T, SKILL_LABEL, PER_SKILL, TOTAL_Q, DIFF_LABEL, BANK, startRun, nextQuestion, record, scoreRun, scoreWriting, levelFor } from "./test.js";
import { buildStageQuiz, quizVerdict } from "./quiz.js";
import { BRAND } from "./brand.js";
import { bearSVG, bearStage } from "./bear.js";
import { tts, asr, compareSpeech, chime, setSoundEnabled } from "./speech.js";
import { placeCups, cupSVG, cupAt, daysToNextCup, cupLabel, TIERS, CUP_TOTAL } from "./cups.js";

const appEl = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = () => store.get();
const lvl = () => S().level || "beginner";
const levelObj = id => LEVELS.find(l => l.id === id) || LEVELS[0];
const allItems = id => (ROADMAP[id] || []).flatMap(st => st.items);
const findItem = id => allItems(lvl()).find(i => i.id === id) || Object.keys(ROADMAP).flatMap(k => allItems(k)).find(i => i.id === id);
const bearName = () => (S().settings && S().settings.bearName) || BRAND.bearName;
const visitorName = () => (S().settings && S().settings.name) || "";
const nameAsked = () => Boolean(S().settings && S().settings.nameAsked);
const route = () => (location.hash.replace(/^#\/?/, "") || "").trim() || (S().level ? "today" : "start");

const NAV = [
  { id: "today", label: "النهاردة", icon: "☀️" },
  { id: "roadmap", label: "الرودماب", icon: "🗺️" },
  { id: "read", label: "القراءة", icon: "🎤" },
  { id: "listen", label: "الاستماع", icon: "🎧" },
  { id: "vocab", label: "قاموسك", icon: "📚" }
];

const MSG = {
  task: [
    "خلصتيها. الخطوة دي بتتحسب حتى لو حسّيتي إنها صغيرة.",
    "تمام. المهم إنك عملتيها النهاردة، مش إنك عملتيها كاملة.",
    "دي بالظبط الحاجة اللي بتتحول بعدين لسهولة في الكلام من غير ترجمة.",
    "خطوة واحدة كفاية عشان اليوم يبقى مش صفر.",
    "التكرار هو اللي بيفرق، مش الشدة. ودي واحدة.",
    "شغلك على الحاجة دي هيرجعلك بعد أسبوع بشكل تاني خالص."
  ],
  day: [
    "٣ من ٣. النهاردة يوم كامل، وده اللي بتبني عليه الأيام اللي جاية.",
    "خلصتي اللي وراكي النهاردة. ارتاحي، بكرة في خطوة تانية.",
    "اليوم كله خلص. مش محتاجة تعملي أكتر من كده."
  ]
};
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const ar = v => String(v).replace(/\d/g, d => "٠١٢٣٤٥٦٧٨٩"[d]);

const BEAR_LINES = {
  adult: {
    poke: ["Nice work. Keep going.", "One more step.", "Good to see you.", "Small steps add up.", "You are doing fine."],
    task: ["Nice work.", "One step done.", "That is progress.", "Good. Keep it steady."],
    day: ["That is the whole day. Well done.", "All three done. That counts.", "Good day's work."],
    streak: ["A few days in a row now. That is how it sticks.", "The streak is growing. Quietly, steadily."],
    cup: ["A full week, seven days running. Quietly proud of you.", "That is a week of showing up. It counts.", "Seven days. This is how it turns into a habit."],
    write: ["Saved. Writing is where you find out what you actually know.", "That is in your notebook now. Keep it.", "Good. Written words stay longer than read ones."],
    sad: ["وحشتني… فينك؟", "افتقدتك الفترة اللي فاتت.", "وحشتني. نكمل من هنا؟"]
  },
  kids: {
    poke: ["Hi there!", "Let's go!", "One small step.", "Ready when you are."],
    task: ["Good job!", "Yay! You did it!", "Nice work!"],
    day: ["Yay! You did it!", "Amazing. The whole day is done.", "See you tomorrow!"],
    streak: ["You are on a roll!"],
    cup: ["Wow! A new cup!", "Yay! Seven days! Here is a cup for you!"],
    write: ["Wow! You wrote that yourself!", "That is your writing. I am keeping it safe.", "Bravo! Every word you write makes the next one easier."],
    sad: ["وحشتني… فينك؟", "افتقدتك الفترة اللي فاتت."]
  }
};
const lastLine = {};
function pickLine(pool, key) {
  const arr = pool[key] || pool.poke;
  let line = arr[Math.floor(Math.random() * arr.length)];
  if (arr.length > 1 && line === lastLine[key]) line = arr[(arr.indexOf(line) + 1) % arr.length];
  lastLine[key] = line;
  return line;
}

function miniBear(size = 46) {
  return `<span class="mini-bear" aria-hidden="true">${bearSVG({ size, mood: "idle", stage: 1 })}</span>`;
}

/* كلام تشجيع قصير بالإنجليزي — بيتقال بصوت مع التصفيقة */
const CHEERS = ["Bravo!", "Well done!", "Nice!", "You did it!", "Perfect!", "That's right!", "Great job!", "Yes!"];
let lastCheer = "";

function pickCheer() {
  let line = CHEERS[Math.floor(Math.random() * CHEERS.length)];
  if (CHEERS.length > 1 && line === lastCheer) line = CHEERS[(CHEERS.indexOf(line) + 1) % CHEERS.length];
  lastCheer = line;
  return line;
}

let cheerUntil = 0;
let cheerText = "";

function cheer(scope) {
  bearClap(scope);
  const line = pickCheer();
  cheerText = line;
  cheerUntil = Date.now() + 1800;
  const said = tts.speak(line, { lang: "en-US", rate: 0.95, pitch: 1.05 });
  if (!said) chime.play("task", 0.05);
  const bubble = document.querySelector(".bear-bubble p, .mascot-bubble p");
  if (bubble) bubble.textContent = line;
  else toast(line);
}

let clapUntil = 0;
let wrongUntil = 0;

/* اهتزاز وميل لأي إجابة غلط — على نفس الدب الظاهر */
function bearWrong(scope) {
  wrongUntil = Date.now() + 640;
  let el = null;
  if (scope && scope.querySelector) el = scope.querySelector(".bear-full");
  if (!el) {
    const all = [...document.querySelectorAll(".bear-full")];
    el = all.find(n => n.getBoundingClientRect().width > 0) || all[0] || null;
  }
  if (!el) return;
  el.classList.remove("wrong");
  void el.getBoundingClientRect();
  el.classList.add("wrong");
  clearTimeout(el._wrongT);
  el._wrongT = setTimeout(() => el.classList.remove("wrong"), 640);
}

/* تصفيقة سريعة لأي إجابة صح — بتشتغل على أي دب جسمه كامل ظاهر */
function bearClap(scope) {
  clapUntil = Date.now() + 560;
  let el = null;
  if (scope && scope.querySelector) el = scope.querySelector(".bear-full");
  if (!el) {
    const all = [...document.querySelectorAll(".bear-full")];
    el = all.find(n => n.getBoundingClientRect().width > 0) || all[0] || null;
  }
  if (!el) return;
  el.classList.remove("clap");
  void el.getBoundingClientRect();
  el.classList.add("clap");
  clearTimeout(el._clapT);
  el._clapT = setTimeout(() => el.classList.remove("clap"), 560);
}

function bearSay(kind, el) {
  const kids = document.body.classList.contains("kids-mode");
  const pool = kids ? BEAR_LINES.kids : BEAR_LINES.adult;
  const line = pickLine(pool, kind);
  const target = el || document.querySelector(".mascot-bear") || document.querySelector(".brand-bear");
  const bearEl = target ? target.querySelector(".bear") || target : null;
  if (target) {
    target.classList.add("poked");
    setTimeout(() => target.classList.remove("poked"), kids ? 700 : 420);
  }
  if (bearEl) {
    bearEl.classList.add("talking");
    setTimeout(() => bearEl.classList.remove("talking"), 1500);
  }
  const rang = chime.play(kind === "sad" ? "poke" : kind, kids ? 0.06 : 0.032);
  if (tts.supported) {
    const opts = kind === "sad" ? { lang: "ar-EG", rate: 0.95, pitch: 1 }
      : kids ? { rate: 0.95, pitch: 1.12 } : { rate: 0.9, pitch: 1 };
    setTimeout(() => tts.speak(line, opts), rang ? 170 : 0);
  } else toast(line);
}

/* ---------------- نصايح الدب في صفحة النهاردة ---------------- */
/* كل نصيحة مربوطة بقسم حقيقي في الموقع — مفيش كلام عام */
const TIPS = [
  "درس النهاردة عشر دقايق بس. ابدئي بيه، وبعدها سيبيه لبكرة.",
  "مش فاكرة كلمة؟ افتحي الكلمات وسمعيها بصوت عالي بدل ما تقريها في سرك.",
  "القراءة مش امتحان. اقري الجملة بصوت مسموع مرة، وبعدها بصي على الترجمة.",
  "الرودماب مرتّب على مستواك بالترتيب. متقفزي خطوة عشان متتوهيش.",
  "اختبار المستوى بيظبط المسار كله. لو حسيتيه صعب، اعمليه تاني بعد أسبوعين.",
  "الكاسات بتمشي بالأسابيع. يوم واحد مش كفاية، بس كل يوم بيضيف.",
  "الكتابة أهم من السرعة: جملة واحدة مكتوبة صح أحسن من عشرة محفوظة.",
  "الاستماع شغّليه وانتي ماشية. الودن بتتعلم من غير مجهود منك.",
  "متعمليش كل حاجة مرة واحدة. مهمة واحدة في اليوم والكلام بيكمل.",
  "الغلط جزء من التعلم، مش علامة عليكِ. كملي وبس.",
  "لو تعبتي، خدي راحة يوم. السلسلة مش أهم من دماغك.",
  "كلمة جديدة كل يوم = ٣٦٥ كلمة في السنة. ده الفرق كله."
];

let tipIdx = 0;
let tipTimer = null;

function tipClosed() {
  try { return sessionStorage.getItem("bibo.tipclosed") === "1"; } catch (e) { return false; }
}

function setTip(i) {
  const card = document.querySelector("[data-tipcard]");
  if (!card) return;
  const el = card.querySelector("[data-tiptext]");
  if (!el) return;
  tipIdx = ((i % TIPS.length) + TIPS.length) % TIPS.length;
  el.textContent = TIPS[tipIdx];
  el.classList.remove("tip-fade");
  void el.offsetWidth;
  el.classList.add("tip-fade");
}

function nextTip() { setTip(tipIdx + 1); }

function startTips() {
  clearInterval(tipTimer);
  tipTimer = null;
  const card = document.querySelector("[data-tipcard]");
  if (!card || card.hidden) return;
  tipTimer = setInterval(nextTip, 8000);
}

/* ---------------- اليوم ---------------- */
async function ensureDaily() {
  const s = S();
  const today = dayKey();
  if (s.daily.date === today && s.daily.items.length) return;
  const remaining = allItems(s.level).filter(i => !store.isDone(i.id));
  const chosen = [];
  const usedSkills = new Set();
  for (const it of remaining) {
    if (chosen.length >= 3) break;
    if (usedSkills.has(it.skill)) continue;
    chosen.push(it.id); usedSkills.add(it.skill);
  }
  for (const it of remaining) {
    if (chosen.length >= 3) break;
    if (!chosen.includes(it.id)) chosen.push(it.id);
  }
  await store.setDaily(chosen);
}

function greeting() {
  const h = new Date().getHours();
  if (h < 5) return "لسه صاحية؟";
  if (h < 12) return "صباح الخير";
  if (h < 17) return "مساء الخير";
  return "مساء الخير";
}

function skillBar(skillId, done, total) {
  const sk = SKILLS[skillId];
  const pct = total ? Math.round((done / total) * 100) : 0;
  return `<div class="skill-row">
    <div class="skill-row-top"><span class="skill-name">${sk.icon} ${sk.ar}</span><span class="muted small">${ar(done)} من ${ar(total)}</span></div>
    <div class="bar"><span style="width:${pct}%;background:${sk.color}"></span></div>
  </div>`;
}

/* ---------------- الشاشات ---------------- */

const views = {};

views.start = () => `
  <section class="onboard">
    <div class="hero">
      <div class="hero-bear">${bearSVG({ size: 96, mood: "idle", stage: 0 })}</div>
      <span class="pill"><span class="dot"></span> ${BRAND.tagline}</span>
      <h1>إنجليزي <span class="grad">كل يوم</span>، مع بيبو</h1>
      <p class="lead">اختاري مستواك، وخدي ٣ مهام صغيرة النهاردة. بيبو معاك — مش كورسات طويلة، خطوات بتخلص في ربع ساعة.</p>
    </div>

    ${!nameAsked() ? `<div class="card name-ask">
      <strong>قبل ما نبدأ — تحبي أسميك إيه؟</strong>
      <p class="muted small">الاسم بيتحفظ على الجهاز ده لوحده، ومش بيتبعت لأي حد. لو مش عايزة، دوسي تخطي.</p>
      <input id="visitor" class="name-input" type="text" maxlength="16" placeholder="اسمك (اختياري)" />
      <div class="name-actions">
        <button class="btn primary" data-savevisitor>تمام</button>
        <button class="btn ghost" data-skipvisitor>تخطي</button>
      </div>
    </div>` : ""}

    <div class="levels">
      ${LEVELS.map(l => `
        <button class="level-card" data-level="${l.id}">
          <div class="level-top"><strong>${l.name}</strong><span class="badge">${l.sub}</span></div>
          <p>${l.line}</p>
        </button>`).join("")}
    </div>

    <button class="btn ghost wide" data-go="test">مش عارفة مستواك؟ اختبار مستوى حقيقي (٢٥ سؤال)</button>

    <a class="kids-entry" href="#/kids">
      <span class="kids-emoji">🧸</span>
      <div class="kids-entry-text">
        <strong>مساحة الأطفال</strong>
        <p>مسارات ٣–٥ · ٦–٨ · ٩–١٢</p>
      </div>
      <span class="chev">‹</span>
    </a>
  </section>`;

let sadLine = null, sadLineFor = null;
function sadMessage(last) {
  if (sadLineFor !== last) {
    const kids = document.body.classList.contains("kids-mode");
    sadLine = pickLine(kids ? BEAR_LINES.kids : BEAR_LINES.adult, "sad");
    sadLineFor = last;
  }
  return sadLine;
}

function isAway(s) {
  const st = s.streak || {};
  if (!st.last) return false;
  if (st.lastAt) return Date.now() - Date.parse(st.lastAt) > 24 * 60 * 60 * 1000;
  return st.last !== dayKey() && st.last !== addDays(dayKey(), -1);
}

views.today = () => {
  const s = S();
  const items = s.daily.items.map(findItem).filter(Boolean);
  const doneCount = s.daily.done.length;
  const total = items.length || 3;
  const pct = Math.round((doneCount / total) * 100);
  const due = store.dueWords().length;
  const st = s.streak;

  return `
  <section class="today">
    <div class="greet">
      <div>
        <p class="muted small">${new Date().toLocaleDateString("ar-EG", { weekday: "long", day: "numeric", month: "long" })}</p>
        <h1>${greeting()}${visitorName() ? "، " + esc(visitorName()) : ""}</h1>
      </div>
    </div>

    ${!nameAsked() ? `<div class="card name-ask">
      <strong>أهلاً! تحبي أسميك إيه؟</strong>
      <p class="muted small">الاسم بيتحفظ على الجهاز ده لوحده، ومش بيتبعت لأي حد. لو مش عايزة، دوسي تخطي.</p>
      <input id="visitor" class="name-input" type="text" maxlength="16" placeholder="اسمك (اختياري)" />
      <div class="name-actions">
        <button class="btn primary" data-savevisitor>تمام</button>
        <button class="btn ghost" data-skipvisitor>تخطي</button>
      </div>
    </div>` : ""}

    ${(() => {
      const stage = bearStage(Object.keys(s.done).length);
      const away = isAway(s);
      const mood = doneCount >= total && total ? "cheer" : doneCount ? "happy" : away ? "sad" : "idle";
      const line = doneCount >= total && total
        ? "خلصنا النهاردة. أنا مبسوط بجد — بكرة نكمل."
        : doneCount
          ? "خطوة عدت. كمان واحدة وأنا هعمل احتفال صغير."
          : away
            ? sadMessage(s.streak.last)
            : `أنا ${bearName()}. خدي أول مهمة وأنا هستناك.`;
      return `<div class="mascot">
        <div class="mascot-bear" data-bearpoke="today">${bearSVG({ size: 76 + stage * 14, mood, stage })}</div>
        <div class="mascot-bubble"><strong>${bearName()}</strong><p dir="auto">${line}</p></div>
      </div>
      <div class="tip-card" data-tipcard ${tipClosed() ? "hidden" : ""}>
        <div class="tip-head">
          <span class="tip-badge">💡 نصيحة من ${bearName()}</span>
          <button class="tip-x" type="button" data-tipclose aria-label="إغلاق النصيحة">×</button>
        </div>
        <p class="tip-text" data-tiptext dir="auto">${TIPS[tipIdx % TIPS.length]}</p>
      </div>`;
    })()}

    <div class="streak-card">
      <div class="streak-main">
        <span class="streak-flame">${st.count ? "🔥" : "🌱"}</span>
        <div>
          <strong>${st.count ? `${ar(st.count)} ${st.count === 1 ? "يوم" : "أيام"} ورا بعض` : "النهاردة أول يوم"}</strong>
          <p class="muted small">${st.count ? "كل يوم بتعملي فيه حاجة، السلسلة بتكبر لوحدها." : "أول خطوة هي الأصعب، والباقي بيمشي."}</p>
        </div>
      </div>
      ${S().points ? `<div class="streak-points">⭐ ${ar(S().points)} نقطة</div>` : ""}
      <div class="streak-days">
        ${[0, 1, 2, 3, 4, 5, 6].map(i => `<span class="day-dot ${i < Math.min(st.count, 7) ? "on" : ""}"></span>`).join("")}
      </div>
    </div>

    ${cupsEntry()}

    <div class="card progress-card">
      <div class="progress-top">
        <strong>مهام النهاردة</strong>
        <span class="muted small">${ar(doneCount)} من ${ar(total)}</span>
      </div>
      <div class="bar big"><span style="width:${pct}%"></span></div>
      <p class="muted small">${doneCount === 0 ? "٣ مهام صغيرة، كل واحدة حوالي ربع ساعة." : doneCount >= total ? "خلصتي النهاردة كله. ده يوم كامل." : `فاضل ${ar(total - doneCount)} بس.`}</p>
    </div>

    <div class="tasks">
      ${items.map(it => {
        const done = s.daily.done.includes(it.id);
        const sk = SKILLS[it.skill];
        return `<article class="task ${done ? "done" : ""}" style="--sk:${sk.color}">
          <div class="task-head">
            <span class="task-skill">${sk.icon} ${sk.ar}</span>
            <span class="task-time">${ar(it.duration)}</span>
          </div>
          <h3>${it.title}</h3>
          <p class="task-do">${it.task}</p>
          ${WRITE_SKILLS.includes(it.skill) ? writeField(it.id) : ""}
          <div class="task-actions">
            <button class="check ${done ? "on" : ""}" data-daily="${it.id}" aria-label="خلصتها">
              <span>${done ? "✓" : ""}</span> ${done ? "خلصتها" : "علّميها كخلاص"}
            </button>
            ${it.url ? `<a class="link-src" href="${it.url}" target="_blank" rel="noopener">افتحي المصدر ↗</a>` : ""}
          </div>
        </article>`;
      }).join("")}
    </div>

    <a class="challenge-card ${store.challengeDone() ? "done" : ""}" href="#/challenge">
      <span class="ch-emoji">${store.challengeDone() ? "✅" : "⚡"}</span>
      <div>
        <strong>تحدي النهاردة: ${challengeOfDay(dayKey()).title}</strong>
        <p>${store.challengeDone() ? "خلصتيه. النقطة محسوبة." : "٥ دقايق · نقطة لما تخلصيه"}</p>
      </div>
      <span class="chev">‹</span>
    </a>

    ${due > 0 ? `<a class="vocab-nudge" href="#/vocab">
      <span class="vn-emoji">🔁</span>
      <div><strong>${ar(due)} كلمة مستنية المراجعة</strong><p>٣ دقايق وهتفضل في دماغك.</p></div>
      <span class="chev">‹</span>
    </a>` : ""}

    <div class="encourage">
      <span>${doneCount >= total && total ? "🎉" : "🤍"}</span>
      <p>${doneCount >= total && total ? pick(MSG.day) : doneCount ? "خطوة كمان وتخلصي النهاردة." : "ابدئي بأي واحدة. الترتيب مش مهم."}</p>
    </div>

    <div class="quick">
      <a class="quick-btn" href="#/read"><span>🎤</span>قراءة بصوت عالي</a>
      <a class="quick-btn" href="#/ear"><span>🚶‍♀️</span>جلسة صوت للطريق</a>
      <a class="quick-btn" href="#/listen"><span>🎧</span>اسماعي حاجة</a>
    </div>
  </section>`;
};

const WRITE_SKILLS = ["writing", "spelling"];

function writeField(id, opts = {}) {
  const { kids = false, placeholder = "" } = opts;
  const note = store.getNote(id);
  const words = note && note.text ? note.text.trim().split(/\s+/).filter(Boolean).length : 0;
  return `<div class="write-box">
    <label class="write-label" for="w-${esc(id)}">${kids ? "اكتبي هنا" : "دفترك"}</label>
    <textarea id="w-${esc(id)}" class="write-area" dir="auto" data-write="${esc(id)}" rows="4" enterkeyhint="done"
      placeholder="${esc(placeholder || (kids ? "اكتبي اللي عايزاه…" : "اكتبي هنا — الجمل بتاعتك"))}">${esc(note ? note.text : "")}</textarea>
    <div class="write-actions">
      <button class="btn ${kids ? "primary" : "ghost"} sm" data-write-save="${esc(id)}">${kids ? "خلّصت ✓" : "حفظ في الدفتر"}</button>
      <span class="muted small" data-writesaved>${note && note.text ? `اتحفظ · ${ar(words)} كلمة` : (kids ? "اكتبي ولو كلمة واحدة" : "الكتابة بتتحفظ على الجهاز")}</span>
    </div>
  </div>`;
}

function cupsEntry() {
  const count = store.cupCount();
  const left = daysToNextCup(S().streak.count || 0);
  const next = cupAt(count + 1);
  const tier = next ? next.tier : "big";
  const label = count
    ? `${ar(count)} كأس · فاضل ${ar(left)} ${left === 1 ? "يوم" : "أيام"} على ${cupLabel(tier)}`
    : `أول كأس بعد ${ar(left)} ${left === 1 ? "يوم" : "أيام"} — كل أسبوع كامل بكأس`;
  return `<a class="cups-entry" href="#/cups">
    <span class="ce-cup">${cupSVG(tier, { size: 46, filled: false, id: "entry" })}</span>
    <div><strong>خزانة الكاسات</strong><p>${label}</p></div>
    <span class="chev">‹</span>
  </a>`;
}

views.cups = () => {
  const s = S();
  const level = lvl();
  const count = store.cupCount(level);
  const log = store.cupLog(level);
  const stages = placeCups(count);
  const road = ROADMAP[level] || [];
  const topped = count >= CUP_TOTAL;
  const left = daysToNextCup(s.streak.count || 0);
  const nextCup = cupAt(count + 1);
  const lastCup = count ? cupAt(count) : null;
  const inWeek = s.streak.count ? (s.streak.count % 7 === 0 ? 7 : s.streak.count % 7) : 0;
  const dateOf = idx => {
    const e = log.find(c => c.index === idx);
    return e && e.at ? new Date(e.at).toLocaleDateString("ar-EG", { day: "numeric", month: "long" }) : "";
  };

  return `
  <section class="cups">
    <div class="page-head">
      <div>
        <h1>خزانة الكاسات</h1>
        <p class="muted">${levelObj(level).name} · ${ar(count)} من ${ar(CUP_TOTAL)} كأس</p>
      </div>
      <button class="btn ghost sm" data-go="today">النهاردة</button>
    </div>

    <div class="cup-hero">
      <div class="cup-hero-art">${cupSVG(lastCup ? lastCup.tier : "brass", { size: 104, filled: Boolean(lastCup), id: "hero" })}</div>
      <div class="cup-hero-text">
        <strong>${topped ? "خدتي كأس المستوى الكبير" : lastCup ? `آخر كأس: ${TIERS[lastCup.tier].ar}` : "لسه مفيش كاسات"}</strong>
        <p>${topped
          ? "خلصتي كل مراحل المستوى ده."
          : `فاضل ${ar(left)} ${left === 1 ? "يوم" : "أيام"} على ${nextCup ? cupLabel(nextCup.tier) : "الكأس الجاي"}`}</p>
        <div class="cup-week">${[0, 1, 2, 3, 4, 5, 6].map(i => `<span class="cw-dot ${i < inWeek ? "on" : ""}"></span>`).join("")}</div>
        <span class="muted small">كل أسبوع ٧ أيام فيهم مهمة واحدة على الأقل = كأس. يوم يفوت، الأسبوع يبدأ من أول.</span>
      </div>
    </div>

    ${stages.map((st, i) => {
      const meta = road[i] || { title: `المرحلة ${i + 1}`, weeks: "" };
      return `<article class="cup-stage ${st.complete ? "done" : ""} ${st.open ? "" : "locked"}">
        <div class="cup-stage-head">
          <span class="cs-num">${ar(i + 1)}</span>
          <div class="cs-text">
            <strong>${esc(meta.title)}</strong>
            <p class="muted small">${st.open ? `${ar(esc(meta.weeks || ""))}${meta.weeks ? " · " : ""}${ar(st.earned)} من ${ar(st.need)} كأس` : "بتفتح لما المرحلة اللي قبلها تخلص"}</p>
          </div>
          ${st.complete ? `<span class="cs-badge">مكتملة ✓</span>` : st.open ? "" : `<span class="cs-lock">🔒</span>`}
        </div>
        <div class="cup-row">
          ${st.cups.map(c => `<div class="cup-cell ${c.filled ? "filled" : "empty"}">
            ${cupSVG(c.tier, { size: 58, filled: c.filled, id: `${i}-${c.index}` })}
            <span class="cup-name">${TIERS[c.tier].ar}</span>
            <span class="cup-when">${c.filled ? dateOf(c.index) : st.open ? "محتاجة أسبوع كامل" : "مقفولة"}</span>
          </div>`).join("")}
        </div>
      </article>`;
    }).join("")}

    ${topped ? `<div class="card cup-next">
      <strong>المستوى ده خلص 🎉</strong>
      <p class="muted small">الكأس الكبير معناه إنك عديتي كل مراحل ${levelObj(level).name}. المستوى اللي بعده مستنيكي.</p>
      <a class="btn primary wide" href="#/start">اختاري المستوى اللي بعده</a>
    </div>` : ""}
  </section>`;
};

function showCupEarned(cup) {
  const tier = (cupAt(cup.index) || {}).tier || "brass";
  const kids = document.body.classList.contains("kids-mode");
  const el = document.createElement("div");
  el.className = "cup-modal";
  el.innerHTML = `<div class="cup-modal-card">
    <div class="cm-art">${cupSVG(tier, { size: 128, id: "earn" })}</div>
    <h2>${cupLabel(tier)}</h2>
    <p class="cm-line">${kids ? "سبع أيام ورا بعض. كأس جديد ليكي!" : "أسبوع كامل ورا بعض. ده مش صغير خالص."}</p>
    <p class="muted small">كأس ${ar(cup.index)} من ${ar(CUP_TOTAL)} في مستوى ${esc(levelObj(cup.level).name)}. اللي بعده بيحتاج أسبوع كمان.</p>
    <button class="btn primary wide" data-cupclose>تمام</button>
  </div>`;
  document.body.appendChild(el);
  el.querySelector("[data-cupclose]").onclick = () => el.remove();
  el.onclick = e => { if (e.target === el) el.remove(); };
  if (kids) celebrate();
  bearSay("cup");
}

views.roadmap = () => {
  const s = S();
  const stages = ROADMAP[s.level];
  const items = allItems(s.level);
  const doneTotal = items.filter(i => store.isDone(i.id)).length;
  const pct = Math.round((doneTotal / items.length) * 100);
  const perSkill = {};
  for (const k of Object.keys(SKILLS)) {
    const list = items.filter(i => i.skill === k);
    perSkill[k] = { done: list.filter(i => store.isDone(i.id)).length, total: list.length };
  }

  return `
  <section class="roadmap">
    <div class="page-head">
      <div>
        <h1>الرودماب</h1>
        <p class="muted">${levelObj(s.level).name} · ${levelObj(s.level).sub} — ${ar(stages.length)} مراحل</p>
      </div>
      <button class="btn ghost sm" data-go="start">تغيير</button>
    </div>

    ${cupsEntry()}

    <div class="card overall">
      <div class="progress-top"><strong>المستوى كله</strong><span class="muted small">${ar(doneTotal)} من ${ar(items.length)}</span></div>
      <div class="bar big"><span style="width:${pct}%"></span></div>
      <div class="skills">${Object.keys(SKILLS).map(k => skillBar(k, perSkill[k].done, perSkill[k].total)).join("")}</div>
    </div>

    <div class="stages">
      ${stages.map((st, idx) => {
        const stDone = st.items.filter(i => store.isDone(i.id)).length;
        return `<section class="stage">
          <div class="stage-head">
            <span class="stage-num">${idx + 1}</span>
            <div class="stage-title">
              <h2>${st.title}</h2>
              <p class="muted small">${ar(st.weeks)} · ${ar(stDone)} من ${ar(st.items.length)}</p>
            </div>
          </div>
          <p class="stage-goal">${st.goal}</p>
          <div class="stage-items">
            ${st.items.map(it => {
              const done = store.isDone(it.id);
              const sk = SKILLS[it.skill];
              return `<article class="item ${done ? "done" : ""}">
                <button class="tick ${done ? "on" : ""}" data-item="${it.id}" aria-label="تم؟">${done ? "✓" : ""}</button>
                <div class="item-body">
                  <div class="item-top"><span class="task-skill" style="color:${sk.color}">${sk.icon} ${sk.ar}</span><span class="muted small">${ar(it.duration)}</span></div>
                  <h3>${it.title}</h3>
                  <p class="item-desc">${it.desc}</p>
                  <p class="item-task">${it.task}</p>
                  ${WRITE_SKILLS.includes(it.skill) ? writeField(it.id) : ""}
                  ${it.url ? `<a class="link-src" href="${it.url}" target="_blank" rel="noopener">${it.source} ↗</a>` : ""}
                </div>
              </article>`;
            }).join("")}
          </div>
          <div class="stage-quiz">
            ${store.quizResult(st.id)
              ? `<span class="badge">نتيجتك: ${ar(store.quizResult(st.id).score)} من ${ar(store.quizResult(st.id).total)}</span>`
              : `<span class="muted small">امتحان المرحلة · ٨ أسئلة</span>`}
            <a class="btn ghost sm" href="#/quiz/${st.id}">${store.quizResult(st.id) ? "عيدي الامتحان" : "ابدئي الامتحان"}</a>
          </div>
        </section>`;
      }).join("")}
    </div>
  </section>`;
};

views.listen = () => {
  const s = S();
  const shows = SHOWS[s.level];
  return `
  <section class="listen">
    <div class="page-head"><div><h1>الاستماع</h1><p class="muted">${levelObj(s.level).name} · حاجات تستاهل وقتك</p></div></div>
    <p class="note">${SHOWS_NOTE}</p>
    <div class="shows">
      ${shows.map(sh => `<article class="show">
        <div class="show-top">
          <span class="badge">${sh.kind}</span>
          <span class="diff diff-${sh.difficulty.replace(/\s.*/, "")}">${sh.difficulty}</span>
        </div>
        <h3>${sh.title}</h3>
        <p>${sh.why}</p>
        <div class="show-foot">
          <span class="muted small">${sh.where}</span>
          ${sh.url ? `<a class="link-src" href="${sh.url}" target="_blank" rel="noopener">افتحي ↗</a>` : ""}
        </div>
      </article>`).join("")}
    </div>
  </section>`;
};

/* ---------------- القراءة بصوت عالي ---------------- */

const READ_NEXT_LEVEL = { beginner: "intermediate", intermediate: "fluency", fluency: null };
let readIdx = null;
let readFor = null;
let readState = { status: "idle", result: null, heard: "", error: "" };

function readKey() { return lvl(); }
function readList() { return SENTENCES[lvl()] || SENTENCES.beginner; }
function readSync() {
  const list = readList();
  const st = store.readState(readKey());
  if (readFor !== readKey() || readIdx === null || readIdx > list.length) {
    readFor = readKey();
    readIdx = Math.max(0, Math.min(st.pos, list.length));
  }
  return { list, st };
}

function wordsHtml(text) {
  return text.split(/(\s+)/).map(tok => {
    if (/^\s+$/.test(tok)) return tok;
    const clean = tok.replace(/[^A-Za-z']/g, "");
    if (!clean) return esc(tok);
    return `<span class="w" data-word="${esc(clean.toLowerCase())}">${esc(tok)}</span>`;
  }).join("");
}

views.read = () => {
  const { list, st } = readSync();
  const supported = asr.supported;
  const r = readState.result;
  const cleared = readIdx >= list.length;
  const sentence = cleared ? "" : list[readIdx];
  const pct = Math.round((readIdx / list.length) * 100);
  const nextLevel = READ_NEXT_LEVEL[lvl()];
  const nextName = nextLevel ? (LEVELS.find(l => l.id === nextLevel) || {}).name : "";

  return `
  <section class="read">
    <div class="page-head"><div><h1>قراءة بصوت عالي</h1><p class="muted">اقرئي الجملة، والموقع يقولك الكلمات اللي مش واضحة</p></div>${miniBear(44)}</div>

    <div class="read-meta">
      <span class="read-count">${cleared ? `خلصتي الـ${ar(list.length)} جملة` : `جملة ${ar(readIdx + 1)} من ${ar(list.length)}`}</span>
      <span class="muted small">${ar(st.done)} قراءة كاملة</span>
    </div>
    <div class="bar"><span style="width:${pct}%"></span></div>

    <div class="chips chip-strip">
      ${list.map((_, i) => `<button class="chip ${i === readIdx ? "on" : ""} ${i < readIdx ? "passed" : ""}" data-sentence="${i}">${i + 1}</button>`).join("")}
    </div>

    ${r ? `<div class="read-result">
        <div class="rr-head">
          <strong>نتيجة القراءة · جملة ${ar(r.idx + 1)}</strong>
          <button class="icon-btn" data-readclose aria-label="إغلاق النتيجة">✕</button>
        </div>
        <div class="score ${r.score >= 80 ? "good" : r.score >= 50 ? "mid" : "low"}">${r.score}%</div>
        <p class="muted small">${r.correct} من ${r.total} كلمة واضحة</p>
        <div class="word-chips">
          ${r.words.map(w => `<span class="wchip ${w.ok ? "ok" : "bad"}" data-say="${esc(w.w)}">${esc(w.w)}</span>`).join("")}
        </div>
        <p class="muted small">${r.missed.length ? "الكلمات المعلّمة بالأحمر مش واضحة — دوسي عليها تسمعيها." : "كل الكلمات واضحة."}</p>
        <div class="rr-actions">
          <button class="btn ghost sm" data-readagain>🔁 الجملة دي تاني</button>
          <button class="btn ghost sm" data-readclose>إغلاق</button>
        </div>
      </div>` : ""}

    ${cleared ? `<div class="card cleared-card">
      <strong>كمّلتي الـ${ar(list.length)} جملة بتاعت المستوى ده 🎉</strong>
      <p class="muted">${nextLevel ? "تقدري تكمّلي للمستوى اللي بعده، أو تعيدي اللفة دي من الأول." : "لفّيتي المستوى ده كله. تقدري تعيدي من الأول في أي وقت."}</p>
      <div class="rr-actions">
        ${nextLevel ? `<button class="btn primary sm" data-readnextlevel>المستوى اللي بعده: ${nextName} ←</button>` : ""}
        <button class="btn ghost sm" data-readloop>لفّة تانية من الأول</button>
      </div>
    </div>` : `<div class="card read-card">
      <p class="read-sentence" dir="ltr">${wordsHtml(sentence)}</p>
      <div class="read-actions">
        <button class="btn ghost" data-speak="${esc(sentence)}">🔊 اسماعيها</button>
        ${supported
          ? `<button class="btn primary" data-record>${readState.status === "listening" ? "⏹ وقّفي التسجيل" : "🎤 اقرئيها"}</button>`
          : `<button class="btn primary" disabled>المتصفح مش بيدعم التسجيل</button>`}
      </div>
      ${!supported ? `<div class="warn">المتصفح ده مش بيدعم التعرّف على الكلام. جرّبي Chrome على الكمبيوتر أو أندرويد. تقدري تسمعي الجملة وتقارني بنفسك.</div>` : ""}
      ${readState.error ? `<div class="warn">${esc(readState.error)}</div>` : ""}
      ${readState.status === "listening" && readState.heard ? `<p class="heard">سمعت: ${esc(readState.heard)}</p>` : ""}
    </div>`}

    <div class="card tip">
      <strong>نصيحة سريعة</strong>
      <p>اقرئي الجملة بصوت عادي مش بصوت واطي. الميك بيلقط أوضح لما تبطّلي السرعة شوية.</p>
    </div>

    <p class="muted small">دوسي على أي كلمة إنجليزي في الموقع تحفظيها في قاموسك.</p>
  </section>`;
};

/* ---------------- قاموسك + المراجعة ---------------- */

let reviewQueue = null;
let reviewShow = false;

views.vocab = () => {
  const due = store.dueWords();
  const all = store.allWords();
  const q = reviewQueue;

  if (q && q.length) {
    const w = q[0];
    return `
    <section class="vocab">
      <div class="page-head"><div><h1>مراجعة الكلمات</h1><p class="muted">${ar(q.length)} فاضلة</p></div><button class="btn ghost sm" data-endreview>خلاص</button></div>
      <div class="card flash">
        <p class="flash-word">${esc(w.w)}</p>
        <button class="btn ghost sm" data-speak="${esc(w.w)}">🔊 اسمعيها</button>
        ${reviewShow ? `<p class="flash-mean">${esc(w.ar || "مفيش معنى محفوظ — اكتبيه من عندك")}</p>` : `<button class="btn ghost sm" data-reveal>أظهري المعنى</button>`}
        <div class="flash-actions">
          <button class="btn ghost" data-grade="again">نسيتها</button>
          <button class="btn ghost" data-grade="good">افتكرتها</button>
          <button class="btn primary" data-grade="easy">سهلة</button>
        </div>
      </div>
      <p class="muted small">المراجعة بترجع الكلمة بعد يوم، وبعدها ٣ أيام، وبعدها أسبوع… كل مرة بتفتكريها أسرع.</p>
    </section>`;
  }

  return `
  <section class="vocab">
    <div class="page-head"><div><h1>قاموسك</h1><p class="muted">${ar(all.length)} كلمة محفوظة · ${ar(due.length)} مستنية مراجعة</p></div></div>

    ${due.length ? `<button class="btn primary wide" data-startreview>ابدئي مراجعة ${ar(due.length)} كلمة</button>`
      : `<div class="card empty"><strong>مفيش كلمات مستنية</strong><p class="muted small">دوسي على أي كلمة إنجليزي في الموقع وهيتبقى هنا. أو ضيفي كلمة بنفسك.</p></div>`}

    <form class="add-word" data-addword>
      <input name="word" placeholder="ضيفي كلمة إنجليزي…" autocomplete="off" />
      <button class="btn primary sm" type="submit">ضيفي</button>
    </form>

    <div class="word-list">
      ${all.map(w => `<div class="word-row">
        <button class="word-say" data-speak="${esc(w.w)}">🔊</button>
        <div class="word-main"><strong>${esc(w.w)}</strong><span class="muted small">${esc(w.ar || "بدون معنى")}</span></div>
        <span class="muted small">${w.due && w.due <= dayKey() ? "مستنية" : "مجدولة"}</span>
        <button class="word-del" data-delword="${esc(w.w)}">✕</button>
      </div>`).join("")}
    </div>
  </section>`;
};

/* ---------------- جلسة صوت للطريق ---------------- */

let earIdx = 0;
let earShown = { text: false, questions: false };

views.ear = () => {
  const list = EAR[lvl()];
  const item = list[earIdx % list.length];
  return `
  <section class="ear">
    <div class="page-head"><div><h1>جلسة صوت للطريق</h1><p class="muted">٥ دقايق من غير ما تبصي على الشاشة</p></div></div>
    <div class="card ear-card">
      <p class="ear-title">${item.title}</p>
      <button class="ear-play" data-earplay>▶</button>
      <p class="muted small">دوسي شغّلي، واسماعي وانت ماشية. لما تخلص، ارجعي جاوبي.</p>
      ${earShown.text ? `<p class="ear-text">${wordsHtml(item.text)}</p>` : `<button class="btn ghost sm" data-eartext>أظهري النص</button>`}
      ${earShown.questions ? `<div class="ear-q">${item.questions.map((q, qi) => `<div class="q">
        <p>${qi + 1}. ${q.q}</p>
        <div class="opts">${q.options.map((o, oi) => `<button class="opt" data-earans="${qi}:${oi}">${o}</button>`).join("")}</div>
      </div>`).join("")}</div>` : `<button class="btn primary sm" data-earqs>الأسئلة</button>`}
    </div>
    <button class="btn ghost sm" data-earnext>جلسة تانية</button>
  </section>`;
};

/* ---------------- اختبار المستوى ---------------- */

let testRun = null;
let testPhase = "intro";
let testWriting = "";
let testResult = null;
let testCur = null;
let testSpoken = null;

views.test = () => {
  const existing = lvl();
  const existingObj = levelObj(existing);

  if (testPhase === "intro" || !testRun) {
    return `
    <section class="test">
      <div class="page-head">
        <div><h1>اختبار المستوى</h1><p class="muted">بيحدد مستواك من A1 لـ C1 — مش تخمين</p></div>
        ${miniBear(44)}
        <button class="icon-btn" data-canceltest aria-label="إغلاق">✕</button>
      </div>
      <div class="card result">
        <strong>الاختبار بيقيس إيه؟</strong>
        <p class="muted small">${ar(TOTAL_Q)} سؤال على ٤ مهارات — ${SKILLS_T.map(x => SKILL_LABEL[x]).join(" · ")} — وكمان مهمة كتابة قصيرة. الأسئلة بتبدأ سهلة وتصعّب لما تجاوبي صح، وتهدّي لما تغلطي، عشان توصلك لمستواك الحقيقي.</p>
        <p class="muted small">مفيش وقت ولا ضغط. لو مش عارفة، خمّني — النتيجة بتوجه بس.</p>
        ${existing ? `<p class="muted small">عندك دلوقتي: <strong>${existingObj.name} (${existingObj.sub})</strong> — تقدر تعيدي الاختبار، ومش هنتغيّر مستواك غير لو وافقتي.</p>` : ""}
        <button class="btn primary wide" data-teststart>يلا نبدأ</button>
        <button class="btn ghost wide" data-go="start">رجوع</button>
      </div>
    </section>`;
  }

  if (testPhase === "result" && testResult) {
    const r = testResult;
    const bandObj = levelObj(r.band.level);
    const stage = (ROADMAP[r.band.level] || [])[0];
    const w = r.writing;
    return `
    <section class="test">
      <div class="page-head"><div><h1>نتيجتك</h1><p class="muted">${ar(r.answered)} سؤال + مهمة كتابة</p></div>${miniBear(44)}</div>
      <div class="card result">
        <p class="muted">المستوى اللي طالع من إجاباتك</p>
        <h2>${bandObj.name} <span class="badge">${r.band.code}</span></h2>
        <p>${bandObj.detail}</p>
        <p class="muted small">الدرجة الموزونة ${ar(r.pct)}% · أعلى صعوبة جاوبتيها صح: ${r.topD ? DIFF_LABEL[r.topD] : "—"}</p>
      </div>

      <div class="card">
        <strong>التفصيل مهارة مهارة</strong>
        ${SKILLS_T.map(k => {
          const p = r.per[k];
          return `<div class="tskill"><span>${SKILL_LABEL[k]}</span><span class="muted small">${ar(p.correct)} من ${ar(p.n)}</span><span class="tpct">${ar(p.pct)}%</span></div>`;
        }).join("")}
        <div class="tskill"><span>كتابة</span><span class="muted small">${ar(w.words)} كلمة</span><span class="tpct">${ar(w.score)}%</span></div>
        <p class="muted small">الكتابة تقدير تقريبي بس: بنقيس الطول (${w.words} كلمة)، وكلمات الربط (because / so / but)، وفعل في الماضي، وإن الجملة تبدأ بحرف كبير وتنتهي بنقطة. مش تصحيح لغوي.</p>
      </div>

      <div class="card">
        <strong>تبدئي منين</strong>
        <p>${stage ? `أول مرحلة في ${bandObj.name}: <span dir="auto">${esc(stage.title)}</span>` : "الخريطة هتوريكي الترتيب."}</p>
        ${existing !== r.band.level ? `<div class="card warnbox">
          <p class="muted small">عندك مستوى مسجّل: <strong>${existingObj.name} (${existingObj.sub})</strong> — النتيجة بتقول <strong>${bandObj.name} (${r.band.code})</strong>. تحبي نغيّره؟</p>
          <div class="rr-actions">
            <button class="btn primary sm" data-testconfirm>غيّريه للمستوى الجديد</button>
            <button class="btn ghost sm" data-testkeep>سيبيه زي ما هو</button>
          </div>
        </div>` : `<button class="btn primary wide" data-setlevel="${r.band.level}">ابدئي من المستوى ده</button>`}
        <button class="btn ghost wide" data-go="roadmap">شوفي الخريطة</button>
        <button class="btn ghost wide" data-testagain>اختبري تاني</button>
      </div>
    </section>`;
  }

  if (testPhase === "write") {
    return `
    <section class="test">
      <div class="page-head">
        <div><h1>مهمة كتابة قصيرة</h1><p class="muted">آخر خطوة</p></div>
        ${miniBear(42)}
        <button class="icon-btn" data-canceltest aria-label="إغلاق">✕</button>
      </div>
      <div class="bar"><span style="width:100%"></span></div>
      <div class="card qcard">
        <p class="qtext" dir="ltr">Write five sentences about what you did last weekend.</p>
        <p class="muted small">مش أقل من ٢٥ كلمة. بنحسب: الطول + إنك تستخدمي because أو so أو but + فعل في الماضي + إن الكتابة تبدأ بحرف كبير وتنتهي بنقطة.</p>
        <textarea class="write-area" dir="auto" data-testwrite rows="6" placeholder="Last weekend I ...">${esc(testWriting)}</textarea>
        <button class="btn primary wide" data-testwriting>خلّصت الاختبار</button>
      </div>
    </section>`;
  }

  const q = testCur || nextQuestion(testRun);
  testCur = q;
  if (!q) { testPhase = "write"; return views.test(); }
  if (q.skill === "listening" && testSpoken !== q.id) {
    testSpoken = q.id;
    setTimeout(() => { if (testCur && testCur.id === q.id) tts.speak(q.say, { lang: "en-US", rate: 0.92 }); }, 300);
  }
  const done = testRun.asked.length;
  return `
  <section class="test">
    <div class="page-head">
      <div><h1>اختبار المستوى</h1><p class="muted">سؤال ${ar(done + 1)} من ${ar(TOTAL_Q)} · ${SKILL_LABEL[q.skill]}</p></div>
      ${miniBear(42)}
      <button class="icon-btn" data-canceltest aria-label="إلغاء الاختبار">✕</button>
    </div>
    <div class="bar"><span style="width:${Math.round((done / TOTAL_Q) * 100)}%"></span></div>
    <div class="card qcard">
      ${q.passage ? `<p class="qpassage" dir="ltr">${esc(q.passage)}</p>` : ""}
      ${q.say ? `<button class="btn ghost sm" data-saylisten="${esc(q.say)}">🔊 اسمعي الجملة</button>` : ""}
      <p class="qtext" dir="ltr">${esc(q.q)}</p>
      <div class="opts">
        ${q.options.map((o, i) => `<button class="opt" data-ans="${i}" dir="ltr">${esc(o)}</button>`).join("")}
      </div>
    </div>
    <p class="muted small">الأسئلة بتصعب وتسهّل حسب إجابتك — ده المقصود.</p>
  </section>`;
};

/* ---------------- الأطفال ---------------- */

let kidGame = null;
let bearQuiz = null;

function makeBearQuiz(age) {
  const words = KIDS[age].words;
  const options = words.slice().sort(() => Math.random() - 0.5).slice(0, 3);
  return { age, target: options[0], options, result: null };
}

const KID_SECTIONS = {
  "3-5": [
    { id: "songs", label: "أغاني", emoji: "🎵", tone: "warm" },
    { id: "words", label: "كلمات", emoji: "🐱", tone: "sky" },
    { id: "stories", label: "قصص", emoji: "📖", tone: "mint" },
    { id: "game", label: "العب", emoji: "🎯", tone: "sun" }
  ],
  "6-8": [
    { id: "letters", label: "الحروف", emoji: "🔤", tone: "warm" },
    { id: "words", label: "كلمات", emoji: "📚", tone: "sky" },
    { id: "sentences", label: "جمل", emoji: "✏️", tone: "mint" },
    { id: "game", label: "العب", emoji: "🎯", tone: "sun" }
  ],
  "9-12": [
    { id: "grammar", label: "قواعد", emoji: "📐", tone: "warm" },
    { id: "words", label: "كلمات", emoji: "🧭", tone: "sky" },
    { id: "sentences", label: "جمل", emoji: "💬", tone: "mint" },
    { id: "reading", label: "قراءة", emoji: "📖", tone: "sun" },
    { id: "writing", label: "كتابة", emoji: "✍️", tone: "warm" },
    { id: "game", label: "العب", emoji: "🎯", tone: "sun" }
  ]
};

function kidBearGame(age) {
  const quiz = bearQuiz && bearQuiz.age === age ? bearQuiz : null;
  const won = Boolean(quiz && quiz.result === "ok");
  return `<div class="bear-game">
    <div class="bear-game-head">
      <div class="bear-game-bear" data-bearpoke="kids">${bearSVG({ size: 84, mood: won ? "cheer" : "idle", stage: 1 })}</div>
      <div class="bear-bubble">
        <strong>${bearName()}</strong>
        <p dir="auto">${won ? "شكرًا! افتكرتها بفضلك." : "نسيت كلمة… تقدر تفكّرني؟"}</p>
      </div>
    </div>
    <button class="btn ghost sm" data-bearplay>🔊 اسمع الكلمة</button>
    <div class="bear-options">
      ${quiz ? quiz.options.map(o => `<button class="bear-opt" data-bearans="${esc(o.w)}">
        ${age === "9-12" ? `<span class="bo-text">${esc(o.ar)}</span>` : age === "3-5" ? `<span class="bo-emoji big">${o.emoji}</span>` : `<span class="bo-emoji">${o.emoji}</span><span class="bo-word">${esc(o.w)}</span>`}
      </button>`).join("") : ""}
    </div>
    ${won ? `<button class="btn primary sm" data-bearnext>كلمة تانية</button>` : ""}
  </div>`;
}

function kidGameCard() {
  if (!kidGame) return "";
  return `<div class="kid-game card"><p>اسمعي الكلمة واختاري الصورة</p>
    <div class="game-options">${kidGame.options.map(o => `<button class="game-opt" data-gameans="${o.w}"><span>${o.emoji}</span></button>`).join("")}</div>
    <button class="btn ghost sm" data-kidgame="${kidGame.age}">سؤال تاني</button></div>`;
}

function kidSectionBody(age, sub, data) {
  if (sub === "songs") {
    return `<h2 class="kid-h">أغاني وأناشيد</h2>
      <div class="rhymes">${data.rhymes.map((r, i) => `<div class="rhyme">
        <button class="rhyme-play" data-rhyme="${i}" aria-label="اسمعي ${esc(r.title)}">${r.emoji}</button>
        <div><strong>${esc(r.title)}</strong><p class="muted small rhyme-line" dir="ltr">${esc(r.lines[0])}</p></div>
      </div>`).join("")}</div>`;
  }
  if (sub === "words") {
    return `<h2 class="kid-h">كلمات بالصور</h2>
      <div class="kid-words">${data.words.map(w => `<button class="kid-word" data-kidword="${esc(w.w)}"><span>${w.emoji}</span><strong>${esc(w.w)}</strong><small>${esc(w.ar || "")}</small></button>`).join("")}</div>`;
  }
  if (sub === "stories") {
    return `<h2 class="kid-h">قصص قصيرة</h2>
      <div class="kid-stories">${data.stories.map((st, i) => `<div class="kid-story">
        <div class="kid-story-head">
          <span class="ks-emoji">${st.emoji}</span><strong>${esc(st.title)}</strong>
          <button class="rhyme-play" data-story="${i}" aria-label="اسمعي القصة">🔊</button>
        </div>
        <div class="kid-story-lines">${st.lines.map(l => `<button class="kid-sentence" data-kidsay="${esc(l)}">${esc(l)}</button>`).join("")}</div>
      </div>`).join("")}</div>`;
  }
  if (sub === "letters") {
    return `<h2 class="kid-h">الحروف وأصواتها</h2>
      <div class="alphabet">${data.alphabet.map(a => `<button class="letter" data-letter="${a.l}"><strong>${a.l}</strong><span>${a.emoji}</span><small>${esc(a.w)}</small></button>`).join("")}</div>`;
  }
  if (sub === "sentences") {
    return `<h2 class="kid-h">جمل قصيرة</h2>
      <div class="kid-sentences">${data.sentences.map(sn => `<button class="kid-sentence" data-kidsay="${esc(sn)}">${esc(sn)}</button>`).join("")}</div>`;
  }
  if (sub === "grammar") {
    return `<h2 class="kid-h">قواعد بسيطة</h2>
      <div class="grammar-list">${data.grammar.map(g => `<div class="grammar-card"><strong>${esc(g.title)}</strong><p>${esc(g.rule)}</p>${g.examples.map(ex => `<span class="ex" dir="ltr">${esc(ex)}</span>`).join("")}</div>`).join("")}</div>`;
  }
  if (sub === "reading") {
    const list = data.readings || [];
    const kst = store.readState(`kids-${age}`);
    const i = Math.max(0, Math.min(kst.pos, list.length - 1));
    const r = list[i];
    if (!r) return `<h2 class="kid-h">نصوص قصيرة</h2>`;
    return `<h2 class="kid-h">نصوص قصيرة</h2>
      <div class="read-meta">
        <span class="read-count">نص ${ar(i + 1)} من ${ar(list.length)}</span>
        <span class="muted small">${ar(kst.done)} نص خلصتيه</span>
      </div>
      <div class="bar"><span style="width:${Math.round((i / list.length) * 100)}%"></span></div>
      <div class="kid-reading">
        <strong>${esc(r.title)}</strong>
        <div class="kid-lines" dir="ltr">${r.lines.flatMap(l => (l.match(/[^.!?]+[.!?]+/g) || [l]).map(x => x.trim())).map(l => `<button class="kid-sentence" data-kidsay="${esc(l)}">${esc(l)}</button>`).join("")}</div>
        ${r.q && r.q.length ? `<div class="kid-questions" dir="ltr">${r.q.map(qq => `<p>${esc(qq)}</p>`).join("")}</div>` : ""}
        <button class="btn ghost sm" data-reading="${i}">🔊 اسمعي النص كله</button>
      </div>
      <div class="kid-read-nav">
        ${i > 0 ? `<button class="btn ghost sm" data-kidreadprev>→ اللي قبله</button>` : ""}
        ${i < list.length - 1 ? `<button class="btn primary sm" data-kidreadnext>اللي بعده ←</button>` : `<button class="btn ghost sm" data-kidreadloop>من الأول</button>`}
      </div>`;
  }
  if (sub === "writing") {
    return `<h2 class="kid-h">اكتبي</h2>
      <div class="kid-writes">${data.writing.map((w, i) => `<div class="kid-write">
        <p dir="auto">${esc(w.prompt)}</p>
        <small class="muted">${esc(w.hint)}</small>
        ${writeField(`kids-${age}-w${i}`, { kids: true, placeholder: "اكتبي جملتك هنا…" })}
      </div>`).join("")}</div>`;
  }
  if (sub === "game") {
    return `${kidBearGame(age)}
      ${kidGameCard() || `<button class="btn primary wide" data-kidgame="1">🎯 ابدأ اللعب</button>`}`;
  }
  return "";
}

views.kids = (sub) => {
  const s = S();
  const age = s.kids.age;
  if (!bearQuiz || bearQuiz.age !== age) bearQuiz = makeBearQuiz(age);
  const data = KIDS[age];
  document.body.classList.add("kids-mode");

  const sections = KID_SECTIONS[age] || [];
  const current = sections.find(x => x.id === sub) || null;
  const tabs = `<div class="age-tabs">${Object.keys(KIDS).map(a => `<button class="age-tab ${a === age ? "on" : ""}" data-age="${a}">${KIDS[a].label}</button>`).join("")}</div>`;
  const head = (title, backHref) => `<div class="kids-head">
      <div class="kids-title">
        <div class="kids-top"><h1>${title}</h1><a class="kid-back" href="${backHref}">رجوع</a></div>
        <p>${data.intro}</p>
      </div>
      <div class="kids-bear" data-bearpoke="kids">${bearSVG({ size: 104, mood: "cheer", stage: 1 })}</div>
    </div>`;

  if (current) {
    return `<section class="kids">
      ${head(esc(current.label), "#/kids")}
      ${tabs}
      ${kidSectionBody(age, current.id, data)}
    </section>`;
  }

  return `<section class="kids">
    ${head("مساحة الأطفال", "#/today")}
    ${tabs}
    <div class="kid-grid">
      ${sections.map(sec => `<a class="kid-card big ${sec.tone}" href="#/kids/${sec.id}">
        <span class="kid-emoji">${sec.emoji}</span><span class="kid-label">${esc(sec.label)}</span>
      </a>`).join("")}
    </div>
    ${kidBearGame(age)}
  </section>`;
};

/* ---------------- التحدي اليومي ---------------- */

views.challenge = () => {
  const ch = challengeOfDay(dayKey());
  const done = store.challengeDone();
  if (done) {
    return `
    <section class="challenge">
      <div class="page-head"><div><h1>تحدي النهاردة</h1><p class="muted">${ch.title}</p></div></div>
      <div class="card done-card">
        <span class="big-emoji">✅</span>
        <h2>خلصتيه</h2>
        <p class="muted">النقطة اتضافت. تحدي بكرة مختلف.</p>
        <a class="btn ghost wide" href="#/today">رجوع للنهاردة</a>
      </div>
    </section>`;
  }
  return `
  <section class="challenge">
    <div class="page-head"><div><h1>تحدي النهاردة</h1><p class="muted">${ch.title} · ٥ دقايق</p></div>${miniBear(44)}</div>
    <div class="card qcard">
      ${ch.audio ? `<button class="btn ghost sm" data-speak="${esc(ch.audio)}">🔊 اسمعيها</button>` : ""}
      <p class="qtext ${ch.ltr ? "ltr" : ""}">${esc(ch.prompt)}</p>
      ${ch.hint ? `<p class="muted small">${ch.hint}</p>` : ""}
      ${ch.options ? `<div class="opts">
        ${ch.options.map((o, i) => `<button class="opt ${ch.ltr ? "ltr" : ""}" data-chal-ans="${i}">${esc(o)}</button>`).join("")}
      </div>` : `<button class="btn primary wide" data-chal-say>قريتها بصوت عالي ✓</button>`}
    </div>
    <p class="muted small">التحدي بيتغير كل يوم. لو فوتتي يوم، مفيش حاجة بتضيع — بكرة في واحد تاني.</p>
  </section>`;
};

/* ---------------- امتحان المرحلة ---------------- */

let quizState = null;

views.quiz = (stageId) => {
  const s = S();
  const stages = ROADMAP[s.level];
  const stage = stages.find(st => st.id === stageId) || stages[0];
  if (!quizState || quizState.stageId !== stage.id) {
    quizState = { stageId: stage.id, idx: 0, answers: [], q: buildStageQuiz(s.level, stage) };
  }
  const qz = quizState.q;

  if (quizState.idx >= qz.questions.length) {
    const score = quizState.answers.filter((a, i) => a === qz.questions[i].a).length;
    const v = quizVerdict(score, qz.questions.length);
    const wrongSkills = [...new Set(qz.questions.filter((q, i) => quizState.answers[i] !== q.a).map(q => q.skill))];
    const review = stage.items.filter(it => wrongSkills.includes(it.skill));
    return `
    <section class="quiz">
      <div class="page-head"><div><h1>نتيجة ${stage.title}</h1><p class="muted">${v.title}</p></div></div>
      <div class="card quiz-result">
        <div class="score ${score / qz.questions.length >= .75 ? "good" : score / qz.questions.length >= .5 ? "mid" : "low"}">${ar(score)} / ${ar(qz.questions.length)}</div>
        <p>${v.line}</p>
        ${review.length ? `<div class="review">
          <strong>اللي محتاج مراجعة</strong>
          ${review.map(it => `<a class="review-item" href="${it.url || "#/roadmap"}" target="${it.url ? "_blank" : "_self"}" rel="noopener">
            <span class="task-skill" style="color:${SKILLS[it.skill].color}">${SKILLS[it.skill].icon} ${SKILLS[it.skill].ar}</span>
            <span>${it.title}</span>
          </a>`).join("")}
        </div>` : `<p class="muted small">مفيش حاجة واضحة محتاجة مراجعة.</p>`}
        <div class="quiz-actions">
          <button class="btn ghost" data-quiz-retry="${stage.id}">عيدي الامتحان</button>
          <a class="btn primary" href="#/roadmap">الرودماب</a>
        </div>
      </div>
    </section>`;
  }

  const q = qz.questions[quizState.idx];
  return `
  <section class="quiz">
    <div class="page-head">
      <div><h1>${stage.title}</h1><p class="muted">سؤال ${ar(quizState.idx + 1)} من ${ar(qz.questions.length)}</p></div>
      ${miniBear(42)}
      <button class="icon-btn" data-go="roadmap" aria-label="خروج من الامتحان">✕</button>
    </div>
    <div class="bar"><span style="width:${Math.round((quizState.idx / qz.questions.length) * 100)}%"></span></div>
    <div class="card qcard">
      ${q.audio ? `<button class="btn ghost sm" data-speak="${esc(q.audio)}">🔊 اسمعيها</button>` : ""}
      <p class="qtext ${q.ltr ? "ltr" : ""}">${esc(q.question || q.prompt)}</p>
      ${q.hint ? `<p class="muted small">${q.hint}</p>` : ""}
      <div class="opts">
        ${q.options.map((o, i) => `<button class="opt ${q.ltr ? "ltr" : ""}" data-quiz-ans="${i}">${esc(o)}</button>`).join("")}
      </div>
    </div>
    <p class="muted small">مفيش قفل ومفيش وقت. الغلط هنا بيقولك بس ترجعي لإيه.</p>
  </section>`;
};

/* ---------------- الإعدادات ---------------- */

views.settings = () => `
  <section class="settings">
    <div class="page-head"><div><h1>الإعدادات</h1><p class="muted">حاجات بسيطة، وكلها محفوظة على جهازك.</p></div></div>

    <div class="card name-card">
      <div class="name-preview">${bearSVG({ size: 72, mood: "happy", stage: 1 })}</div>
      <label class="field-label" for="bearname">اسم الدب</label>
      <p class="muted small">اسم التطبيق «${BRAND.appName}» ثابت. الدب بس هو اللي تقدر تسميه.</p>
      <input id="bearname" class="name-input" type="text" maxlength="16" value="${esc(bearName())}" placeholder="اسم الدب" onfocus="this.select()" />
      <div class="name-actions">
        <button class="btn primary" data-savebear>حفظ الاسم</button>
        <button class="btn ghost" data-resetbear>رجّعه «${BRAND.bearName}»</button>
      </div>
      <p class="muted small">الاسم بيظهر في كل مكان بيتكلم فيه الدب.</p>
    </div>

    <div class="card name-card">
      <label class="field-label" for="visitorname">اسمك إنتي</label>
      <p class="muted small">بيظهر في التحية بس، ومحفوظ على الجهاز ده لوحده.</p>
      <input id="visitorname" class="name-input" type="text" maxlength="16" value="${esc(visitorName())}" placeholder="اسمك" onfocus="this.select()" />
      <div class="name-actions">
        <button class="btn primary" data-savevisitor2>حفظ الاسم</button>
        <button class="btn ghost" data-clearvisitor>مسح الاسم</button>
      </div>
    </div>

    <div class="card sound-card">
      <strong>الصوت</strong>
      <p class="muted small">كلام الدب بالإنجليزي والنغمات الصغيرة. لو قفلتيه، كل حاجة تفضل مكتوبة على الشاشة.</p>
      <button class="btn ghost" data-soundtoggle>${store.soundOn() ? "الصوت شغال ✓ — اقفليه" : "الصوت مقفول — شغّليه"}</button>
    </div>

    <div class="card danger-card">
      <strong>مسح كل التقدم</strong>
      <p class="muted small">المهام والكاسات والكلمات والنقط هتتمسح من الجهاز. اسم الدب بيفضل زي ما هو.</p>
      <button class="btn ghost" data-resetall>امسحي كل حاجة</button>
    </div>

    <div class="card about-card">
      <strong>${BRAND.appName} · ${BRAND.tagline}</strong>
      <p class="muted small">التقدم والكلمات والإعدادات محفوظة في المتصفح على الجهاز ده. لو مسحت بيانات الموقع هترجع من الأول.</p>
    </div>
  </section>`;

/* ---------------- الرسم والأحداث ---------------- */

function shell(html) {
  const r = route().split("/")[0];
  const s = S();
  return `
  <header class="app-header">
    <div class="header-inner">
      <a class="brand" href="#/today">
        <span class="brand-bear" data-bearpoke="header">${bearSVG({ size: 46, mood: "idle", stage: bearStage(Object.keys(s.done).length), part: "head" })}</span>
        <span class="brand-text"><strong>${BRAND.appName}</strong><span>${BRAND.tagline}</span></span>
      </a>
      <div class="header-actions">
        ${s.level ? `<button class="chip-level" data-go="start">${levelObj(s.level).name}</button>` : ""}
        <a class="kids-btn" href="#/kids" aria-label="قسم الأطفال">أطفال</a>
        <a class="gear-btn" href="#/settings" aria-label="الإعدادات">⚙️</a>
      </div>
    </div>
  </header>
  <main>${html}</main>
  <nav class="bottom-nav">
    ${NAV.map(n => `<a class="nav-item ${r === n.id ? "on" : ""}" href="#/${n.id}"><span>${n.icon}</span><small>${n.label}</small></a>`).join("")}
  </nav>`;
}

async function render() {
  clearInterval(tipTimer);
  tipTimer = null;
  const r = route();
  const [base, param] = r.split("/");
  document.body.classList.toggle("kids-mode", base === "kids");
  if (!S().level && !["start", "test", "kids"].includes(base)) { location.hash = "#/start"; return; }
  if (base === "today") await ensureDaily();
  let html;
  if (base === "quiz") html = views.quiz(param);
  else if (base === "challenge") html = views.challenge();
  else if (base === "kids") html = views.kids(param);
  else html = (views[base] || views.today)();
  appEl.innerHTML = shell(html);
  fixLatinDir(appEl);
  if (Date.now() < clapUntil) bearClap();
  if (Date.now() < wrongUntil) bearWrong();
  startTips();
  if (Date.now() < cheerUntil && cheerText) {
    const bub = document.querySelector(".bear-bubble p, .mascot-bubble p");
    if (bub) bub.textContent = cheerText;
  }
}

/* Escape يقفل أي حاجة مفتوحة فوق الصفحة */
/* أول ضغطة من المستخدم بتفتح الصوت على الموبايل */
document.addEventListener("pointerdown", () => tts.unlock(), { once: true, capture: true });
document.addEventListener("keydown", () => tts.unlock(), { once: true, capture: true });

document.addEventListener("input", (e) => {
  if (e.target && e.target.matches && e.target.matches("[data-testwrite]")) testWriting = e.target.value;
});

document.addEventListener("focusin", (e) => {
  if (e.target && e.target.matches && e.target.matches(".write-area")) {
    setTimeout(() => { try { e.target.scrollIntoView({ block: "center", behavior: "smooth" }); } catch (err) {} }, 250);
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" && e.key !== "Esc") return;
  const sheet = document.querySelector(".sheet");
  if (sheet) { sheet.remove(); return; }
  const cup = document.querySelector(".cup-modal");
  if (cup) { cup.remove(); return; }
  if (readState.result) {
    readState = { status: "idle", result: null, heard: "", error: "" };
    render();
  }
});

/* كل نص إنجليزي لازم يتقري من الشمال — بنظبط اتجاهه وقت الرسم */
function fixLatinDir(root) {
  const scope = root || document;
  const els = scope.querySelectorAll ? scope.querySelectorAll("*") : [];
  for (const el of els) {
    if (el.children.length) continue;
    if (el.hasAttribute("dir")) continue;
    const t = (el.textContent || "").trim();
    if (t.length < 2) continue;
    if (/[\u0600-\u06FF]/.test(t)) continue;
    if (!/[A-Za-z]/.test(t)) continue;
    el.setAttribute("dir", "auto");
  }
}

function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) { el = document.createElement("div"); el.className = "toast"; document.body.appendChild(el); }
  el.textContent = msg;
  el.setAttribute("dir", "auto");
  el.classList.add("show");
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove("show"), 4200);
}

function celebrate() {
  const el = document.createElement("div");
  el.className = "confetti";
  for (let i = 0; i < 26; i++) {
    const s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.animationDelay = (Math.random() * 0.9).toFixed(2) + "s";
    s.style.background = ["#f59e0b", "#ef7d57", "#5b5bd6", "#2f9e6e", "#eab308"][i % 5];
    el.appendChild(s);
  }
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

/* popup الكلمة */
async function showWord(word, display) {
  const label = display || word;
  const existing = S().vocab[word];
  const meaning = existing ? existing.ar : (GLOSSARY[word] || "");
  const sheet = document.createElement("div");
  sheet.className = "sheet";
  sheet.innerHTML = `
    <div class="sheet-card">
      <div class="sheet-top"><strong>${esc(label)}</strong><button class="sheet-close">✕</button></div>
      <button class="btn ghost sm" data-sheet-say>🔊 اسمعيها</button>
      ${meaning
        ? `<p class="sheet-mean">${esc(meaning)}</p><p class="muted small">من القاموس المصغّر</p>`
        : `<label class="muted small" for="sheet-input">اكتبي معناها بكلماتك — ده اللي هيرجعلك في المراجعة</label>
           <input id="sheet-input" class="sheet-input" placeholder="المعنى بالعربي" />`}
      <button class="btn primary wide" id="sheet-save">${existing ? "محفوظة في قاموسك ✓" : "حفظ في قاموسك"}</button>
    </div>`;
  document.body.appendChild(sheet);
  const close = () => sheet.remove();
  sheet.querySelector(".sheet-close").onclick = close;
  sheet.onclick = e => { if (e.target === sheet) close(); };
  sheet.querySelector("[data-sheet-say]").onclick = () => tts.speak(label);
  sheet.querySelector("#sheet-save").onclick = async () => {
    if (!S().vocab[word]) {
      const typed = sheet.querySelector("#sheet-input")?.value?.trim() || "";
      await store.addWord(label, meaning || typed);
      toast("اتحفظت في قاموسك");
    }
    close();
  };
}

/* ---------------- الأحداث ---------------- */

document.addEventListener("click", async (e) => {
  const t = e.target;
  const closest = sel => t.closest(sel);

  if (closest("[data-savevisitor]")) {
    const el = document.querySelector("#visitor");
    await store.setName(el ? el.value : "");
    const nm = store.visitorName();
    toast(nm ? `أهلاً يا ${nm}!` : "تمام، مفيش اسم.");
    render();
    return;
  }
  if (closest("[data-skipvisitor]")) {
    await store.skipName();
    render();
    return;
  }
  if (closest("[data-savevisitor2]")) {
    const el = document.querySelector("#visitorname");
    await store.setName(el ? el.value : "");
    toast(store.visitorName() ? "الاسم اتحفظ." : "الاسم اتمسح.");
    render();
    return;
  }
  if (closest("[data-clearvisitor]")) {
    await store.setName("");
    toast("الاسم اتمسح.");
    render();
    return;
  }
  if (closest("[data-savebear]")) {
    const input = document.querySelector("#bearname");
    const name = (input?.value || "").trim().replace(/\s+/g, " ").slice(0, 16);
    if (!name) { toast("اكتب اسم الأول."); return; }
    await store.setBearName(name);
    toast(`بقى اسمه ${name}.`);
    bearSay("poke");
    render();
    return;
  }
  if (closest("[data-resetbear]")) {
    await store.resetBearName();
    toast(`رجع ${BRAND.bearName}.`);
    render();
    return;
  }

  if (closest("[data-canceltest]")) {
    testPhase = "intro"; testRun = null; testCur = null; testResult = null; testWriting = "";
    if (location.hash === "#/test") location.hash = "#/start"; else render();
    return;
  }

  const cupClose = closest("[data-cupclose]");
  if (cupClose) { cupClose.closest(".cup-modal")?.remove(); return; }

  if (closest("[data-soundtoggle]")) {
    const on = !store.soundOn();
    await store.setSound(on);
    setSoundEnabled(on);
    render();
    toast(on ? "الصوت شغال." : "الصوت مقفول. كل حاجة هتفضل مكتوبة.");
    if (on) { tts.unlock(); bearSay("poke"); }
    return;
  }

  const resetAll = closest("[data-resetall]");
  if (resetAll) {
    if (!window.confirm("هيتمسح كل التقدم: المهام، الكاسات، الكلمات، والنقط. الاسم بيفضل. نكمل؟")) return;
    await store.resetAll();
    location.hash = "#/start";
    await render();
    toast("اتمسح كله. صفحة جديدة.");
    return;
  }

  const tipClose = closest("[data-tipclose]");
  if (tipClose) {
    const card = tipClose.closest("[data-tipcard]");
    if (card) card.hidden = true;
    try { sessionStorage.setItem("bibo.tipclosed", "1"); } catch (e) {}
    clearInterval(tipTimer);
    tipTimer = null;
    return;
  }

  const poke = closest("[data-bearpoke]");
  if (poke) {
    if (poke.dataset.bearpoke === "today") nextTip();
    bearSay("poke", poke);
    return;
  }

  const nav = closest("[data-go]");
  if (nav) { location.hash = "#/" + nav.dataset.go; return; }

  const levelBtn = closest("[data-level]");
  if (levelBtn) {
    await store.setLevel(levelBtn.dataset.level);
    await store.setDaily([]);
    location.hash = "#/today";
    render();
    return;
  }

  const setLevel = closest("[data-setlevel]");
  if (setLevel) {
    await store.setLevel(setLevel.dataset.setlevel);
    await store.setDaily([]);
    location.hash = "#/today";
    render();
    return;
  }

  const daily = closest("[data-daily]");
  if (daily) {
    const id = daily.dataset.daily;
    const wasDone = S().daily.done.includes(id);
    if (!wasDone) {
      await store.setDone(id, true);
      await store.completeDaily(id);
      await store.touchStreak();
      const cup = await store.maybeAwardCup();
      bearClap();
      toast(pick(MSG.task));
      const streak = S().streak;
      if (store.dailyAllDone()) { toast(pick(MSG.day)); bearSay("day"); }
      else bearSay("task");
      if ([3, 7, 14, 30].includes(streak.count)) setTimeout(() => bearSay("streak"), 1400);
      render();
      if (cup) setTimeout(() => showCupEarned(cup), 900);
      return;
    } else {
      await store.setDone(id, false);
      await store.uncompleteDaily(id);
    }
    render();
    return;
  }

  const tick = closest("[data-item]");
  if (tick) {
    const id = tick.dataset.item;
    const now = Date.now();
    window.__lastToggle = window.__lastToggle || {};
    if (window.__lastToggle[id] && now - window.__lastToggle[id] < 350) return;
    window.__lastToggle[id] = now;
    await store.toggleDone(id);
    render();
    return;
  }

  const sentence = closest("[data-sentence]");
  if (sentence) {
    readIdx = Number(sentence.dataset.sentence);
    await store.setReadState(readKey(), { pos: readIdx });
    readState = { status: "idle", result: null, heard: "", error: "" };
    render();
    return;
  }

  const speak = closest("[data-speak]");
  if (speak) { tts.speak(speak.dataset.speak); return; }

  if (closest("[data-readclose]")) {
    if (window.__rec) { try { window.__rec.abort(); } catch (e) {} window.__rec = null; }
    readState = { status: "idle", result: null, heard: "", error: "" };
    render();
    return;
  }

  if (closest("[data-readagain]")) {
    const back = readState.result ? readState.result.idx : Math.max(0, readIdx - 1);
    readIdx = back;
    await store.setReadState(readKey(), { pos: back });
    readState = { status: "idle", result: null, heard: "", error: "" };
    render();
    return;
  }
  if (closest("[data-readloop]")) {
    readIdx = 0;
    await store.setReadState(readKey(), { pos: 0 });
    readState = { status: "idle", result: null, heard: "", error: "" };
    toast("يلا من الأول. أنا معاكي.");
    render();
    return;
  }
  if (closest("[data-readnextlevel]")) {
    const nx = READ_NEXT_LEVEL[lvl()];
    if (nx) {
      await store.setLevel(nx);
      readFor = null; readIdx = null;
      readState = { status: "idle", result: null, heard: "", error: "" };
      toast("مستوى جديد. الجمل هتكون أطول شوية.");
      render();
    }
    return;
  }

  const w = closest(".w");
  if (w) { showWord(w.dataset.word, w.textContent); return; }

  const wchip = closest("[data-say]");
  if (wchip) { tts.speak(wchip.dataset.say); return; }

  if (closest("[data-record]")) {
    if (!asr.supported) return;
    if (readState.status === "listening" && window.__rec) { window.__rec.stop(); return; }
    const rec = asr.create({ lang: "en-US" });
    window.__rec = rec;
    readState = { status: "listening", result: null, heard: "", error: "" };
    render();
    rec.onresult = ev => {
      let text = "";
      for (let i = 0; i < ev.results.length; i++) text += " " + ev.results[i][0].transcript;
      readState.heard = text.trim();
    };
    rec.onerror = ev => {
      const map = {
        "not-allowed": "الميكروفون مقفول. اسمحي للموقع بالميك من إعدادات المتصفح وجرّبي تاني.",
        "no-speech": "مسمعتش حاجة. قرّبي الميك وجرّبي تاني.",
        "network": "التعرّف على الكلام محتاج إنترنت، والاتصال مش متاح دلوقتي.",
        "audio-capture": "مفيش ميكروفون متاح على الجهاز ده."
      };
      readState = { status: "idle", result: null, heard: "", error: map[ev.error] || "حصلت مشكلة في التسجيل. جرّبي تاني." };
      render();
    };
    rec.onend = async () => {
      const list = readList();
      const at = Math.min(readIdx, list.length - 1);
      const heard = readState.heard;
      if (heard) {
        const res = compareSpeech(list[at], heard);
        readState = { status: "done", result: Object.assign({ idx: at }, res), heard, error: "" };
        const cur = store.readState(readKey());
        const next = Math.min(at + 1, list.length);
        await store.setReadState(readKey(), { pos: next, done: cur.done + 1 });
        readIdx = next;
        if (res && res.score >= 60) cheer();
      } else if (!readState.error) {
        readState = { status: "idle", result: null, heard: "", error: "مسمعتش حاجة. جرّبي تاني." };
      }
      render();
    };
    try { rec.start(); } catch (err) { readState.error = "مش قادر أبدأ التسجيل. جرّبي تحديث الصفحة."; render(); }
    return;
  }

  if (closest("[data-startreview]")) {
    reviewQueue = store.dueWords().map(w => w.w);
    reviewShow = false;
    render();
    return;
  }
  if (closest("[data-endreview]")) { reviewQueue = null; render(); return; }
  if (closest("[data-reveal]")) { reviewShow = true; render(); return; }
  const grade = closest("[data-grade]");
  if (grade) {
    const word = reviewQueue[0];
    await store.gradeWord(word, grade.dataset.grade);
    reviewQueue.shift();
    if (grade.dataset.grade === "again") reviewQueue.push(word);
    else cheer();
    reviewShow = false;
    if (!reviewQueue.length) toast("خلصتي المراجعة. الكلمات هترجع في وقتها.");
    render();
    return;
  }
  const del = closest("[data-delword]");
  if (del) { await store.removeWord(del.dataset.delword); render(); return; }

  if (closest("[data-earplay]")) {
    const item = EAR[lvl()][earIdx % EAR[lvl()].length];
    tts.speak(item.text, { rate: 0.92 });
    return;
  }
  if (closest("[data-eartext]")) { earShown.text = true; render(); return; }
  if (closest("[data-earqs]")) { earShown.questions = true; render(); return; }
  if (closest("[data-earnext]")) { earIdx++; earShown = { text: false, questions: false }; render(); return; }
  const earAns = closest("[data-earans]");
  if (earAns) {
    const [qi, oi] = earAns.dataset.earans.split(":").map(Number);
    const q = EAR[lvl()][earIdx % EAR[lvl()].length].questions[qi];
    earAns.classList.add(oi === q.a ? "right" : "wrong");
    if (oi !== q.a) bearWrong();
    if (oi !== q.a) earAns.parentElement.querySelectorAll(".opt")[q.a].classList.add("right");
    return;
  }

  const ans = closest("[data-ans]");
  if (ans && testRun && testCur) {
    const ok = record(testRun, testCur, Number(ans.dataset.ans));
    if (ok) cheer();
    testCur = null;
    if (!nextQuestion(testRun)) testPhase = "write";
    render();
    return;
  }

  if (closest("[data-teststart]")) {
    testRun = startRun(); testPhase = "q"; testResult = null; testWriting = ""; testCur = null; testSpoken = null;
    render();
    return;
  }
  if (closest("[data-saylisten]")) {
    const b = closest("[data-saylisten]");
    tts.speak(b.dataset.saylisten, { lang: "en-US", rate: 0.92 });
    return;
  }
  if (closest("[data-testwriting]")) {
    const area = document.querySelector("[data-testwrite]");
    if (area) testWriting = area.value;
    testResult = scoreRun(testRun, testWriting);
    await store.setTestResult({ level: testResult.band.level, code: testResult.band.code, pct: testResult.pct, per: testResult.per, writing: testResult.writing, at: new Date().toISOString() });
    testPhase = "result";
    render();
    return;
  }
  if (closest("[data-testagain]")) {
    testRun = startRun(); testPhase = "q"; testResult = null; testWriting = ""; testCur = null; testSpoken = null;
    render();
    return;
  }
  if (closest("[data-testconfirm]")) {
    if (testResult) { await store.setLevel(testResult.band.level); toast("تمام. المستوى اتغيّر."); }
    testPhase = "intro"; testRun = null;
    location.hash = "#/roadmap";
    return;
  }
  if (closest("[data-testkeep]")) {
    toast("سيبنا مستواك زي ما هو.");
    testPhase = "intro"; testRun = null;
    location.hash = "#/roadmap";
    return;
  }

  if (closest("[data-chal-say]")) {
    const pts = await store.completeChallenge();
    toast(`تحدي خلص. عندك ${ar(pts)} نقطة.`);
    render();
    return;
  }
  const chalAns = closest("[data-chal-ans]");
  if (chalAns) {
    const ch = challengeOfDay(dayKey());
    const ok = Number(chalAns.dataset.chalAns) === ch.a;
    if (ok) {
      const pts = await store.completeChallenge();
      celebrate();
      toast(`صح. نقطة جديدة — بقى عندك ${ar(pts)}.`);
      render();
    } else {
      chalAns.classList.add("wrong");
      bearWrong();
      toast("مش دي. جرّبي تاني، مفيش حاجة بتتحسب عليكي.");
    }
    return;
  }
  const quizAns = closest("[data-quiz-ans]");
  if (quizAns) {
    if (Number(quizAns.dataset.quizAns) === quizState.q.questions[quizState.idx].a) cheer();
    quizState.answers[quizState.idx] = Number(quizAns.dataset.quizAns);
    quizState.idx++;
    if (quizState.idx >= quizState.q.questions.length) {
      const score = quizState.answers.filter((a, i) => a === quizState.q.questions[i].a).length;
      await store.saveQuiz(quizState.stageId, score, quizState.q.questions.length);
    }
    render();
    return;
  }
  if (closest("[data-quiz-retry]")) { quizState = null; render(); return; }

  const age = closest("[data-age]");
  if (age) { await store.setKidsAge(age.dataset.age); render(); return; }

  if (closest("[data-bearplay]")) {
    if (bearQuiz) tts.speak(bearQuiz.target.w, { rate: 0.75 });
    return;
  }
  if (closest("[data-bearnext]")) {
    bearQuiz = makeBearQuiz(S().kids.age);
    render();
    return;
  }
  const bearAns = closest("[data-bearans]");
  if (bearAns && bearQuiz) {
    if (bearAns.dataset.bearans === bearQuiz.target.w) {
      bearQuiz.result = "ok";
      cheer(document.querySelector(".bear-game"));
      if (S().kids && document.body.classList.contains("kids-mode")) celebrate();
      render();
    } else {
      bearAns.classList.add("wrong");
      bearWrong();
      toast("مش دي. جرّب تاني — بيبو مش مستعجل.");
    }
    return;
  }

  const saveWrite = closest("[data-write-save]");
  if (saveWrite) {
    const id = saveWrite.dataset.writeSave;
    const area = document.querySelector(`.write-area[data-write="${id.replace(/"/g, '')}"]`);
    const text = (area ? area.value : "").trim();
    const kids = document.body.classList.contains("kids-mode");
    if (!text) {
      toast(kids ? "اكتبي حاجة صغيرة الأول 🤍" : "الدفتر فاضي — اكتبي سطر واحد.");
      if (area) area.focus();
      return;
    }
    await store.saveNote(id, text);
    const words = text.split(/\s+/).filter(Boolean).length;
    const noteEl = saveWrite.closest(".write-box")?.querySelector("[data-writesaved]");
    if (noteEl) noteEl.textContent = `اتحفظ · ${ar(words)} كلمة`;
    bearClap();
    if (kids) { bearSay("write"); toast(`برافو! ${ar(words)} كلمة. كتابتك محفوظة.`); }
    else { toast(`اتحفظ في دفترك · ${ar(words)} كلمة`); }
    return;
  }

  const kidsay = closest("[data-kidsay]");
  if (kidsay) { bearClap(); tts.speak(kidsay.dataset.kidsay, { rate: 0.85 }); return; }

  const kidword = closest("[data-kidword]");
  if (kidword) { tts.speak(kidword.dataset.kidword, { rate: 0.8 }); return; }

  const rhyme = closest("[data-rhyme]");
  if (rhyme) {
    const r = KIDS[S().kids.age].rhymes[Number(rhyme.dataset.rhyme)];
    tts.speak(r.lines.join(" "), { rate: 0.8 });
    return;
  }

  const story = closest("[data-story]");
  if (story) {
    const st = KIDS[S().kids.age].stories[Number(story.dataset.story)];
    if (st) tts.speak(st.lines.join(" "), { rate: 0.8 });
    return;
  }

  const reading = closest("[data-reading]");
  if (reading) {
    const r = KIDS[S().kids.age].readings[Number(reading.dataset.reading)];
    if (r) tts.speak(r.lines.join(" "), { rate: 0.85 });
    return;
  }

  const kread = closest("[data-kidreadnext],[data-kidreadprev],[data-kidreadloop]");
  if (kread) {
    const age = S().kids.age;
    const list = KIDS[age].readings || [];
    const key = `kids-${age}`;
    const st = store.readState(key);
    const cur = Math.max(0, Math.min(st.pos, list.length - 1));
    let pos = cur;
    if (kread.hasAttribute("data-kidreadnext")) {
      pos = Math.min(cur + 1, list.length - 1);
      await store.setReadState(key, { pos, done: st.done + 1 });
      cheer();
    } else if (kread.hasAttribute("data-kidreadprev")) {
      pos = Math.max(0, cur - 1);
      await store.setReadState(key, { pos });
    } else {
      pos = 0;
      await store.setReadState(key, { pos: 0 });
    }
    render();
    return;
  }

  const letter = closest("[data-letter]");
  if (letter) {
    bearClap();
    const a = KIDS[S().kids.age].alphabet.find(x => x.l === letter.dataset.letter);
    tts.speak(`${a.l}. ${a.w}.`, { rate: 0.75 });
    return;
  }

  const game = closest("[data-kidgame]");
  if (game) {
    const ageKey = S().kids.age;
    const pool = KIDS[ageKey].words.slice();
    const options = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    kidGame = { age: game.dataset.kidgame, options };
    tts.speak(options[0].w, { rate: 0.75 });
    render();
    return;
  }
  const gameAns = closest("[data-gameans]");
  if (gameAns && kidGame) {
    const ok = gameAns.dataset.gameans === kidGame.options[0].w;
    if (ok) cheer();
    gameAns.classList.add(ok ? "right" : "wrong");
    if (!ok) bearWrong();
    toast(ok ? "برافو! 🎉" : "قربتي. جرّبي تاني 🤍");
    return;
  }
});

document.addEventListener("submit", async (e) => {
  if (e.target.matches("[data-addword]")) {
    e.preventDefault();
    const input = e.target.querySelector("input");
    const word = input.value.trim().toLowerCase().replace(/[^a-z']/g, "");
    if (!word) return;
    const meaning = GLOSSARY[word] || "";
    await store.addWord(word, meaning);
    input.value = "";
    toast("اتضافت. هترجعلك في المراجعة.");
    render();
  }
});

window.addEventListener("hashchange", () => { render(); window.scrollTo(0, 0); });

/* تشغيل */
(async function boot() {
  document.title = `${BRAND.appName} — ${BRAND.tagline}`;
  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
  await store.init();
  setSoundEnabled(S().settings.sound !== false);
  if (!location.hash) location.hash = S().level ? "#/today" : "#/start";
  render();
})();
