/* الدب: رسمة SVG واحدة بتتغير بالحجم والحالة والمرحلة.
   المرحلة بتكبر مع التقدم: 0 صغير، 1 وسط، 2 كبير.
   فيه تدرجات وظل وإضاءة عشان يبان مجسّم مش مسطح.
   الجسم كامل (راس + جسم + دراعين + رجلين) عشان يقدر يسقّف ويشاور،
   والحركة كلها CSS على مجموعات الـ SVG — مفيش صور ولا مكتبات. */

let uid = 0;

export function bearStage(doneCount) {
  if (doneCount >= 10) return 2;
  if (doneCount >= 4) return 1;
  return 0;
}

export function bearSVG({ size = 72, mood = "idle", stage = 0, part = "full" } = {}) {
  const id = "bear" + (++uid);
  const fur = `${id}fur`;
  const furDark = `${id}furDark`;
  const inner = `${id}inner`;
  const muzzle = `${id}muzzle`;
  const shadow = `${id}shadow`;
  const belly = `${id}belly`;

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

  const defs = `<defs>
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
      <radialGradient id="${belly}" cx="45%" cy="35%" r="72%">
        <stop offset="0%" stop-color="#ffe9d2"/>
        <stop offset="100%" stop-color="#eec4a0"/>
      </radialGradient>
      <radialGradient id="${shadow}" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#7a4b12" stop-opacity=".22"/>
        <stop offset="100%" stop-color="#7a4b12" stop-opacity="0"/>
      </radialGradient>
    </defs>`;

  /* الوش نفسه زي ما هو — بيتحط جوه مجموعة الراس */
  const head = `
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
      ${badge}${sparkles}`;

  /* نسخة الراس بس — للشعار الصغير في الهيدر */
  if (part === "head") {
    return `<svg class="bear bear-${mood} bear-part-head" viewBox="0 0 100 100" width="${size}" height="${size}" role="img" aria-label="بيبو">
    ${defs}
    <ellipse cx="50" cy="95" rx="30" ry="7" fill="url(#${shadow})"/>
    <g class="bear-head">${head}
    </g>
  </svg>`;
  }

  const height = Math.round(size * 170 / 120);
  return `<svg class="bear bear-${mood} bear-full" viewBox="0 0 120 170" width="${size}" height="${height}" role="img" aria-label="بيبو">
    ${defs}
    <ellipse cx="60" cy="166" rx="34" ry="6" fill="url(#${shadow})"/>

    <g class="bear-leg bear-leg-l">
      <rect x="44" y="136" width="14" height="26" rx="7" fill="url(#${furDark})"/>
      <ellipse cx="51" cy="160" rx="12.5" ry="7" fill="url(#${fur})"/>
      <ellipse cx="51" cy="159" rx="7" ry="4" fill="url(#${inner})" opacity=".9"/>
    </g>
    <g class="bear-leg bear-leg-r">
      <rect x="62" y="136" width="14" height="26" rx="7" fill="url(#${furDark})"/>
      <ellipse cx="69" cy="160" rx="12.5" ry="7" fill="url(#${fur})"/>
      <ellipse cx="69" cy="159" rx="7" ry="4" fill="url(#${inner})" opacity=".9"/>
    </g>

    <g class="bear-body">
      <ellipse cx="60" cy="112" rx="31" ry="35" fill="url(#${fur})"/>
      <ellipse cx="60" cy="112" rx="31" ry="35" fill="none" stroke="#a9693c" stroke-opacity=".22" stroke-width="1"/>
      <ellipse cx="60" cy="118" rx="19" ry="24" fill="url(#${belly})" opacity=".95"/>
      <ellipse cx="47" cy="92" rx="9" ry="6" fill="#fff" opacity=".18"/>
      <path d="M30 128 a31 35 0 0 0 60 0 q-30 16 -60 0z" fill="#8a5227" opacity=".08"/>
    </g>

    <g class="bear-arm bear-arm-l">
      <rect x="20" y="88" width="13.5" height="32" rx="6.7" fill="url(#${furDark})"/>
      <circle cx="26.7" cy="121" r="8" fill="url(#${fur})"/>
      <circle cx="26.7" cy="121" r="4.4" fill="url(#${inner})" opacity=".75"/>
    </g>
    <g class="bear-arm bear-arm-r">
      <rect x="86.5" y="88" width="13.5" height="32" rx="6.7" fill="url(#${furDark})"/>
      <circle cx="93.3" cy="121" r="8" fill="url(#${fur})"/>
      <circle cx="93.3" cy="121" r="4.4" fill="url(#${inner})" opacity=".75"/>
    </g>

    <g class="bear-head-wrap" transform="translate(16,2) scale(0.88)">
      <g class="bear-head">${head}
      </g>
    </g>
  </svg>`;
}
