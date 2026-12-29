/**
 * frontend/companion-avatars.js
 * Original minimalist hand-drawn ink SVG companion engine.
 * Visual DNA: soft chubby mochi/bean proportions, warm espresso-brown rounded ink
 * outlines (#3B322C), tiny dot eyes, rosy pastel oval blush, gentle watercolor
 * fills, and dynamic pose overlays matching XiaoJiaYuSVG's API.
 * 100% original characters — zero third-party copyrighted IP traits.
 */
(function () {
  "use strict";

  const INK = "#3B322C";
  const BLUSH = "#FFA6B8";

  function renderFace(pose, opts) {
    const cx = opts.cx || 100;
    const cy = opts.cy || 84;
    const eyeSpread = opts.eyeSpread || 18;
    const dotColor = opts.dotColor || INK;
    const blushSpread = opts.blushSpread || 30;
    const mouthY = cy + 8;

    const cheeks = `
      <ellipse cx="${cx - blushSpread}" cy="${cy + 7}" rx="10" ry="5.5" fill="${BLUSH}" opacity="0.62"/>
      <ellipse cx="${cx + blushSpread}" cy="${cy + 7}" rx="10" ry="5.5" fill="${BLUSH}" opacity="0.62"/>
    `;

    if (pose === "radiant" || pose === "bounce") {
      return `
        ${cheeks}
        <path d="M${cx - eyeSpread - 6} ${cy + 1} Q${cx - eyeSpread} ${cy - 8} ${cx - eyeSpread + 6} ${cy + 1}"
              fill="none" stroke="${dotColor}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M${cx + eyeSpread - 6} ${cy + 1} Q${cx + eyeSpread} ${cy - 8} ${cx + eyeSpread + 6} ${cy + 1}"
              fill="none" stroke="${dotColor}" stroke-width="4.2" stroke-linecap="round"/>
        <path d="M${cx - 6} ${mouthY - 1} Q${cx - 3} ${mouthY + 4} ${cx} ${mouthY - 1} Q${cx + 3} ${mouthY + 4} ${cx + 6} ${mouthY - 1}"
              fill="none" stroke="${dotColor}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    }

    if (pose === "shielded" || pose === "ready") {
      return `
        ${cheeks}
        <circle cx="${cx - eyeSpread}" cy="${cy}" r="5" fill="${dotColor}"/>
        <circle cx="${cx + eyeSpread}" cy="${cy}" r="5" fill="${dotColor}"/>
        <circle cx="${cx - eyeSpread - 1.5}" cy="${cy - 1.8}" r="1.7" fill="#FFFFFF"/>
        <circle cx="${cx + eyeSpread - 1.5}" cy="${cy - 1.8}" r="1.7" fill="#FFFFFF"/>
        <path d="M${cx - eyeSpread - 6} ${cy - 11} L${cx - eyeSpread + 6} ${cy - 7}"
              stroke="${dotColor}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M${cx + eyeSpread + 6} ${cy - 11} L${cx + eyeSpread - 6} ${cy - 7}"
              stroke="${dotColor}" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M${cx - 5} ${mouthY + 2} Q${cx} ${mouthY - 1} ${cx + 5} ${mouthY + 2}"
              fill="none" stroke="${dotColor}" stroke-width="3.1" stroke-linecap="round"/>
      `;
    }

    if (pose === "curious") {
      return `
        ${cheeks}
        <circle cx="${cx - eyeSpread}" cy="${cy}" r="4.3" fill="${dotColor}"/>
        <circle cx="${cx + eyeSpread}" cy="${cy - 0.5}" r="4.3" fill="${dotColor}"/>
        <circle cx="${cx - eyeSpread - 1.2}" cy="${cy - 1.5}" r="1.4" fill="#FFFFFF"/>
        <circle cx="${cx + eyeSpread - 1.2}" cy="${cy - 2}" r="1.4" fill="#FFFFFF"/>
        <path d="M${cx + eyeSpread - 5} ${cy - 11} Q${cx + eyeSpread + 1} ${cy - 15} ${cx + eyeSpread + 6} ${cy - 10}"
              fill="none" stroke="${dotColor}" stroke-width="3" stroke-linecap="round"/>
        <ellipse cx="${cx}" cy="${mouthY + 2}" rx="3.5" ry="2.8" fill="none" stroke="${dotColor}" stroke-width="2.8"/>
      `;
    }

    return `
      ${cheeks}
      <circle cx="${cx - eyeSpread}" cy="${cy}" r="4.3" fill="${dotColor}"/>
      <circle cx="${cx + eyeSpread}" cy="${cy}" r="4.3" fill="${dotColor}"/>
      <circle cx="${cx - eyeSpread - 1.2}" cy="${cy - 1.4}" r="1.4" fill="#FFFFFF"/>
      <circle cx="${cx + eyeSpread - 1.2}" cy="${cy - 1.4}" r="1.4" fill="#FFFFFF"/>
      <path d="M${cx - 6} ${mouthY} Q${cx - 3} ${mouthY + 4} ${cx} ${mouthY} Q${cx + 3} ${mouthY + 4} ${cx + 6} ${mouthY}"
            fill="none" stroke="${dotColor}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
    `;
  }

  function renderAura(pose, shieldActive) {
    let out = "";
    if (pose === "radiant" || pose === "bounce") {
      out += `
        <g class="ca-sparkles" opacity="0.9">
          <path d="M36 42 L39 50 L47 53 L39 56 L36 64 L33 56 L25 53 L33 50 Z" fill="#F2B84B"/>
          <path d="M164 36 L166.5 42.5 L173 45 L166.5 47.5 L164 54 L161.5 47.5 L155 45 L161.5 42.5 Z" fill="#F2B84B"/>
          <circle cx="156" cy="78" r="3.5" fill="#1F5E4B" opacity="0.55"/>
          <circle cx="44" cy="84" r="3" fill="#E07A5F" opacity="0.55"/>
        </g>`;
    }
    if (pose === "curious") {
      out += `
        <g class="ca-curious">
          <path d="M150 42 Q150 32 158 32 Q165 32 165 39 Q165 44 159 46 L159 51"
                fill="none" stroke="#C27D1A" stroke-width="3.6" stroke-linecap="round"/>
          <circle cx="159" cy="57" r="2.2" fill="#C27D1A"/>
        </g>`;
    }
    if (pose === "shielded" || shieldActive) {
      out += `
        <g class="ca-bubble-shield">
          <ellipse cx="100" cy="96" rx="76" ry="74" fill="rgba(2, 132, 199, 0.14)" stroke="#0284C7" stroke-width="3.5" stroke-dasharray="10 6"/>
          <path d="M48 60 Q65 40 94 40" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round" opacity="0.85"/>
          <circle cx="148" cy="138" r="6" fill="rgba(255,255,255,0.72)"/>
        </g>`;
    }
    return out;
  }

  function renderCat(pose) {
    return `
      <defs>
        <linearGradient id="catFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#596370"/>
          <stop offset="100%" stop-color="#414A56"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="44" ry="8.5" fill="rgba(59,50,44,0.10)"/>
      <!-- Curled tail -->
      <path d="M134 128 Q168 124 166 102 Q164 88 154 94"
            fill="none" stroke="#414A56" stroke-width="14" stroke-linecap="round"/>
      <path d="M134 128 Q168 124 166 102 Q164 88 154 94"
            fill="none" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>
      <!-- Soft rounded cat ears -->
      <path d="M58 64 Q56 32 76 42 Q82 46 84 54 Z" fill="url(#catFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M142 64 Q144 32 124 42 Q118 46 116 54 Z" fill="url(#catFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M64 56 Q64 42 74 47" fill="none" stroke="#E4A7B2" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M136 56 Q136 42 126 47" fill="none" stroke="#E4A7B2" stroke-width="3.2" stroke-linecap="round"/>
      <!-- Chubby mochi body -->
      <path d="M100 44 C138 44 156 70 154 106 C152 142 132 154 100 154 C68 154 48 142 46 106 C44 70 62 44 100 44 Z"
            fill="url(#catFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Soft cream belly patch -->
      <path d="M74 114 C74 100 126 100 126 114 C126 138 116 149 100 149 C84 149 74 138 74 114 Z"
            fill="#FBF7F0"/>
      <!-- Tiny cream paws -->
      <ellipse cx="76" cy="149" rx="11" ry="7.5" fill="#FBF7F0" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="124" cy="149" rx="11" ry="7.5" fill="#FBF7F0" stroke="${INK}" stroke-width="4"/>
      <!-- Stubby arms -->
      <path d="M52 104 Q44 116 58 122 Q68 122 68 112" fill="url(#catFur)" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M148 104 Q156 116 142 122 Q132 122 132 112" fill="url(#catFur)" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <!-- Tiny brass compass star pin -->
      <circle cx="100" cy="116" r="8" fill="#EBB44D" stroke="${INK}" stroke-width="3.2"/>
      <path d="M100 110.5 L102 116 L100 121.5 L98 116 Z" fill="#FFFDF8"/>
      ${renderFace(pose, { cx: 100, cy: 84, eyeSpread: 18, blushSpread: 29, dotColor: "#FBF7F0" })}
    `;
  }

  function renderDino(pose) {
    return `
      <defs>
        <linearGradient id="dinoFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#CBE7CE"/>
          <stop offset="100%" stop-color="#A8D4AF"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="46" ry="8.5" fill="rgba(59,50,44,0.10)"/>
      <!-- Tiny rounded back bumps -->
      <path d="M90 45 Q100 30 110 45" fill="#FBF4DF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M68 53 Q74 41 84 49" fill="#FBF4DF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <path d="M116 49 Q126 41 132 53" fill="#FBF4DF" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
      <!-- Stubby dino tail -->
      <path d="M138 122 Q168 122 162 142 Q148 150 132 138 Z" fill="url(#dinoFill)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Chubby bean body -->
      <path d="M100 44 C136 44 152 68 152 106 C152 141 132 154 100 154 C68 154 48 141 48 106 C48 68 64 44 100 44 Z"
            fill="url(#dinoFill)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Warm cream belly -->
      <path d="M72 112 C72 98 128 98 128 112 C128 139 116 149 100 149 C84 149 72 139 72 112 Z"
            fill="#FBF7EC"/>
      <!-- Stubby feet -->
      <ellipse cx="76" cy="149" rx="12" ry="7.5" fill="url(#dinoFill)" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="124" cy="149" rx="12" ry="7.5" fill="url(#dinoFill)" stroke="${INK}" stroke-width="4"/>
      <!-- Stubby arms + little explorer leaf -->
      <path d="M52 104 Q42 114 56 122 Q68 122 68 110" fill="url(#dinoFill)" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M148 104 Q158 114 144 122 Q132 122 132 110" fill="url(#dinoFill)" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>
      <path d="M146 112 Q160 94 170 100 Q168 114 150 116 Z" fill="#6AA86D" stroke="${INK}" stroke-width="3.2" stroke-linejoin="round"/>
      <path d="M149 113 Q159 105 166 102" fill="none" stroke="${INK}" stroke-width="2" stroke-linecap="round"/>
      ${renderFace(pose, { cx: 100, cy: 84, eyeSpread: 18, blushSpread: 29, dotColor: INK })}
    `;
  }

  function renderShiba(pose) {
    return `
      <defs>
        <linearGradient id="shibaFur" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#F5CA94"/>
          <stop offset="100%" stop-color="#E7B172"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="44" ry="8.5" fill="rgba(59,50,44,0.10)"/>
      <!-- Curled fluffy tail -->
      <path d="M138 126 Q168 120 162 98 Q154 90 144 102" fill="url(#shibaFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Rounded triangular ears -->
      <path d="M58 66 Q50 32 76 42 Q82 46 84 54 Z" fill="url(#shibaFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M142 66 Q150 32 124 42 Q118 46 116 54 Z" fill="url(#shibaFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M64 56 Q62 44 74 48" fill="none" stroke="#FFF8EC" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M136 56 Q138 44 126 48" fill="none" stroke="#FFF8EC" stroke-width="3.5" stroke-linecap="round"/>
      <!-- Chubby body -->
      <path d="M100 44 C138 44 156 70 154 106 C152 142 132 154 100 154 C68 154 48 142 46 106 C44 70 62 44 100 44 Z"
            fill="url(#shibaFur)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Soft cream cheeks & muzzle -->
      <path d="M52 94 C62 78 86 78 100 84 C114 78 138 78 148 94 C146 132 132 149 100 149 C68 149 54 132 52 94 Z"
            fill="#FFFBF2"/>
      <!-- Tiny white shiba brows -->
      <ellipse cx="82" cy="64" rx="5.5" ry="3.2" fill="#FFFBF2"/>
      <ellipse cx="118" cy="64" rx="5.5" ry="3.2" fill="#FFFBF2"/>
      <!-- Forest-green explorer bandana -->
      <path d="M58 110 Q100 124 142 110 L132 125 L100 138 L68 125 Z"
            fill="#1F5E4B" stroke="${INK}" stroke-width="3.8" stroke-linejoin="round"/>
      <circle cx="100" cy="123" r="4" fill="#F2B84B" stroke="${INK}" stroke-width="2.2"/>
      <!-- Cute cream paws -->
      <ellipse cx="76" cy="149" rx="11" ry="7.5" fill="#FFFBF2" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="124" cy="149" rx="11" ry="7.5" fill="#FFFBF2" stroke="${INK}" stroke-width="4"/>
      <!-- Tiny nose above mouth -->
      <ellipse cx="100" cy="87" rx="4.2" ry="3" fill="${INK}"/>
      ${renderFace(pose, { cx: 100, cy: 84, eyeSpread: 19, blushSpread: 31, dotColor: INK })}
    `;
  }

  function renderBunny(pose) {
    return `
      <defs>
        <linearGradient id="bunnyFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#FFFDF8"/>
          <stop offset="100%" stop-color="#F2EAE0"/>
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="160" rx="43" ry="8.5" fill="rgba(59,50,44,0.10)"/>
      <!-- Soft floppy bunny ears -->
      <path d="M76 58 C62 20 74 10 86 24 C92 32 92 48 90 56 Z" fill="url(#bunnyFill)" stroke="${INK}" stroke-width="4.3" stroke-linejoin="round"/>
      <path d="M79 49 C72 28 77 20 84 30 C87 36 86 44 85 49 Z" fill="#FAD4CA"/>
      <path d="M124 58 C138 20 126 10 114 24 C108 32 108 48 110 56 Z" fill="url(#bunnyFill)" stroke="${INK}" stroke-width="4.3" stroke-linejoin="round"/>
      <path d="M121 49 C128 28 123 20 116 30 C113 36 114 44 115 49 Z" fill="#FAD4CA"/>
      <!-- Fluffy cotton tail -->
      <circle cx="148" cy="134" r="12" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <!-- Chubby mochi body -->
      <path d="M100 50 C136 50 152 74 150 109 C148 143 130 154 100 154 C70 154 52 143 50 109 C48 74 64 50 100 50 Z"
            fill="url(#bunnyFill)" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/>
      <!-- Stubby feet -->
      <ellipse cx="77" cy="149" rx="11" ry="7" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <ellipse cx="123" cy="149" rx="11" ry="7" fill="#FFFDF8" stroke="${INK}" stroke-width="4"/>
      <!-- Tiny atlas sketchbook held by paws -->
      <rect x="78" y="114" width="44" height="28" rx="5" fill="#C98A55" stroke="${INK}" stroke-width="3.6"/>
      <rect x="82" y="118" width="16" height="20" rx="2" fill="#FAF6EE"/>
      <rect x="102" y="118" width="16" height="20" rx="2" fill="#FAF6EE"/>
      <line x1="100" y1="115" x2="100" y2="141" stroke="${INK}" stroke-width="2.6"/>
      <!-- Little paws gripping the book -->
      <ellipse cx="74" cy="126" rx="8" ry="6.5" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      <ellipse cx="126" cy="126" rx="8" ry="6.5" fill="#FFFDF8" stroke="${INK}" stroke-width="3.5"/>
      ${renderFace(pose, { cx: 100, cy: 86, eyeSpread: 17, blushSpread: 28, dotColor: INK })}
    `;
  }

  function renderSVG(opts) {
    const o = opts || {};
    const id = o.id || "cat";
    const pose = o.pose || "greeting";
    const size = o.size || 120;
    const shieldActive = Boolean(o.shieldActive);

    let body;
    let label;
    if (id === "dino") {
      body = renderDino(pose);
      label = "小恐龍原創手繪角色";
    } else if (id === "shiba") {
      body = renderShiba(pose);
      label = "小柴犬原創手繪角色";
    } else if (id === "bunny") {
      body = renderBunny(pose);
      label = "兔兔原創手繪角色";
    } else {
      body = renderCat(pose);
      label = "小黑貓原創手繪角色";
    }

    return `
      <svg class="ca-svg-root pose-${pose}" width="${size}" height="${size}" viewBox="0 0 200 180"
           xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label}">
        ${body}
        ${renderAura(pose, shieldActive)}
      </svg>
    `;
  }

  window.CompanionAvatars = { renderSVG };
})();
