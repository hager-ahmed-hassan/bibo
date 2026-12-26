/* الدب: رسمة SVG واحدة بتتغير بالحجم والحالة والمرحلة.
   المرحلة بتكبر مع التقدم: 0 صغير، 1 وسط، 2 كبير.
   فيه تدرجات وظل وإضاءة عشان يبان مجسّم مش مسطح. */

let uid = 0;

export function bearStage(doneCount) {
  if (doneCount >= 10) return 2;
  if (doneCount >= 4) return 1;
  return 0;
}

export function bearSVG({ size = 72, mood = "idle", stage = 0 } = {}) {
  const id = "bear" + (++uid);
  const fur = `${id}fur`;
  const furDark = `${id}furDark`;
  const inner = `${id}inner`;
  const muzzle = `${id}muzzle`;
  const shadow = `${id}shadow`;

  const sad = mood === "sad";
  const eyeL = mood === "idle"
    ? `<circle cx="38" cy="47" r="4.4" fill="#33241a"/><circle cx="39.6" cy="45.4" r="1.4" fill="#fff" opacity=".85"/>`
    : sad
      ? `<path d="M33 46 q5 5.5 10 0" stroke="#33241a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M33 48.5 q5 -6.5 10 0" stroke="#33241a" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const eyeR = mood === "idle"
    ? `<circle cx="62" cy="47" r="4.4" fill="#33241a"/><circle cx="63.6" cy="45.4" r="1.4" fill="#fff" opacity=".85"/>`
    : sad
      ? `<path d="M57 46 q5 5.5 10 0" stroke="#33241a" stroke-width="3.4" fill="none" stroke-linecap="round"/>`
      : `<path d="M57 48.5 q5 -6.5 10 0" stroke="#33241a" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;

  const mouth = mood === "cheer"
    ? `<path d="M42 66 q8 11 16 0" stroke="#33241a" stroke-width="3" fill="#b4614a" stroke-linecap="round"/>`
    : sad
      ? `<path d="M44 70 q6 -6 12 0" stroke="#33241a" stroke-width="2.8" fill="none" stroke-linecap="round"/>`
      : `<path d="M44 67 q6 6.5 12 0" stroke="#33241a" stroke-width="2.8" fill="none" stroke-linecap="round"/>`;

  const sparkles = mood === "cheer"
    ? `<g fill="#f2b544"><circle cx="11" cy="33" r="3"/><circle cx="89" cy="29" r="2.4"/><circle cx="87" cy="63" r="2"/><circle cx="13" cy="67" r="2.2"/></g>`
    : "";

  const badge = stage >= 2
    ? `<g><circle cx="20" cy="84" r="8" fill="#f2b544"/><path d="M16.6 84 l2.6 2.8 4.6 -5.4" stroke="#7a4b12" stroke-width="2" fill="none" stroke-linecap="round"/></g>`
    : "";

  return `<svg class="bear bear-${mood}" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="بيبو">
    <defs>
      <radialGradient id="${fur}" cx="34%" cy="24%" r="78%">
        <stop offset="0%" stop-color="#f4c088"/>
        <stop offset="55%" stop-color="#dfa26a"/>
        <stop offset="100%" stop-color="#c07f4a"/>
      </radialGradient>
      <linearGradient id="${furDark}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#e2a468"/>
        <stop offset="100%" stop-color="#b87542"/>
      </linearGradient>
      <radialGradient id="${inner}" cx="40%" cy="35%" r="70%">
        <stop offset="0%" stop-color="#ffe3c4"/>
        <stop offset="100%" stop-color="#e9bd93"/>
      </radialGradient>
      <radialGradient id="${muzzle}" cx="42%" cy="30%" r="75%">
        <stop offset="0%" stop-color="#fff0dc"/>
        <stop offset="100%" stop-color="#f2d2b0"/>
      </radialGradient>
      <radialGradient id="${shadow}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#7a4b12" stop-opacity=".22"/>
        <stop offset="100%" stop-color="#7a4b12" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="50" cy="95" rx="30" ry="7" fill="url(#${shadow})"/>
    <g>
      <circle cx="24" cy="23" r="13" fill="url(#${furDark})"/>
      <circle cx="76" cy="23" r="13" fill="url(#${furDark})"/>
      <circle cx="24" cy="23" r="6.5" fill="url(#${inner})"/>
      <circle cx="76" cy="23" r="6.5" fill="url(#${inner})"/>
      <ellipse cx="50" cy="54" rx="35" ry="33" fill="url(#${fur})"/>
      <ellipse cx="50" cy="54" rx="35" ry="33" fill="none" stroke="#a9693c" stroke-opacity=".25" stroke-width="1"/>
      <ellipse cx="34" cy="30" rx="12" ry="7" fill="#fff" opacity=".28"/>
      <path d="M17 66 a35 33 0 0 0 66 0 q-33 18 -66 0z" fill="#8a5227" opacity=".10"/>
      <ellipse cx="50" cy="65" rx="18" ry="14" fill="url(#${muzzle})"/>
      ${eyeL}${eyeR}
      <ellipse cx="50" cy="58.5" rx="6.6" ry="5" fill="#33241a"/>
      <ellipse cx="47.6" cy="56.6" rx="1.8" ry="1.2" fill="#fff" opacity=".55"/>
      ${mouth}
      <ellipse cx="30" cy="60" rx="5.4" ry="3.6" fill="#e58f83" opacity="${sad ? ".18" : ".45"}"/>
      <ellipse cx="70" cy="60" rx="5.4" ry="3.6" fill="#e58f83" opacity="${sad ? ".18" : ".45"}"/>
      ${sad ? `<path d="M62 52 q2 5 0 7 q-3 -2 0 -7" fill="#8ec8e8" opacity=".85"/>` : ""}
      ${badge}${sparkles}
    </g>
  </svg>`;
}
