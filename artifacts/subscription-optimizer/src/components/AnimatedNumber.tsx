import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export function AnimatedNumber({ value, prefix = "$", suffix = "" }: { value: number, prefix?: string, suffix?: string }) {
  const spring = useSpring(value, { bounce: 0, duration: 800 });
  
  useEffect(() => {
    spring.set(value);
  }, [value, spring]);

  const display = useTransform(spring, (current) => `${prefix}${current.toFixed(2)}${suffix}`);

  return <motion.span>{display}</motion.span>;
}
