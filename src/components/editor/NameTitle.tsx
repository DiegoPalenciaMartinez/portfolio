import { motion } from 'framer-motion';
import { useState } from 'react';

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

function Letters({ text, delay }: { text: string; delay: number }) {
  const [hovered, setHovered] = useState<number | null>(null);
  return (
    <>
      {[...text].map((letter, i) => (
        <motion.span
          key={i}
          className="relative inline-block"
          initial={{ y: '0.45em', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.55, ease: EASE_OUT, delay: delay + i * 0.035 }}
          onPointerEnter={() => setHovered(i)}
          onPointerLeave={() => setHovered(null)}
        >
          {hovered === i && (
            <motion.span
              aria-hidden
              className="pointer-events-none absolute inset-0 text-(--accent) mix-blend-screen"
              initial={{ x: 0, y: 0, opacity: 0.9 }}
              animate={{ x: [0, -5, 4, -2, 0], y: [0, 2, -2, 1, 0], opacity: [0.9, 0.9, 0.7, 0.5, 0] }}
              transition={{ duration: 0.32, ease: 'easeOut' }}
            >
              {letter}
            </motion.span>
          )}
          <motion.span
            className="relative inline-block"
            animate={hovered === i ? { x: [0, 3, -2, 0] } : { x: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
          >
            {letter}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}

/** The name as the scene's title object. The visible letters are decorative; the heading text is in aria-label. */
export default function NameTitle({ tagline }: { tagline: string }) {
  return (
    <div className="pointer-events-auto select-none">
      <h1 aria-label="Diego Palencia Martínez" className="leading-[0.86] font-[850] [font-stretch:125%] text-ink">
        <span aria-hidden className="block text-[clamp(3rem,15cqw,9.5rem)] tracking-[-0.02em]">
          <Letters text="DIEGO" delay={0.1} />
        </span>
        <span aria-hidden className="mt-[0.12em] flex flex-wrap items-baseline gap-x-[0.3em] text-[clamp(1.35rem,6.2cqw,4rem)]">
          <span className="bg-(--accent) px-[0.18em] pb-[0.04em] text-onaccent transition-colors duration-300">
            <Letters text="PALENCIA" delay={0.28} />
          </span>
          <span>
            <Letters text="MARTÍNEZ" delay={0.5} />
          </span>
        </span>
      </h1>
      <p className="mt-4 max-w-[52ch] text-[clamp(0.9rem,2.1cqw,1.15rem)] leading-snug text-dim">{tagline}</p>
    </div>
  );
}
