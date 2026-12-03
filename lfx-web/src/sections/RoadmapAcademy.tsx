/// <reference types="vite/client" />
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { wa } from '../config';
import shotFundamentos from '../assets/academia/fundamentos.webp';
import shotInstitucional from '../assets/academia/institucional.webp';
import shotRiesgo from '../assets/academia/riesgo.webp';
import shotPsicologia from '../assets/academia/psicologia.webp';

/* "Tu ruta de aprendizaje": the path of a new VIP member, as numbered rows. Left: the real class
   counts of the academy. Right: the 5 steps; opening one shows what happens and a capture when there is one. */

type Phase = { title: string; unit: string; shot?: string; shotAlt?: string; items: string[] };

// The path a new VIP member follows, from the first WhatsApp message to using every tool.
const PHASES: Phase[] = [
  {
    title: 'Entras a la Comunidad VIP', unit: 'Primer día',
    items: [
      'Escribes a Leo por WhatsApp',
      'Leo te explica cada canal y resuelve tus dudas',
      'Recibes acceso a los grupos de la comunidad en Telegram',
    ],
  },
  {
    title: 'Empiezas por la academia', unit: '47 clases grabadas', shot: shotFundamentos,
    shotAlt: 'Curso de TradingView dentro de la academia LFX, con sus tres partes',
    items: [
      'Fundamentos del mercado y TradingView',
      'Análisis institucional: cómo se mueve el dinero',
      'Estrategia de scalping',
      'Psicología y mentalidad del trader',
    ],
  },
  {
    title: 'Aprendes a gestionar el riesgo', unit: '4 guías en PDF', shot: shotRiesgo,
    shotAlt: 'Módulo de Gestión de Riesgo en la academia LFX, con sus guías en PDF',
    items: [
      'Fundamentos de gestión de riesgo LFX',
      'Risk/Reward y sistema de TPs LFX',
      'Cálculo de riesgo y lotaje LFX',
      'Mi plan de gestión LFX',
    ],
  },
  {
    title: 'Operas con las señales', unit: 'Oro, Forex e índices', shot: shotInstitucional,
    shotAlt: 'Secciones de análisis institucional en la academia LFX',
    items: [
      'Eliges tu canal: oro (XAUUSD), Forex o índices',
      'Cada señal trae entrada, Stop Loss y Take Profit',
      'Sigues las actualizaciones de la operación hasta el cierre',
    ],
  },
  {
    title: 'Avanzas en vivo con la comunidad', unit: 'Cada día', shot: shotPsicologia,
    shotAlt: 'Curso "Mentalidad en el Trading" en la academia LFX',
    items: [
      'Análisis en vivo en las sesiones de Asia, New York e institucional',
      'Usas el indicador institucional LFX en tu análisis',
      'Compartes operaciones y dudas con otros traders de la comunidad',
    ],
  },
];

// Class counts as the academy shows them (moved here from the old "Todo lo que vas a estudiar" block).
const COUNTS = [
  { n: '29', title: 'Trading institucional', text: 'Estructura real del mercado, Fibonacci institucional, macro y TradingView.' },
  { n: '13', title: 'Estrategia de scalping', text: 'Entradas de alta precisión en timeframes bajos, con intensivos.' },
  { n: '05', title: 'Mentalidad del trader', text: 'Disciplina, control emocional y bitácora.' },
];

const phaseHref = () => wa('Leo, quiero formar parte de la Comunidad VIP. ¿Cómo empiezo?');
const EASE = [0.16, 1, 0.3, 1] as const;

function PhaseRow({ phase, n, still }: { phase: Phase; n: number; still: boolean | null }) {
  const [open, setOpen] = useState(false);
  const id = `fase-${n}`;
  return (
    <motion.li
      variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.7, ease: EASE }}
      className={`border-t border-white/15 transition-colors ${open ? 'bg-white/[.03]' : ''}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((o) => !o)}
        className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 px-1 py-6 text-left sm:gap-8 sm:px-3 sm:py-7"
      >
        <span className={`lfx-num text-[40px] leading-none transition-colors sm:text-[56px] ${open ? 'text-[#e7b744]' : 'text-white/25 group-hover:text-[#e7b744]'}`}>
          {String(n).padStart(2, '0')}
        </span>
        <span className="transition-transform duration-500 group-hover:translate-x-1.5">
          <span className="block text-[19px] font-semibold tracking-[-0.02em] text-white sm:text-2xl">{phase.title}</span>
          <span className="mt-1 block text-sm text-white/50">{phase.unit}</span>
        </span>
        <span className={`grid h-11 w-11 place-items-center rounded-full border border-white/20 transition-all duration-500 group-hover:border-white/60 ${open ? 'rotate-45 bg-white text-black' : 'text-white'}`}>
          <Plus className="h-4 w-4" aria-hidden="true" />
        </span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={id}
            key="body"
            initial={still ? false : { height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={still ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="overflow-hidden"
          >
            <div className={`grid gap-6 px-1 pb-8 sm:px-3 ${phase.shot ? 'md:grid-cols-[1.05fr_1fr]' : ''}`}>
              {phase.shot && <img src={phase.shot} alt={phase.shotAlt} loading="lazy" className="w-full rounded-xl border border-white/10" />}
              <div>
                <ol>
                  {phase.items.map((v, i) => (
                    <li key={v} className="flex items-start gap-3 border-b border-white/10 py-3 text-sm text-white/80">
                      <span className="w-6 shrink-0 text-white/35">{String(i + 1).padStart(2, '0')}</span>
                      <span className="flex-1">{v}</span>
                    </li>
                  ))}
                </ol>
                <a href={phaseHref()} target="_blank" rel="noopener noreferrer"
                  className="mt-5 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-5 text-sm font-semibold text-black transition-transform hover:-translate-y-0.5">
                  Quiero formar parte de la Comunidad VIP
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  );
}

export default function RoadmapAcademy() {
  const still = useReducedMotion();
  const reveal = { initial: still ? false : 'hidden', whileInView: 'show', viewport: { once: true, margin: '-12% 0px' } } as const;
  return (
    <section className="bg-black px-4 py-24 font-[family-name:var(--sans)] text-white sm:px-8 sm:py-32">
      <div className="mx-auto max-w-[1326px]">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">03 · Comunidad VIP</p>
            <h2 className="lfx-display mt-4 text-[38px] leading-[.92] sm:text-6xl lg:text-[80px]">Tu ruta de<br />aprendizaje</h2>
          </div>
          <p className="max-w-sm text-white/55">Así es tu proceso desde que entras a la Comunidad VIP hasta que aprovechas todas sus herramientas.</p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
          <motion.div {...reveal} variants={{ hidden: { opacity: 0, y: 28 }, show: { opacity: 1, y: 0 } }} transition={{ duration: 0.8, ease: EASE }} className="lg:sticky lg:top-24 lg:self-start">
            <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">Lo que estudias en la academia</p>
            <ul className="mt-4">
              {COUNTS.map((c) => (
                <li key={c.title} className="grid grid-cols-[auto_1fr] items-baseline gap-5 border-t border-white/15 py-4">
                  <span className="lfx-num text-[34px] leading-none text-white">{c.n}</span>
                  <span>
                    <span className="block font-semibold">{c.title} <span className="ml-1 text-[11px] font-medium uppercase tracking-[0.16em] text-white/40">clases</span></span>
                    <span className="mt-1 block text-sm text-white/50">{c.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.ol {...reveal} variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }} className="border-b border-white/15">
            {PHASES.map((p, i) => (
              <PhaseRow key={p.title} phase={p} n={i + 1} still={still} />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
