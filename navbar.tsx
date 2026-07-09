'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession, signOut } from 'next-auth/react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap, LayoutDashboard, FileText, LogOut, Menu, X, ChevronLeft,
  Bell, User
} from 'lucide-react';

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (path: string) => pathname === path;

  const navItems = [
    { href: '/', label: 'الرئيسية', icon: GraduationCap },
    { href: '/submit', label: 'تقديم التقرير', icon: FileText },
  ];

  const adminItems = session?.user?.role === 'admin' ? [
    { href: '/dashboard', label: 'لوحة التحكم', icon: LayoutDashboard },
  ] : [];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: 'spring', stiffness: 100, damping: 20 }}
      className="sticky top-0 z-50 glass border-b border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-24">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-4 group">
            <motion.div
              whileHover={{ rotate: 10, scale: 1.1 }}
              className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 via-cyan-400 to-purple-500 flex items-center justify-center shadow-xl shadow-blue-500/30 group-hover:shadow-blue-500/50 transition-shadow"
            >
              <GraduationCap className="w-7 h-7 text-white" />
            </motion.div>
            <div className="hidden md:block">
              <h1 className="text-xl font-black gradient-text leading-tight">اللجنة العلمية المركزية</h1>
              <p className="text-sm text-slate-500 font-bold">جامعة 21 سبتمبر للعلوم الطبية</p>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-2">
            {[...navItems, ...adminItems].map((item) => (
              <Link key={item.href} href={item.href}>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-all ${
                    isActive(item.href)
                      ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </motion.div>
              </Link>
            ))}

            {session?.user?.role === 'admin' ? (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => signOut({ callbackUrl: '/' })}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm text-red-400 hover:bg-red-500/10 transition-all border border-red-500/20"
              >
                <LogOut className="w-4 h-4" />
                خروج
              </motion.button>
            ) : (
              <Link href="/login">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm bg-gradient-to-r from-purple-600 to-pink-500 text-white shadow-lg shadow-purple-500/30"
                >
                  <User className="w-4 h-4" />
                  دخول المشرف
                </motion.div>
              </Link>
            )}
          </div>

          {/* Mobile menu button */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-3 rounded-xl text-slate-300 hover:bg-white/5"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-3">
              {[...navItems, ...adminItems].map((item) => (
                <Link key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
                  <div className={`flex items-center gap-3 px-4 py-4 rounded-xl font-bold ${
                    isActive(item.href) ? 'bg-blue-600 text-white' : 'text-slate-300'
                  }`}>
                    <item.icon className="w-5 h-5" />
                    {item.label}
                    <ChevronLeft className="w-4 h-4 mr-auto" />
                  </div>
                </Link>
              ))}
              {session?.user?.role === 'admin' ? (
                <button
                  onClick={() => { signOut(); setMobileOpen(false); }}
                  className="w-full flex items-center gap-3 px-4 py-4 rounded-xl font-bold text-red-400"
                >
                  <LogOut className="w-5 h-5" />
                  خروج
                </button>
              ) : (
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <div className="flex items-center gap-3 px-4 py-4 rounded-xl font-bold text-purple-400">
                    <User className="w-5 h-5" />
                    دخول المشرف
                  </div>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
