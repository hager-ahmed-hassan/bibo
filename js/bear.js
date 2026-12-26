/* الدب: صورة واحدة شفافة (WebP) — مكان الرسمة القديمة بنفس الحجم والمكان.
   مفيش أجزاء منفصلة (دراعات/رجلين) لأنها صورة واحدة، فالحركة كلها على العنصر نفسه:
   نطة وتكبير لما تجاوب صح، اهتزاز وميل لما تغلط، نطة خفيفة وهي بتتكلم.
   كل الحركة CSS transforms — مفيش مكتبات ومفيش صور متحركة. */

const SRC = { full: "assets/bear.webp", head: "assets/bear-head.webp" };
const ASPECT = { full: 640 / 827, head: 537 / 512 };

export function bearStage(doneCount) {
  if (doneCount >= 10) return 2;
  if (doneCount >= 4) return 1;
  return 0;
}

export function bearSVG({ size = 72, mood = "idle", stage = 0, part = "full" } = {}) {
  const key = part === "head" ? "head" : "full";
  const h = key === "head" ? Math.round(size) : Math.round(size * 170 / 120);
  const w = Math.round(h * ASPECT[key]);
  const cls = key === "head" ? "bear-part-head" : "bear-full";
  return `<img class="bear bear-${mood} ${cls}" src="${SRC[key]}" width="${w}" height="${h}" alt="بيبو" draggable="false" decoding="async" style="width:${w}px;height:${h}px">`;
}
