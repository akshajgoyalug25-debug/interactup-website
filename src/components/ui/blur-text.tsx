'use client';

import { motion, useReducedMotion } from 'motion/react';

type BlurTextProps = {
  text: string;
  delay?: number;
  className?: string;
  direction?: 'top' | 'bottom';
};

export function BlurText({
  text,
  delay = 60,
  className = '',
  direction = 'bottom',
}: BlurTextProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(' ');
  const yOffset = direction === 'top' ? -18 : 18;

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ filter: 'blur(8px)', opacity: 0, y: yOffset }}
          whileInView={{ filter: 'blur(0px)', opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{
            duration: 0.45,
            delay: (index * delay) / 1000,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
