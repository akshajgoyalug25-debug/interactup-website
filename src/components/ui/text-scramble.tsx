'use client';
import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, type MotionProps } from 'motion/react';

export type TextScrambleProps = {
  children: string;
  duration?: number;
  speed?: number;
  characterSet?: string;
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3' | 'div';
  className?: string;
  trigger?: boolean;
  onScrambleComplete?: () => void;
} & MotionProps;

const defaultChars =
  'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

const MOTION_ELEMENTS = {
  p: motion.p,
  span: motion.span,
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
  div: motion.div,
} as const;

export function TextScramble({
  children,
  duration = 0.8,
  speed = 0.04,
  characterSet = defaultChars,
  className,
  as = 'p',
  trigger = true,
  onScrambleComplete,
  ...props
}: TextScrambleProps) {
  const MotionComponent = MOTION_ELEMENTS[as];
  const shouldReduceMotion = useReducedMotion();
  const [scrambledText, setScrambledText] = useState<string | null>(null);
  const isAnimatingRef = useRef(false);
  const text = children;
  const displayText = scrambledText ?? children;

  useEffect(() => {
    if (!trigger || shouldReduceMotion || isAnimatingRef.current) return;
    isAnimatingRef.current = true;

    const steps = Math.max(1, duration / speed);
    let step = 0;

    const interval = setInterval(() => {
      let scrambled = '';
      const progress = step / steps;

      for (let i = 0; i < text.length; i++) {
        if (text[i] === ' ') {
          scrambled += ' ';
          continue;
        }
        if (progress * text.length > i) {
          scrambled += text[i];
        } else {
          scrambled +=
            characterSet[Math.floor(Math.random() * characterSet.length)];
        }
      }

      setScrambledText(scrambled);
      step++;

      if (step > steps) {
        clearInterval(interval);
        setScrambledText(null);
        isAnimatingRef.current = false;
        onScrambleComplete?.();
      }
    }, speed * 1000);

    return () => {
      clearInterval(interval);
      isAnimatingRef.current = false;
    };
  }, [trigger, duration, speed, characterSet, text, shouldReduceMotion, onScrambleComplete]);

  return (
    <MotionComponent className={className} {...props}>
      {displayText}
    </MotionComponent>
  );
}
