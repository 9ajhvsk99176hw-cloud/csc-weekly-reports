'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface AnalyticsCardProps {
  icon: LucideIcon;
  value: number;
  label: string;
  color: string;
  iconColor: string;
  delay?: number;
}

export function AnalyticsCard({ icon: Icon, value, label, color, iconColor, delay = 0 }: AnalyticsCardProps) {
  const [displayValue, setDisplayValue] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    let current = 0;
    const increment = value / 60;
    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setDisplayValue(value);
        clearInterval(timer);
      } else {
        setDisplayValue(Math.floor(current));
      }
    }, 25);
    return () => clearInterval(timer);
  }, [isVisible, value]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.5, type: 'spring', stiffness: 100 }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`glass-card p-8 ${color} relative overflow-hidden group`}
    >
      {/* Glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-white/5 blur-3xl group-hover:bg-white/10 transition-all duration-500" />

      <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${iconColor} shadow-lg`}>
        <Icon className="w-8 h-8" />
      </div>
      <div className="text-4xl font-black text-white mb-2 counter-value">
        {displayValue.toLocaleString('ar-SA')}
      </div>
      <div className="text-base font-bold text-slate-400">{label}</div>

      {/* Progress bar decoration */}
      <div className="mt-4 h-1.5 bg-white/5 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isVisible ? { width: `${Math.min((value / 100) * 100, 100)}%` } : {}}
          transition={{ delay: delay + 0.3, duration: 1, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
        />
      </div>
    </motion.div>
  );
}
