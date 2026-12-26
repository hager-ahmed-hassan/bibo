/* اختبار المستوى — بنك أسئلة متدرّج + محرك تكيّفي.
   كل سؤال عنده مهارة وصعوبة (١ = A1 … ٥ = C1).
   المحرك بيسأل ٦ أسئلة لكل مهارة، ويصعّب أو يسهّل حسب الإجابة. */

export const SKILLS_T = ["grammar", "vocabulary", "reading", "listening"];
export const SKILL_LABEL = { grammar: "قواعد", vocabulary: "كلمات", reading: "قراءة", listening: "استماع", writing: "كتابة" };
export const PER_SKILL = 6;
export const WEIGHTS = { grammar: 0.30, vocabulary: 0.20, reading: 0.20, listening: 0.20 };
export const WRITING_WEIGHT = 0.10;
export const DIFF_LABEL = { 1: "A1", 2: "A2", 3: "B1", 4: "B2", 5: "C1" };

export const BANK = [
  /* ---------- قواعد ---------- */
  { id: "g1a", skill: "grammar", d: 1, q: "She ___ to work every day.", options: ["go", "goes", "going", "gone"], a: 1 },
  { id: "g1b", skill: "grammar", d: 1, q: "___ you like coffee?", options: ["Do", "Does", "Are", "Is"], a: 0 },
  { id: "g2a", skill: "grammar", d: 2, q: "I ___ in Cairo for five years.", options: ["live", "lived", "have lived", "am living"], a: 2 },
  { id: "g2b", skill: "grammar", d: 2, q: "There isn't ___ milk in the fridge.", options: ["many", "much", "a", "some"], a: 1 },
  { id: "g3a", skill: "grammar", d: 3, q: "If I ___ more time, I would travel more.", options: ["have", "had", "will have", "would have"], a: 1 },
  { id: "g3b", skill: "grammar", d: 3, q: "She asked me where I ___ from.", options: ["come", "came", "am coming", "will come"], a: 1 },
  { id: "g4a", skill: "grammar", d: 4, q: "By the time we arrived, the film ___.", options: ["already started", "had already started", "has already started", "was already starting"], a: 1 },
  { id: "g4b", skill: "grammar", d: 4, q: "He is used to ___ up early.", options: ["get", "getting", "got", "gets"], a: 1 },
  { id: "g5a", skill: "grammar", d: 5, q: "Not until the meeting ended ___ the real problem.", options: ["we discussed", "did we discuss", "we did discuss", "had we discussed"], a: 1 },
  { id: "g5b", skill: "grammar", d: 5, q: "___ harder, she would have passed the exam.", options: ["She had studied", "Had she studied", "If she studied", "Did she study"], a: 1 },

  /* ---------- كلمات ---------- */
  { id: "v1a", skill: "vocabulary", d: 1, q: "A place where you buy food and things for the house is a ___.", options: ["hospital", "supermarket", "station", "library"], a: 1 },
  { id: "v1b", skill: "vocabulary", d: 1, q: "The opposite of 'hot' is ___.", options: ["cold", "big", "fast", "new"], a: 0 },
  { id: "v2a", skill: "vocabulary", d: 2, q: "I'm very ___ — I didn't sleep well last night.", options: ["tired", "angry", "hungry", "late"], a: 0 },
  { id: "v2b", skill: "vocabulary", d: 2, q: "She ___ her keys, so she couldn't open the door.", options: ["lost", "left", "broke", "forgot"], a: 0 },
  { id: "v3a", skill: "vocabulary", d: 3, q: "The meeting was ___ until next week because the manager was away.", options: ["postponed", "cancelled", "repeated", "attended"], a: 0 },
  { id: "v3b", skill: "vocabulary", d: 3, q: "He ___ that we should leave early to avoid the traffic.", options: ["suggested", "told", "said", "explained"], a: 0 },
  { id: "v4a", skill: "vocabulary", d: 4, q: "The report ___ three main problems in the current system.", options: ["outlines", "reminds", "refuses", "insists"], a: 0 },
  { id: "v4b", skill: "vocabulary", d: 4, q: "Her explanation was so ___ that nobody understood it.", options: ["confusing", "confused", "clear", "obvious"], a: 0 },
  { id: "v5a", skill: "vocabulary", d: 5, q: "The evidence was ___, so the case could not go ahead.", options: ["inconclusive", "irrelevant", "incredible", "inevitable"], a: 0 },
  { id: "v5b", skill: "vocabulary", d: 5, q: "He tends to ___ conflict until it becomes impossible to ignore.", options: ["avoid", "announce", "arrange", "assume"], a: 0 },

  /* ---------- قراءة ---------- */
  { id: "r1a", skill: "reading", d: 1, passage: "Sara works in a small shop in Cairo. She starts at nine and finishes at five.", q: "Where does Sara work?", options: ["In a shop", "In a school", "In a hospital", "In a bank"], a: 0 },
  { id: "r1b", skill: "reading", d: 1, passage: "Omar has two brothers. They live in Alexandria with their parents.", q: "Where do Omar's brothers live?", options: ["In Cairo", "In Alexandria", "With Omar", "In a village"], a: 1 },
  { id: "r2a", skill: "reading", d: 2, passage: "The bus was late, so Mona walked to the office. She arrived ten minutes late and apologised.", q: "Why did Mona walk?", options: ["She likes walking", "The bus was late", "Her car broke", "The office is near"], a: 1 },
  { id: "r2b", skill: "reading", d: 2, passage: "Ali likes his new job, but the journey takes an hour each way.", q: "What is the problem with Ali's job?", options: ["The pay is low", "The work is boring", "The journey is long", "His manager is strict"], a: 2 },
  { id: "r3a", skill: "reading", d: 3, passage: "The library will close for repairs next month. Books borrowed before then can be returned at the school office.", q: "Where can books be returned during the repairs?", options: ["At the library", "At the school office", "By post", "At the city hall"], a: 1 },
  { id: "r3b", skill: "reading", d: 3, passage: "Layla started learning English two years ago. At first she found listening difficult, but now she watches films without subtitles.", q: "What has improved for Layla?", options: ["Her writing", "Her listening", "Her grammar", "Her spelling"], a: 1 },
  { id: "r4a", skill: "reading", d: 4, passage: "The company announced that it would move its office closer to the city centre. Staff who live outside the city said the change would make their journey longer, and asked for a transport allowance.", q: "Why did some staff object to the move?", options: ["They wanted a new office", "Their journey would get longer", "They dislike the city centre", "The rent would increase"], a: 1 },
  { id: "r4b", skill: "reading", d: 4, passage: "Although the study found a strong link between sleep and memory, the researchers warned that the results do not prove that one causes the other.", q: "What do the researchers warn about?", options: ["The study was too small", "The link does not prove cause", "Sleep is not important", "Memory cannot be tested"], a: 1 },
  { id: "r5a", skill: "reading", d: 5, passage: "The proposal was rejected, not because the idea was weak, but because the committee doubted it could be delivered within the current budget.", q: "Why was the proposal rejected?", options: ["The idea was weak", "Doubts about the budget", "It was submitted late", "The committee disagreed in principle"], a: 1 },
  { id: "r5b", skill: "reading", d: 5, passage: "What began as a small local project has grown into a national programme, largely because the people running it were willing to change their plans as evidence came in.", q: "What best explains the programme's growth?", options: ["Government funding", "Willingness to adapt", "A large media campaign", "A single strong leader"], a: 1 },

  /* ---------- استماع ---------- */
  { id: "l1a", skill: "listening", d: 1, say: "The meeting is on Monday at nine.", q: "When is the meeting?", options: ["Monday at nine", "Tuesday at nine", "Monday at five", "Sunday at nine"], a: 0 },
  { id: "l1b", skill: "listening", d: 1, say: "My name is Hana and I am a teacher.", q: "What is Hana's job?", options: ["A nurse", "A teacher", "A driver", "A cook"], a: 1 },
  { id: "l2a", skill: "listening", d: 2, say: "I'd like a coffee and two sandwiches, please.", q: "What did the speaker order?", options: ["A tea and one sandwich", "A coffee and two sandwiches", "Two coffees", "A coffee and a cake"], a: 1 },
  { id: "l2b", skill: "listening", d: 2, say: "The shop closes at eight, but it opens at ten on Sunday.", q: "When does the shop open on Sunday?", options: ["At eight", "At nine", "At ten", "It is closed"], a: 2 },
  { id: "l3a", skill: "listening", d: 3, say: "I was going to call you, but my phone died on the way home.", q: "Why didn't the speaker call?", options: ["They forgot", "The phone battery died", "They were busy", "There was no signal"], a: 1 },
  { id: "l3b", skill: "listening", d: 3, say: "We've moved the meeting to Thursday because the manager is travelling on Wednesday.", q: "Why was the meeting moved?", options: ["The room was busy", "The manager is travelling", "Nobody was available", "It was a holiday"], a: 1 },
  { id: "l4a", skill: "listening", d: 4, say: "The train is delayed by twenty minutes, and passengers for the airport should use the bus instead.", q: "What should airport passengers do?", options: ["Wait for the train", "Take the bus", "Change their ticket", "Go home"], a: 1 },
  { id: "l4b", skill: "listening", d: 4, say: "I would have finished the report, but I was waiting for the figures from finance.", q: "Why wasn't the report finished?", options: ["It was too long", "Waiting for figures", "The manager cancelled it", "The computer broke"], a: 1 },
  { id: "l5a", skill: "listening", d: 5, say: "Had we known how long the review would take, we would have submitted the proposal a month earlier.", q: "What would they have done differently?", options: ["Submitted earlier", "Hired more people", "Changed the budget", "Cancelled the review"], a: 0 },
  { id: "l5b", skill: "listening", d: 5, say: "The findings were published only after a long internal review, which delayed the announcement by several weeks.", q: "What caused the delay?", options: ["A missing report", "An internal review", "A legal dispute", "A printing error"], a: 1 }
];

export const TOTAL_Q = PER_SKILL * SKILLS_T.length;

export function startRun() {
  return {
    asked: [],
    answers: [],
    diff: { grammar: 2, vocabulary: 2, reading: 2, listening: 2 },
    correct: { grammar: 0, vocabulary: 0, reading: 0, listening: 0 },
    count: { grammar: 0, vocabulary: 0, reading: 0, listening: 0 }
  };
}

function pickItem(st, skill) {
  const used = new Set(st.asked);
  for (let step = 0; step <= 4; step++) {
    for (const d of [st.diff[skill] + step, st.diff[skill] - step]) {
      if (d < 1 || d > 5) continue;
      const it = BANK.find(x => x.skill === skill && x.d === d && !used.has(x.id));
      if (it) return it;
    }
  }
  return null;
}

export function nextQuestion(st) {
  if (!st) return null;
  const open = SKILLS_T.filter(s => st.count[s] < PER_SKILL);
  if (!open.length) return null;
  open.sort((a, b) => st.count[a] - st.count[b] || SKILLS_T.indexOf(a) - SKILLS_T.indexOf(b));
  for (const skill of open) {
    const it = pickItem(st, skill);
    if (it) return it;
  }
  return null;
}

export function record(st, item, choice) {
  const ok = Number(choice) === item.a;
  st.asked.push(item.id);
  st.answers.push({ id: item.id, skill: item.skill, d: item.d, ok });
  st.count[item.skill] += 1;
  if (ok) st.correct[item.skill] += 1;
  const cur = st.diff[item.skill];
  st.diff[item.skill] = Math.max(1, Math.min(5, ok ? cur + 1 : cur - 1));
  return ok;
}

/* الكتابة: معايير بسيطة ومعلنة — مش تقييم لغوي حقيقي */
export function scoreWriting(text) {
  const t = String(text || "").trim();
  const words = t ? t.split(/\s+/).filter(Boolean).length : 0;
  const len = words >= 25 ? 1 : words >= 15 ? 0.7 : words >= 8 ? 0.4 : words > 0 ? 0.1 : 0;
  const hits = [
    /\bbecause\b|\bso\b|\bbut\b/i.test(t),
    /\b(was|were|went|had|did|played|visited|saw|made|woke|studied)\b/i.test(t),
    /^[A-Z]/.test(t) && /[.!?]$/.test(t)
  ];
  const struct = hits.filter(Boolean).length / hits.length;
  const score = Math.round((len * 0.5 + struct * 0.5) * 100);
  return { words, len, struct: hits, score };
}

export const BANDS = [
  { min: 0, level: "beginner", code: "A1" },
  { min: 35, level: "beginner", code: "A2" },
  { min: 55, level: "intermediate", code: "B1" },
  { min: 75, level: "intermediate", code: "B2" },
  { min: 90, level: "fluency", code: "C1" }
];

export function levelFor(pct) {
  let out = BANDS[0];
  for (const b of BANDS) if (pct >= b.min) out = b;
  return out;
}

export function scoreRun(st, writingText) {
  const w = scoreWriting(writingText);
  const per = {};
  let objSum = 0;
  let objWeight = 0;
  for (const s of SKILLS_T) {
    const n = st.count[s] || 0;
    const pct = n ? Math.round((st.correct[s] / n) * 100) : 0;
    per[s] = { n, correct: st.correct[s], pct };
    objSum += pct * WEIGHTS[s];
    objWeight += WEIGHTS[s];
  }
  const objPct = objWeight ? objSum / objWeight : 0;
  const pct = Math.round(objPct * (1 - WRITING_WEIGHT) + w.score * WRITING_WEIGHT);
  const topD = st.answers.reduce((m, a) => (a.ok ? Math.max(m, a.d) : m), 0);
  const bandFromPct = levelFor(pct);
  const bandFromDiff = topD ? levelFor(topD * 20) : BANDS[0];
  const rank = b => ["A1", "A2", "B1", "B2", "C1"].indexOf(b.code);
  const band = pct >= 45 ? (rank(bandFromDiff) > rank(bandFromPct) ? bandFromDiff : bandFromPct) : bandFromPct;
  return { per, objPct: Math.round(objPct), writing: w, pct, band, bandFromPct, topD, answered: st.answers.length };
}
