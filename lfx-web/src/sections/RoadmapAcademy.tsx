/// <reference types="vite/client" />
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { BookOpen, Brain, ChevronDown, FileText, LineChart, Play, Shield, type LucideIcon } from 'lucide-react';
import shotFundamentos from '../assets/academia/fundamentos.webp';
import shotInstitucional from '../assets/academia/institucional.webp';
import shotRiesgo from '../assets/academia/riesgo.webp';
import shotPsicologia from '../assets/academia/psicologia.webp';

/* "Tu Ruta de Aprendizaje": the 4 free modules as a vertical timeline. Phases stagger in on scroll,
   a card lifts on hover and shows "Ver módulo"; its lessons and a real capture of the academy
   only appear when that module is opened. */

type Phase = { title: string; icon: LucideIcon; unit: string; pdf?: boolean; shot: string; shotAlt: string; items: string[] };

// Titles copied from the academy's own screens (captures in src/assets/academia).
const PHASES: Phase[] = [
  {
    title: 'Fundamentos del Mercado', icon: BookOpen, unit: 'clases', shot: shotFundamentos,
    shotAlt: 'Curso de TradingView dentro de la academia LFX, con sus tres partes',
    items: [
      'Aprende a utilizar TradingView como un profesional · Parte 1',
      'Aprende a utilizar TradingView como un profesional · Parte 2',
      'Aprende a utilizar TradingView como un profesional · Parte 3',
      'Lenguaje de velas institucional · Parte 1',
    ],
  },
  {
    title: 'Análisis Institucional', icon: LineChart, unit: 'clases', shot: shotInstitucional,
    shotAlt: 'Secciones "La Realidad del Trading Institucional" y "Cómo se Mueve el Dinero" en la academia LFX',
    items: [
      'La realidad del trading institucional · Parte 1',
      'La realidad del trading institucional · Parte 2',
      'Estructura real del mercado · Parte 1',
      'Cómo se mueve el dinero · Parte 1',
    ],
  },
  {
    title: 'Gestión de Riesgo', icon: Shield, unit: 'guías en PDF', pdf: true, shot: shotRiesgo,
    shotAlt: 'Módulo de Gestión de Riesgo en la academia LFX, con sus guías en PDF',
    items: [
      'Fundamentos de gestión de riesgo LFX',
      'Risk/Reward y sistema de TPs LFX',
      'Cálculo de riesgo y lotaje LFX',
      'Mi plan de gestión LFX',
    ],
  },
  {
    title: 'Psicología del Trader', icon: Brain, unit: 'clases', shot: shotPsicologia,
    shotAlt: 'Curso "Mentalidad en el Trading" en la academia LFX',
    items: [
      'Psicología de trading: el camino a la rentabilidad · Parte 1',
      'Psicología de trading: el camino a la rentabilidad · Parte 2 (bitácora como un profesional)',
      'Psicología de trading: el camino a la rentabilidad · Parte 3',
      'Los hábitos que construyen un trader rentable · Parte 1',
    ],
  },
];

// Touch screens have no hover, so there the button is always shown.
const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover)').matches;

function PhaseCard({ phase, n, still }: { phase: Phase; n: number; still: boolean | null }) {
  const [hover, setHover] = useState(false);
  const [open, setOpen] = useState(false);
  const Icon = phase.icon;
  const showBtn = !canHover || hover || open;
  const listId = `fase-${n}-contenido`;

  return (
    <motion.li
      variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative pl-14 sm:pl-20"
    >
      {/* node on the timeline */}
      <span className="absolute left-0 top-6 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-[#0A0A0A] text-sm font-semibold text-[#D4AF37] sm:left-2">
        {n}
      </span>

      <motion.div
        onHoverStart={() => setHover(true)}
        onHoverEnd={() => setHover(false)}
        onFocus={() => setHover(true)}
        onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && setHover(false)}
        whileHover={still ? undefined : { y: -5 }}
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className="rounded-2xl border border-white/10 bg-[#1A1A1A] p-6 sm:p-8"
      >
        <div className="flex items-start gap-4">
          <Icon className="mt-1 h-6 w-6 shrink-0 text-[#D4AF37]" aria-hidden="true" />
          <div className="flex-1">
            <p className="text-xs uppercase tracking-[0.18em] text-white/45">Fase {n}</p>
            <h3 className="mt-1 text-xl font-semibold text-white sm:text-2xl">{phase.title}</h3>
            <p className="mt-1 text-sm text-white/55">{phase.items.length} {phase.unit}</p>
          </div>
        </div>

        <motion.button
          type="button"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((o) => !o)}
          animate={{ opacity: showBtn ? 1 : 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-medium text-white hover:border-[#D4AF37]/60 focus-visible:opacity-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D4AF37]"
        >
          {open ? 'Ocultar módulo' : 'Ver módulo'}
          <ChevronDown className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
        </motion.button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={listId}
              key="videos"
              initial={still ? false : { height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={still ? undefined : { height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              {/* real capture of the academy, edges faded into the card */}
              <img
                src={phase.shot}
                alt={phase.shotAlt}
                loading="lazy"
                className="mt-6 w-full rounded-xl"
                style={{ maskImage: 'radial-gradient(120% 100% at 50% 40%, #000 55%, transparent 100%)', WebkitMaskImage: 'radial-gradient(120% 100% at 50% 40%, #000 55%, transparent 100%)' }}
              />
              <ol className="mt-4">
                {phase.items.map((v, i) => (
                  <li key={v} className="flex items-center gap-3 border-t border-white/10 py-3 text-sm text-white/80">
                    {phase.pdf ? (
                      <FileText className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    ) : (
                      <Play className="h-4 w-4 shrink-0 text-[#D4AF37]" aria-hidden="true" />
                    )}
                    <span className="text-white/40">{String(i + 1).padStart(2, '0')}</span>
                    {v}
                  </li>
                ))}
              </ol>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.li>
  );
}

export default function RoadmapAcademy() {
  const still = useReducedMotion();
  return (
    <section className="bg-[#0A0A0A] px-4 py-24 text-white font-['Inter',system-ui,sans-serif] sm:px-8 sm:py-32">
      <div className="mx-auto max-w-3xl">
        <h2 className="text-4xl font-bold tracking-tight sm:text-5xl">Tu Ruta de Aprendizaje</h2>
        <p className="mt-4 max-w-lg text-white/60">Cuatro fases, en orden. Abre cada una cuando termines la anterior.</p>

        <div className="relative mt-16">
          {/* the timeline */}
          <span aria-hidden="true" className="absolute bottom-6 left-5 top-6 w-px bg-gradient-to-b from-[#D4AF37]/60 via-white/15 to-transparent sm:left-7" />
          <motion.ol
            initial={still ? false : 'hidden'}
            whileInView="show"
            viewport={{ once: true, margin: '-15% 0px' }}
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.15 } } }}
            className="space-y-8"
          >
            {PHASES.map((p, i) => (
              <PhaseCard key={p.title} phase={p} n={i + 1} still={still} />
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
