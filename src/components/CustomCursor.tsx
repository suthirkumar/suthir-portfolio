
import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { useFinePointer, useReducedMotionPref } from '../hooks/useMedia';

const LABELS: Record<string, string> = {
  view: 'VIEW',
  play: '▶',
  link: '↗',
  drag: '↔',
  close: '✕',
};

export default function CustomCursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotionPref();
  const enabled = fine && !reduced;

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  // Smooth cursor movement
  const sx = useSpring(x, {
    stiffness: 800,
    damping: 34,
    mass: 0.35,
  });

  const sy = useSpring(y, {
    stiffness: 800,
    damping: 34,
    mass: 0.35,
  });

  const [mode, setMode] = useState<string | null>(null);
  const [hoverLink, setHoverLink] = useState(false);
  const [visible, setVisible] = useState(false);
  const [down, setDown] = useState(false);

  useEffect(() => {
    if (!enabled) return;

    document.documentElement.classList.add('has-custom-cursor');

    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);

      const target = e.target;
      if (!(target instanceof Element)) return;

      const tagged = target.closest<HTMLElement>('[data-cursor]');
      const interactive = target.closest('a, button, [role="button"]');

      setMode(tagged?.dataset.cursor ?? null);
      setHoverLink(!tagged && !!interactive);
    };

    const leave = () => setVisible(false);
    const enter = () => setVisible(true);
    const press = () => setDown(true);
    const release = () => setDown(false);

    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    document.documentElement.addEventListener('pointerenter', enter);
    window.addEventListener('pointerdown', press);
    window.addEventListener('pointerup', release);
    window.addEventListener('blur', leave);
    window.addEventListener('focus', enter);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      document.documentElement.removeEventListener('pointerenter', enter);
      window.removeEventListener('pointerdown', press);
      window.removeEventListener('pointerup', release);
      window.removeEventListener('blur', leave);
      window.removeEventListener('focus', enter);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const label = mode ? LABELS[mode] : null;
  const size = label ? (mode === 'view' ? 72 : 52) : hoverLink ? 34 : 10;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[200] flex items-center justify-center rounded-full"
      style={{
        x: sx,
        y: sy,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        width: size,
        height: size,
        opacity: visible ? 1 : 0,
        scale: down ? 0.85 : 1,
        backgroundColor: label
          ? 'rgba(6,182,212,0.92)'
          : hoverLink
            ? 'rgba(244,241,236,0.08)'
            : 'rgba(244,241,236,1)',
        borderColor: hoverLink && !label
          ? 'rgba(34,211,238,0.8)'
          : 'rgba(244,241,236,0)',
      }}
      transition={{
        type: 'spring',
        stiffness: 420,
        damping: 30,
      }}
    >
      <span
        className="absolute inset-0 rounded-full border"
        style={{ borderColor: 'inherit' }}
      />

      <AnimatePresence>
        {label && (
          <motion.span
            key={label}
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="font-sans text-[11px] font-bold tracking-[0.18em] text-white"
          >
            {label}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
