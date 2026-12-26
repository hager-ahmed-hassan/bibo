/* الكاسات.
   كل أسبوع كامل (٧ أيام ورا بعض فيهم مهمة واحدة على الأقل) = كأس.
   الكاسات بتتجمع جوه مراحل المستوى، وآخر كأس في المرحلة بيفتح المرحلة اللي بعدها.
   المنطق هنا نضيف (بدون أي اعتماد على الصفحة) عشان يتختبر لوحده. */

export const STAGE_NEEDS = [2, 3, 4, 5];

export const TIERS = {
  brass:    { ar: "نحاسي",            c1: "#d29a5b", c2: "#8c5a25", ring: "#f3dcc0" },
  silver:   { ar: "فضي",              c1: "#d5dde7", c2: "#8894a6", ring: "#eaeff5" },
  gold:     { ar: "ذهبي",             c1: "#f2c94c", c2: "#b8860b", ring: "#fbeec2" },
  platinum: { ar: "بلاتيني",          c1: "#e3ecf6", c2: "#7c8fa8", ring: "#f0f5fb" },
  big:      { ar: "كأس المرحلة الكبير", c1: "#7b7bf0", c2: "#0e7490", ring: "#dedefb" }
};

const CUP_NAMES = {
  2: ["brass", "big"],
  3: ["brass", "silver", "big"],
  4: ["brass", "silver", "gold", "big"],
  5: ["brass", "silver", "gold", "platinum", "big"]
};

export const CUP_TOTAL = STAGE_NEEDS.reduce((a, b) => a + b, 0); // ١٤ كأس للمستوى

/* اسم الكأس جاهز للعرض: "كأس نحاسي" / "كأس المرحلة الكبير" */
export function cupLabel(tier) {
  const t = TIERS[tier] || TIERS.brass;
  return tier === "big" ? t.ar : "كأس " + t.ar;
}
export const CUP_DAYS = 7;

export function stageTiers(need) {
  return CUP_NAMES[need] || CUP_NAMES[5];
}

/* توزيع عدد الكاسات اللي في المستوى على المراحل */
export function placeCups(count) {
  let left = Math.max(0, Math.floor(count) || 0);
  let running = 0;
  return STAGE_NEEDS.map((need, i) => {
    const tiers = stageTiers(need);
    const earned = Math.max(0, Math.min(need, left));
    left -= earned;
    const open = count >= running; // المرحلة بتفتح لما اللي قبلها تخلص
    const cups = tiers.map((tier, j) => ({ tier, filled: j < earned, index: running + j + 1 }));
    running += need;
    return { stage: i, need, earned, complete: earned >= need, open, cups };
  });
}

/* الكأس رقم n في المستوى (١ للأول) */
export function cupAt(count) {
  for (const st of placeCups(count)) {
    for (const c of st.cups) if (c.index === count) return { ...c, stage: st.stage, need: st.need };
  }
  return null;
}

/* الأيام المتبقية للأسبوع اللي جاي */
export function daysToNextCup(streakCount) {
  const inWeek = streakCount % CUP_DAYS;
  return inWeek === 0 ? CUP_DAYS : CUP_DAYS - inWeek;
}

/* كأس مرسوم — نفس عائلة تصميم الدب: تدرّج + لمعة + ظل */
export function cupSVG(tier, opts = {}) {
  const { size = 64, filled = true, id = "" } = opts;
  const t = TIERS[tier] || TIERS.brass;
  const gid = `cup-${tier}-${id || Math.random().toString(36).slice(2, 8)}`;
  const c1 = filled ? t.c1 : "#e8e3d9";
  const c2 = filled ? t.c2 : "#c9c2b5";
  const rim = filled ? "#ffffff" : "#f2ede3";
  const rimOpacity = filled ? ".5" : ".35";
  const spark = filled && tier === "big"
    ? `<circle cx="49" cy="9" r="2.1" fill="#fff" opacity=".9"/><circle cx="14" cy="40" r="1.7" fill="#fff" opacity=".8"/>`
    : "";
  return `<svg class="cup-svg${filled ? " on" : " off"}" width="${size}" height="${size}" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <defs>
    <linearGradient id="${gid}" x1="0" y1="0" x2="0.85" y2="1">
      <stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/>
    </linearGradient>
  </defs>
  <ellipse cx="32" cy="58" rx="15" ry="3.4" fill="rgba(27,26,23,.10)"/>
  <path d="M13 13h38v7a19 15 0 0 1-38 0z" fill="url(#${gid})"/>
  <path d="M13 15c-6.5 1-6.5 9.5 0 11.5" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="M51 15c6.5 1 6.5 9.5 0 11.5" fill="none" stroke="${c2}" stroke-width="3.2" stroke-linecap="round"/>
  <rect x="10" y="9.5" width="44" height="7" rx="3.5" fill="${rim}" opacity="${rimOpacity}"/>
  <rect x="10" y="9.5" width="44" height="3" rx="1.5" fill="${c1}"/>
  <rect x="29" y="34" width="6" height="9" fill="${c2}"/>
  <path d="M25.5 42.5h13l2 4.5h-17z" fill="${c2}"/>
  <rect x="21" y="47.5" width="22" height="5.5" rx="2.7" fill="${c2}"/>
  <rect x="17.5" y="15" width="5.5" height="11" rx="2.7" fill="#fff" opacity="${filled ? ".42" : ".22"}"/>
  ${spark}
</svg>`;
}
