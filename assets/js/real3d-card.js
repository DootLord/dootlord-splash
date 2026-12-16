// The real3d card in the featured list, built from the library it advertises.
// Used by entries in content.js with `card: 'real3d'`.
//
// The library lives in assets/vendor/real3d/ (copied from real3d's dist/).
// Without it, or in browsers with no WebGL2, the card keeps the site's normal
// panel look and the controls are removed. If WebGL2 exists but won't start,
// real3d uses its plain CSS look and style.css keeps the controls hidden.

const VENDOR = new URL('../vendor/real3d/', import.meta.url);
const MATERIALS = ['iron', 'brass', 'stone', 'wood'];

// Not one big link like the other cards: it has controls inside it.
export const real3dCard = (f, esc) => `
  <div class="panel feature feature-r3d reveal" data-r3d="panel" data-r3d-material="${MATERIALS[0]}">
    <div class="feature-main">
      <p class="r3d-status"><span data-r3d="lamp" data-r3d-pixel="2" data-r3d-ink="#7dffc8" aria-hidden="true"></span><span data-r3d="badge" data-r3d-pixel="2" data-r3d-color="#7dffc8">${esc(f.kicker)}</span></p>
      <h3 class="feature-tagline" data-r3d="text" data-r3d-pixel="2" data-r3d-text-scale="2">${esc(f.tagline)}</h3>
      <p>${esc(f.blurb)}</p>
      <ul class="points">${(f.points || []).map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>
    <div class="feature-cta">
      <a href="${esc(f.href)}" rel="noopener" data-r3d="button" data-r3d-pixel="2" data-r3d-color="#7dffc8">${esc(f.cta)}</a>
    </div>
    <div class="r3d-try" role="group" aria-label="Try real3d on this card">
      <div class="r3d-segments" role="radiogroup" aria-label="Card material">
        ${MATERIALS.map((m, i) => `<label data-r3d="segment" data-r3d-pixel="2"><input type="radio" name="r3d-material" value="${m}"${i ? '' : ' checked'}> ${m}</label>`).join('')}
      </div>
      <label class="r3d-lamp-level">Lamp <span data-r3d="slider" data-r3d-pixel="2"><input type="range" min="0.2" max="2" step="0.05" value="1"></span></label>
      <label data-r3d="switch" data-r3d-pixel="2"><input type="checkbox" role="switch"> Fire</label>
    </div>
  </div>`;

const load = (tag, attrs) => new Promise((resolve, reject) => {
  const el = Object.assign(document.createElement(tag), attrs);
  el.onload = resolve;
  el.onerror = reject;
  document.head.append(el);
});

async function start(card) {
  const controls = card.querySelector('.r3d-try');
  try {
    // don't create a context to find out: that alone stalls Firefox for ~200ms
    if (!window.WebGL2RenderingContext) throw new Error('no WebGL2');
    await load('link', { rel: 'stylesheet', href: new URL('real3d.css', VENDOR).href });
    await load('script', { src: new URL('real3d.js', VENDOR).href });
  } catch {
    controls.remove();
    card.querySelector('.feature-cta a').classList.add('btn');
    card.querySelector('[data-r3d="badge"]').classList.add('feature-badge');
    return;
  }
  controls.addEventListener('input', ({ target }) => {
    if (target.type === 'radio') card.dataset.r3dMaterial = target.value;
    else if (target.type === 'range') window.Real3D.light.set({ intensity: Number(target.value) });
    else if (target.checked) card.dataset.r3dFx = 'fire';
    else delete card.dataset.r3dFx;
  });
  // the card's height changed, so scroll positions below it did too
  requestAnimationFrame(() => window.ScrollTrigger?.refresh());
}

// waits for the page to settle so the splash animation goes first
export function initReal3dCard() {
  const card = document.querySelector('.feature-r3d');
  if (!card) return;
  const go = () => (window.requestIdleCallback || setTimeout)(() => start(card));
  if (document.readyState === 'complete') go();
  else addEventListener('load', go, { once: true });
}
