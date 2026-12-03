import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { wa } from '../config';
import shot1 from '../assets/academia/fundamentos.webp';
import shot2 from '../assets/academia/institucional.webp';
import shot3 from '../assets/academia/riesgo.webp';
import shot4 from '../assets/academia/psicologia.webp';

const ACADEMY_HREF = wa('Leo, quiero entrar a la academia gratuita de LFX. ¿Cómo puedo acceder?');

/* Full-screen hero for LFX Academy: the four academy screens crossfade with a slow zoom
   (the walkthrough video already plays in the route below, so it is not repeated here). */
const SHOTS = [shot1, shot2, shot3, shot4];

const TITLE = 'Aprende a leer el mercado como las instituciones. Sin promesas, con método.';
// "Sin promesas, con método." carries the moving shine (DesignPro).
const SHINE_FROM = TITLE.split(' ').indexOf('Sin');

export default function HeroAcademy() {
  const still = useReducedMotion();
  const words = TITLE.split(' ');

  return (
    <section className="relative isolate flex h-[100svh] min-h-[560px] items-end overflow-hidden bg-[#0A0A0A] text-white font-[family-name:var(--sans)]">
      <div className="lfx-kb absolute inset-0 -z-20" aria-hidden="true">
        {SHOTS.map((src, i) => <img key={src} src={src} alt="" style={{ animationDelay: `${i * 6}s` }} />)}
      </div>
      {/* darken + melt into the next section */}
      <div className="absolute inset-0 -z-10 bg-black/60" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-b from-transparent to-[#0A0A0A]" />

      <div className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-8 sm:pb-24">
        <p className="mb-6 text-xs font-medium uppercase tracking-[0.2em] text-[#D4AF37]">LFX Academy</p>

        <h1 aria-label={TITLE} className="lfx-display max-w-5xl text-[34px] leading-[.95] sm:text-5xl lg:text-[68px]">
          {words.map((w, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className={`mr-[0.25em] inline-block ${i >= SHINE_FROM ? 'lfx-shiny' : ''}`}
              initial={still ? false : { opacity: 0, y: 20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.6, delay: 0.2 + i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              {w}
            </motion.span>
          ))}
        </h1>

        <motion.div
          initial={still ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 + words.length * 0.08 }}
        >
          <p className="mt-6 max-w-xl text-lg text-white/75">
            Accede a nuestra academia gratuita y opera en vivo junto a nosotros.
          </p>

          <motion.a
            href={ACADEMY_HREF}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={still ? undefined : { scale: 1.02 }}
            whileTap={still ? undefined : { scale: 0.98 }}
            className="mt-8 inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/20 bg-white/10 px-6 py-3 text-base font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] backdrop-blur-xl transition-colors hover:border-[#D4AF37]/60 hover:bg-white/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D4AF37]"
          >
            Unirme a la Academia Gratuita
            <ArrowUpRight className="h-4 w-4 text-[#D4AF37]" aria-hidden="true" />
          </motion.a>

          <p className="mt-4 max-w-md text-xs leading-relaxed text-gray-400">
            El trading conlleva riesgo de pérdida de capital. La Comunidad LFX es un espacio educativo y no constituye
            asesoría de inversión personalizada.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
