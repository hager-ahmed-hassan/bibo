/* امتحان قصير في آخر كل مرحلة.
   الأسئلة بتتبني من نفس طبقة المحتوى (كلمات + جمل + نصوص الاستماع)،
   وبتتصحح في المتصفح، ونفس المرحلة بتدي نفس الأسئلة كل مرة. */

import { GLOSSARY, SENTENCES, EAR } from "./data.js";

function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
function rng(seed) {
  let s = seed || 1;
  return () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
}
function shuffle(arr, rand) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}
function misspell(word, rand) {
  const w = word.split("");
  const spots = [];
  for (let i = 0; i < w.length - 1; i++) if (w[i] !== w[i + 1]) spots.push(i);
  const i = spots[Math.floor(rand() * spots.length)];
  const kind = Math.floor(rand() * 3);
  if (kind === 0) { [w[i], w[i + 1]] = [w[i + 1], w[i]]; }
  else if (kind === 1) { w.splice(i, 0, w[i]); }
  else { w.splice(i, 1); }
  const out = w.join("");
  return out === word ? word + "e" : out;
}

export function buildStageQuiz(level, stage) {
  const rand = rng(hash(level + ":" + stage.id));
  const words = Object.keys(GLOSSARY).filter(w => w.length > 3);
  const sentences = SENTENCES[level] || SENTENCES.beginner;
  const passages = EAR[level] || EAR.beginner;

  const pickWords = shuffle(words, rand).slice(0, 4);
  const questions = [];

  /* spelling */
  for (const w of pickWords.slice(0, 2)) {
    const wrongs = new Set();
    let guard = 0;
    while (wrongs.size < 3 && guard++ < 40) wrongs.add(misspell(w, rand));
    const options = shuffle([w, ...wrongs], rand);
    questions.push({
      type: "spelling", skill: "spelling",
      prompt: `إزاي تتكتب صح؟`,
      hint: `معناها: ${GLOSSARY[w]}`,
      options, a: options.indexOf(w)
    });
  }

  /* كلمات */
  for (const w of pickWords.slice(2, 4)) {
    const wrongMeanings = shuffle(Object.keys(GLOSSARY).filter(x => GLOSSARY[x] !== GLOSSARY[w]), rand).slice(0, 3).map(x => GLOSSARY[x]);
    const options = shuffle([GLOSSARY[w], ...wrongMeanings], rand);
    questions.push({
      type: "vocab", skill: "reading",
      prompt: `يعني إيه "${w}"؟`,
      options, a: options.indexOf(GLOSSARY[w])
    });
  }

  /* استماع */
  const listenSentences = shuffle(sentences, rand).slice(0, 2);
  for (const s of listenSentences) {
    const others = shuffle(sentences.filter(x => x !== s), rand).slice(0, 2);
    const options = shuffle([s, ...others], rand);
    questions.push({
      type: "listen", skill: "listening",
      prompt: "اسماعي الجملة واختاري اللي سمعتيه",
      audio: s,
      options, a: options.indexOf(s), ltr: true
    });
  }

  /* قراءة */
  const passage = passages[Math.floor(rand() * passages.length)];
  for (const q of passage.questions) {
    questions.push({
      type: "read", skill: "reading",
      prompt: passage.text,
      question: q.q,
      options: q.options, a: q.a, ltr: false
    });
  }

  return { stageId: stage.id, level, questions };
}

export function quizVerdict(score, total) {
  const pct = total ? score / total : 0;
  if (pct >= 0.75) return { ok: true, title: "جاهزة تكملي", line: "الجزء ده اتثبت. تقدري تعدي للمرحلة اللي بعده وانت مطمنة." };
  if (pct >= 0.5) return { ok: true, title: "أساس كويس", line: "أغلب الحاجات واضحة. راجعي اللي غلطتي فيه بس، ومش لازم تعيدي المرحلة كلها." };
  return { ok: false, title: "لسه محتاجة مراجعة", line: "ده مش عيب — ده بيقولك بالظبط إيه اللي يرجعله. خدي وقتك في المرحلة دي." };
}
