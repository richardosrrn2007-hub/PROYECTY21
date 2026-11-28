import { useEffect, useRef, useState } from 'react';
import { useZoom } from './Sections';
import './ring.css';

/* "Lo que hay dentro": a 3D ring of 16 real screenshots spinning over the gold pour.
   It forms when the section comes into view, opens into a wide cylinder, then keeps
   turning slowly. Drag (mouse or finger) to spin it; tap a card to enlarge it.
   Below it, the one-minute tour video. */

type World = 'academia' | 'senales' | 'vivo';
const WORLDS: Record<World, { label: string; c: string; on: string }> = {
  academia: { label: 'Academia', c: '#3D8BFF', on: '#FFFFFF' },
  senales: { label: 'Señales VIP', c: '#E7B744', on: '#1A1205' },
  vivo: { label: 'En vivo', c: '#9B4DFF', on: '#FFFFFF' },
};
const SITES: [string, World][] = [
  ['La realidad del trading institucional', 'academia'], ['Señales de oro · XAUUSD', 'senales'],
  ['Estructura real del mercado', 'academia'], ['Sesión Asia en vivo', 'vivo'],
  ['Nunca ser liquidado', 'academia'], ['Señales Forex', 'senales'],
  ['Scalping en vivo', 'vivo'], ['Fibonacci institucional', 'academia'],
  ['Señales de índices · NAS100', 'senales'], ['Calendario de sesiones', 'vivo'],
  ['Gestiona tu cuenta', 'academia'], ['Resultados semanales VIP', 'senales'],
  ['Operativa en vivo', 'vivo'], ['Psicología de trading', 'academia'],
  ['XAUUSD en take profit', 'senales'], ['TradingView como un profesional', 'academia'],
];
const N = SITES.length;
const SRCS = ['./anillo/k01.webp', './anillo/k02.webp', './anillo/k03.webp', './anillo/k04.webp', './anillo/k05.webp', './anillo/k06.webp', './anillo/k07.webp', './anillo/k08.webp', './anillo/k09.webp', './anillo/k10.webp', './anillo/k11.webp', './anillo/k12.webp', './anillo/k13.webp', './anillo/k14.webp', './anillo/k15.webp', './anillo/k16.webp'];
const src = (k: number) => SRCS[k];
const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const easeExp = (t: number) => 1 - Math.pow(1 - t, 3.2);

export function RingSection() {
  const stage = useRef<HTMLDivElement>(null);
  const lens = useRef<HTMLDivElement>(null);
  const centre = useRef<HTMLDivElement>(null);
  const cards = useRef<(HTMLButtonElement | null)[]>([]);
  const fx = useRef<HTMLCanvasElement>(null);
  const [focus, setFocus] = useState<World | null>(null);
  const zoom = useZoom();

  useEffect(() => {
    const st = stage.current!, ln = lens.current!, ce = centre.current!, cv = fx.current!;
    const ctx = cv.getContext('2d')!;
    const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let formation = RM ? 1 : 0, expansion = RM ? 1 : 0, started = RM, startT = 0;
    let m = 0, g = 0, gv = 0, E = 1, last = performance.now(), raf = 0, visible = false;
    let drag: { x: number; m: number; moved: boolean } | null = null;
    const tilts = SITES.map(() => ({ rx: 0, ry: 0, tz: 0, trx: 0, try_: 0, ttz: 0 }));
    let hovered = -1;
    let sp: { u: number; v: number; s: number; r: number; p: number }[] = [];

    const sizeFx = () => {
      const r = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 1.5);
      cv.width = r.width * d; cv.height = r.height * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      sp = Array.from({ length: Math.round(r.width / 16) }, () => ({ u: Math.random(), v: Math.random(), s: 0.4 + Math.random(), r: Math.random(), p: Math.random() * 6.28 }));
    };

    const place = () => {
      const e = expansion, f = formation;
      const tilt = -22 * (1 - e), radius = 460 + 1340 * e;
      const anchor = -radius * Math.sin(rad(tilt)) + 460 * Math.sin(rad(-22)) * (1 - e);
      const persp = 1000 - 240 * e, roll = -20 * (1 - e), cs = 0.52 + 1.78 * e * e;
      const H = st.clientHeight, W = st.clientWidth;
      const ws = W <= 820 ? 0.8 : H <= 620 ? 0.9 : 1.1;
      const fit = Math.min(1.05, (W - 32) / 1240, (0.66 * H) / 800) / ws;
      const A = ws * (fit + (1 - fit) * e);
      ln.style.perspective = persp * A + 'px';
      ce.style.transform = `translate(${160 * Math.sin(rad(roll)) * A}px, ${anchor * A}px) rotateZ(${roll}deg) rotateX(${tilt}deg) scale3d(${A},${A},${A})`;
      const done = expansion >= 1;
      cards.current.forEach((el, i) => {
        if (!el) return;
        const r = ((((360 * i) / N + g + 180) % 360) + 360) % 360 - 180;
        const n = r + 180, a = n / 360;
        const ii = clamp((f - 0.7 * a) / 0.3), s = 1 - (1 - ii) ** 3;
        const l = -180 + n * s, cr = radius - (1 - s) * a * 24;
        const x = -Math.sin(rad(l)) * cr, z = -Math.cos(rad(l)) * cr;
        const hide = z * Math.cos(rad(tilt)) >= persp - 70 || (done && Math.abs(r) > 96);
        el.style.transform = `translate3d(${x}px,0,${z}px) rotateY(${l}deg) scale(${cs})`;
        el.style.opacity = hide ? '0' : String(Math.min(1, 2.5 * ii));
        el.style.visibility = hide ? 'hidden' : 'visible';
        const t = tilts[i];
        (el.firstElementChild as HTMLElement).style.transform = `rotateX(${t.rx}deg) rotateY(${t.ry}deg) translateZ(${t.tz}px)`;
      });
    };

    const drawFx = (now: number) => {
      if (RM) return;
      const w = cv.clientWidth, h = cv.clientHeight, t = now / 1000;
      ctx.clearRect(0, 0, w, h);
      for (const p of sp) {
        const life = (t * 0.05 * p.s + p.v) % 1;
        const x = (p.u + Math.sin(t * 0.7 + p.p) * 0.015) * w, y = h * (1.02 - life * 1.1);
        const al = Math.sin(life * Math.PI) * (0.35 + 0.55 * Math.abs(Math.sin(t * 3 + p.p)));
        const rr = (0.6 + p.r * 1.8) * 4;
        const gr = ctx.createRadialGradient(x, y, 0, x, y, rr);
        gr.addColorStop(0, `rgba(255,214,140,${al})`); gr.addColorStop(0.4, `rgba(255,160,60,${al * 0.45})`); gr.addColorStop(1, 'rgba(255,140,40,0)');
        ctx.fillStyle = gr; ctx.beginPath(); ctx.arc(x, y, rr, 0, 6.283); ctx.fill();
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(50, now - last); last = now;
      const k = Math.min(3, dt / 16.67);
      if (started && !RM) {
        const el = now - startT;
        formation = clamp(el / 2400);
        if (el > 2400) expansion = easeExp(clamp((el - 2400) / 1900));
      }
      E += ((hovered >= 0 ? 0.2 : 1) - E) * Math.min(1, 0.08 * k);
      if (!drag && !RM) m += (expansion >= 1 ? 0.3 : 0.3 * (0.5 + 0.5 * expansion) * clamp((78 - m) / 20)) * E * k;
      if (RM) g = m;
      else { const s = dt / 1000, F = 150 * (m - g) - 27 * gv; gv += F * s; g += gv * s; }
      const kk = 1 - Math.exp(-dt / 70);
      tilts.forEach((t) => { t.rx += (t.trx - t.rx) * kk; t.ry += (t.try_ - t.ry) * kk; t.tz += (t.ttz - t.tz) * kk; });
      place(); drawFx(now);
      if (visible) raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(([en]) => {
      visible = en.isIntersecting;
      if (visible) {
        if (!started && en.intersectionRatio > 0.35) { started = true; startT = performance.now(); }
        last = performance.now(); cancelAnimationFrame(raf); raf = requestAnimationFrame(tick);
      }
    }, { threshold: [0, 0.35, 0.6] });
    io.observe(st);

    const down = (e: PointerEvent) => { if (expansion < 1 || (e.pointerType === 'mouse' && e.button !== 0)) return; drag = { x: e.clientX, m, moved: false }; };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) > 5) { drag.moved = true; st.classList.add('dragging'); }
      if (drag.moved) m = drag.m + 0.2 * dx;
    };
    const up = () => { if (drag?.moved) st.dataset.justDragged = String(performance.now()); drag = null; st.classList.remove('dragging'); };
    st.addEventListener('pointerdown', down);
    addEventListener('pointermove', move, { passive: true });
    addEventListener('pointerup', up);
    addEventListener('pointercancel', up);

    const els = cards.current;
    const onMove = (i: number) => (e: MouseEvent) => {
      const el = els[i]!; const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      Object.assign(tilts[i], { trx: -20 * y, try_: 24 * x, ttz: 45 }); hovered = i;
    };
    const onLeave = (i: number) => () => { Object.assign(tilts[i], { trx: 0, try_: 0, ttz: 0 }); if (hovered === i) hovered = -1; };
    const handlers = els.map((el, i) => { const mv = onMove(i), lv = onLeave(i); el?.addEventListener('mousemove', mv); el?.addEventListener('mouseleave', lv); return [mv, lv] as const; });

    sizeFx(); place();
    addEventListener('resize', sizeFx);
    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      st.removeEventListener('pointerdown', down);
      removeEventListener('pointermove', move); removeEventListener('pointerup', up); removeEventListener('pointercancel', up);
      removeEventListener('resize', sizeFx);
      els.forEach((el, i) => { el?.removeEventListener('mousemove', handlers[i][0]); el?.removeEventListener('mouseleave', handlers[i][1]); });
    };
  }, []);

  const openCard = (i: number) => {
    const t = Number(stage.current?.dataset.justDragged || 0);
    if (performance.now() - t < 80) return;
    zoom.open({ src: src(i), alt: SITES[i][0] });
  };

  return (
    <section className="ring-sec" id="dentro" aria-labelledby="ring-h">
      <div className="ring-head">
        <h2 id="ring-h" className="sc-h2">Lo que hay dentro</h2>
        <div className="ring-legend" role="list" aria-label="Filtrar por tipo de contenido">
          {(Object.keys(WORLDS) as World[]).map((w) => (
            <button
              key={w}
              type="button"
              role="listitem"
              className={focus === w ? 'on' : ''}
              style={{ ['--wc' as string]: WORLDS[w].c }}
              onMouseEnter={() => setFocus(w)}
              onMouseLeave={() => setFocus(null)}
              onFocus={() => setFocus(w)}
              onBlur={() => setFocus(null)}
              onClick={() => setFocus(focus === w ? null : w)}
            >
              <i />
              {WORLDS[w].label}
            </button>
          ))}
        </div>
      </div>
      <div className="ring-stage" ref={stage} data-focus={focus ?? undefined}>
        <img className="ring-bg" src="./fotos/oro-vertido.webp" alt="" />
        <div className="ring-lens" ref={lens}>
          <div className="ring-centre" ref={centre}>
            {SITES.map(([t, w], i) => (
              <button
                key={t}
                type="button"
                className="ring-card"
                data-w={w}
                ref={(el) => (cards.current[i] = el)}
                style={{ ['--wc' as string]: WORLDS[w].c, ['--won' as string]: WORLDS[w].on }}
                onClick={() => openCard(i)}
                aria-label={`${t}, ${WORLDS[w].label}. Ampliar`}
              >
                <span className="ring-tilt">
                  <span className="ring-frame" />
                  <span className="ring-face">
                    <img src={src(i)} alt="" draggable={false} loading="lazy" decoding="async" />
                    <span className="ring-bar">
                      <small>{WORLDS[w].label}</small>
                      <b>{t}</b>
                    </span>
                    <span className="ring-dim" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <canvas className="ring-fx" ref={fx} />
        <div className="ring-haze" />
        <p className="ring-hint">Arrastra para girar · toca una tarjeta para verla</p>
      </div>

      <div className="tour-vid">
        <div className="tour-vid__text">
          <h3>Así es por dentro.</h3>
          <p>Leo te enseña la plataforma en un minuto: sesiones en vivo, gestión de riesgo, clases y audiolibros.</p>
        </div>
        <TourVideo />
      </div>
      {zoom.view}
    </section>
  );
}

function TourVideo() {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`tour-vid__player${playing ? ' playing' : ''}`}>
      <video ref={v} src="./video/lfx-por-dentro.mp4" poster="./video/poster.jpg" preload="none" playsInline controls={playing} onPlay={() => setPlaying(true)} />
      {!playing && (
        <button type="button" className="tour-vid__play" onClick={() => { setPlaying(true); v.current?.play(); }} aria-label="Reproducir el recorrido de 57 segundos">
          <span>▶</span>
          Ver el recorrido · 57 s
        </button>
      )}
    </div>
  );
}
