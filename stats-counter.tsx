'use client';

import { motion } from 'framer-motion';
import { BookOpen, Users, Calendar, Award } from 'lucide-react';

interface StatsCounterProps {
  totalReports: number;
  currentWeekReports: number;
}

export function StatsCounter({ totalReports, currentWeekReports }: StatsCounterProps) {
  const stats = [
    { icon: BookOpen, value: totalReports, label: 'إجمالي التقارير', color: 'from-blue-500 to-cyan-400' },
    { icon: Calendar, value: currentWeekReports, label: 'تقارير هذا الأسبوع', color: 'from-purple-500 to-pink-400' },
    { icon: Users, value: 9, label: 'كلية مشاركة', color: 'from-emerald-500 to-teal-400' },
    { icon: Award, value: 54, label: 'مستوى دراسي', color: 'from-amber-500 to-orange-400' },
  ];

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.1 }}
          className="glass-card p-6 text-center group"
        >
          <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center mx-auto mb-3 shadow-lg group-hover:scale-110 transition-transform`}>
            <stat.icon className="w-6 h-6 text-white" />
          </div>
          <div className="text-3xl font-black gradient-text mb-1">{stat.value}</div>
          <div className="text-sm font-bold text-slate-500">{stat.label}</div>
        </motion.div>
      ))}
    </div>
  );
}
