'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Background } from '@/components/background';
import { showToast } from '@/components/toast';
import { COLLEGES, LEVELS } from '@/lib/utils';
import {
  BookOpen, Users, Video, FileText, Calendar, Bus, Microphone,
  CheckSquare, Send, Loader2, User, Phone, Building2, GraduationCap,
  Lightbulb, MessageSquare, CheckCircle2
} from 'lucide-react';

export default function SubmitPage() {
  const [loading, setLoading] = useState(false);
  const [showOther, setShowOther] = useState(false);
  const [step, setStep] = useState(1);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const activities: string[] = [];
    if (formData.get('workshop')) activities.push('ورشة علمية');
    if (formData.get('curriculum')) activities.push('حل مشاكل المناهج');
    if (formData.get('booklets')) activities.push('بوكلتات دراسية');
    if (formData.get('other')) {
      const otherDetails = formData.get('otherDetails') as string;
      if (otherDetails) activities.push(`أخرى: ${otherDetails}`);
    }

    const data = {
      fullName: formData.get('fullName'),
      phone: formData.get('phone'),
      college: formData.get('college'),
      level: formData.get('level'),
      summaries: parseInt(formData.get('summaries') as string) || 0,
      registrations: parseInt(formData.get('registrations') as string) || 0,
      lectures: parseInt(formData.get('lectures') as string) || 0,
      beneficiaries: parseInt(formData.get('beneficiaries') as string) || 0,
      forms: parseInt(formData.get('forms') as string) || 0,
      solvedForms: parseInt(formData.get('solvedForms') as string) || 0,
      videos: parseInt(formData.get('videos') as string) || 0,
      meetings: parseInt(formData.get('meetings') as string) || 0,
      visits: parseInt(formData.get('visits') as string) || 0,
      seminars: parseInt(formData.get('seminars') as string) || 0,
      trips: parseInt(formData.get('trips') as string) || 0,
      activities,
      notes: formData.get('notes') || '',
    };

    try {
      const res = await fetch('/api/reports', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        showToast('تم إرسال التقرير بنجاح! 🎉', 'success');
        form.reset();
        setShowOther(false);
        setStep(1);
      } else {
        const err = await res.json();
        showToast(err.error || 'حدث خطأ', 'error');
      }
    } catch {
      showToast('فشل الاتصال بالخادم', 'error');
    } finally {
      setLoading(false);
    }
  }

  const sections = [
    { id: 1, title: 'بيانات الممثل', icon: User },
    { id: 2, title: 'الإحصائيات', icon: BookOpen },
    { id: 3, title: 'الأنشطة', icon: Lightbulb },
    { id: 4, title: 'الملاحظات', icon: MessageSquare },
  ];

  return (
    <main className="min-h-screen pb-20">
      <Background />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full glass border border-emerald-500/30 text-emerald-400 font-bold text-lg mb-6">
            <Send className="w-5 h-5" />
            تقرير الأنشطة الأسبوعية
          </div>
          <h1 className="text-4xl md:text-5xl font-black gradient-text mb-4">تقديم تقرير جديد</h1>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">قم بتعبئة البيانات التالية بعناية - جميع الحقول المطلوبة مmarked بـ <span className="text-red-400">*</span></p>
        </motion.div>

        {/* Stepper */}
        <div className="flex items-center justify-center gap-2 mb-10 overflow-x-auto pb-4">
          {sections.map((s, i) => (
            <div key={s.id} className="flex items-center gap-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setStep(s.id)}
                className={`flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                  step === s.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-lg shadow-blue-500/30'
                    : step > s.id
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                    : 'glass text-slate-400'
                }`}
              >
                {step > s.id ? <CheckCircle2 className="w-4 h-4" /> : <s.icon className="w-4 h-4" />}
                {s.title}
              </motion.button>
              {i < sections.length - 1 && (
                <div className={`w-8 h-0.5 rounded-full ${step > s.id ? 'bg-emerald-500/50' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          {/* Step 1: Representative Info */}
          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg">
                  <User className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">بيانات الممثل</h2>
                  <p className="text-slate-400">المعلومات الأساسية للممثل العلمي</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-base font-bold text-slate-300 mb-3">
                    <User className="w-4 h-4 inline ml-2" />
                    الاسم الكامل <span className="text-red-400">*</span>
                  </label>
                  <input name="fullName" required className="form-input text-lg" placeholder="أدخل الاسم الرباعي" />
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-300 mb-3">
                    <Phone className="w-4 h-4 inline ml-2" />
                    رقم الهاتف <span className="text-red-400">*</span>
                  </label>
                  <input name="phone" required type="tel" className="form-input text-lg" placeholder="777123456" />
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-300 mb-3">
                    <Building2 className="w-4 h-4 inline ml-2" />
                    الكلية <span className="text-red-400">*</span>
                  </label>
                  <select name="college" required className="form-select text-lg">
                    <option value="">اختر الكلية</option>
                    {Object.entries(COLLEGES).map(([key, name]) => (
                      <option key={key} value={key}>{name}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-base font-bold text-slate-300 mb-3">
                    <GraduationCap className="w-4 h-4 inline ml-2" />
                    المستوى الدراسي <span className="text-red-400">*</span>
                  </label>
                  <select name="level" required className="form-select text-lg">
                    <option value="">اختر المستوى</option>
                    {Object.entries(LEVELS).map(([key, name]) => (
                      <option key={key} value={key}>{name}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="mt-10 flex justify-start">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(2)}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black text-lg shadow-lg"
                >
                  التالي <ArrowLeft className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 2: Statistics */}
          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">الإحصائيات الأسبوعية</h2>
                  <p className="text-slate-400">أدخل الأرقام لكل نشاط</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { name: 'summaries', label: 'عدد الملخصات العلمية', icon: FileText, color: 'text-blue-400' },
                  { name: 'registrations', label: 'عدد تسجيلات الطلاب', icon: Users, color: 'text-emerald-400' },
                  { name: 'lectures', label: 'عدد المحاضرات الداعمة', icon: BookOpen, color: 'text-purple-400' },
                  { name: 'beneficiaries', label: 'عدد المستفيدين', icon: Users, color: 'text-orange-400' },
                  { name: 'forms', label: 'عدد الاستمارات', icon: FileText, color: 'text-pink-400' },
                  { name: 'solvedForms', label: 'عدد الاستمارات المحلولة', icon: CheckSquare, color: 'text-cyan-400' },
                  { name: 'videos', label: 'عدد الفيديوهات التعليمية', icon: Video, color: 'text-blue-400' },
                  { name: 'meetings', label: 'عدد الاجتماعات', icon: Calendar, color: 'text-emerald-400' },
                  { name: 'visits', label: 'عدد الزيارات العلمية', icon: Bus, color: 'text-purple-400' },
                  { name: 'seminars', label: 'عدد الندوات العلمية', icon: Microphone, color: 'text-orange-400' },
                  { name: 'trips', label: 'عدد الرحلات العلمية', icon: Bus, color: 'text-pink-400' },
                ].map((field) => (
                  <motion.div
                    key={field.name}
                    whileHover={{ scale: 1.02 }}
                    className="glass p-5 rounded-2xl border border-white/5"
                  >
                    <label className="flex items-center gap-2 text-sm font-bold text-slate-300 mb-3">
                      <field.icon className={`w-4 h-4 ${field.color}`} />
                      {field.label}
                    </label>
                    <input
                      name={field.name}
                      type="number"
                      min="0"
                      defaultValue="0"
                      className="form-input text-center text-2xl font-black"
                    />
                  </motion.div>
                ))}
              </div>

              <div className="mt-10 flex justify-between">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(1)}
                  className="px-8 py-4 rounded-2xl glass text-white font-bold text-lg"
                >
                  السابق
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(3)}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black text-lg shadow-lg"
                >
                  التالي <ArrowLeft className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Activities */}
          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-400 flex items-center justify-center shadow-lg">
                  <Lightbulb className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">الأنشطة الميدانية المنفذة</h2>
                  <p className="text-slate-400">حدد الأنشطة التي تم تنفيذها هذا الأسبوع</p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                {[
                  { name: 'workshop', label: 'إقامة ورشة علمية', desc: 'ورش عمل تدريبية للطلاب' },
                  { name: 'curriculum', label: 'حل مشاكل المناهج', desc: 'التنسيق مع أعضاء هيئة التدريس' },
                  { name: 'booklets', label: 'طباعة وتوزيع بوكلتات', desc: 'مواد دراسية مطبوعة' },
                ].map((item) => (
                  <motion.label
                    key={item.name}
                    whileHover={{ scale: 1.02 }}
                    className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-slate-950/40 cursor-pointer hover:bg-blue-500/10 hover:border-blue-500/30 transition-all group"
                  >
                    <input type="checkbox" name={item.name} className="w-6 h-6 accent-blue-500 rounded-lg mt-1" />
                    <div>
                      <div className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">{item.label}</div>
                      <div className="text-sm text-slate-500 mt-1">{item.desc}</div>
                    </div>
                  </motion.label>
                ))}
                <motion.label
                  whileHover={{ scale: 1.02 }}
                  className="flex items-start gap-4 p-6 rounded-2xl border border-white/10 bg-slate-950/40 cursor-pointer hover:bg-blue-500/10 hover:border-blue-500/30 transition-all"
                >
                  <input
                    type="checkbox"
                    name="other"
                    className="w-6 h-6 accent-blue-500 rounded-lg mt-1"
                    onChange={(e) => setShowOther(e.target.checked)}
                  />
                  <div>
                    <div className="text-lg font-bold text-white">أخرى</div>
                    <div className="text-sm text-slate-500 mt-1">نشاط غير مدرج في القائمة</div>
                  </div>
                </motion.label>
              </div>

              {showOther && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-6"
                >
                  <textarea name="otherDetails" className="form-input" rows={4} placeholder="اشرح النشاط الإضافي بالتفصيل..." />
                </motion.div>
              )}

              <div className="mt-10 flex justify-between">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(2)}
                  className="px-8 py-4 rounded-2xl glass text-white font-bold text-lg"
                >
                  السابق
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(4)}
                  className="flex items-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-black text-lg shadow-lg"
                >
                  التالي <ArrowLeft className="w-5 h-5" />
                </motion.button>
              </div>
            </motion.div>
          )}

          {/* Step 4: Notes & Submit */}
          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-card p-8 md:p-12"
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-orange-400 flex items-center justify-center shadow-lg">
                  <MessageSquare className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-white">الملاحظات والتحديات</h2>
                  <p className="text-slate-400">أي ملاحظات أو معوقات واجهتك (اختياري)</p>
                </div>
              </div>

              <textarea
                name="notes"
                className="form-input"
                rows={6}
                placeholder="اشرح أي مشاكل أو معوقات أو اقتراحات لتحسين العمل..."
              />

              <div className="mt-10 flex justify-between">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setStep(3)}
                  className="px-8 py-4 rounded-2xl glass text-white font-bold text-lg"
                >
                  السابق
                </motion.button>
                <motion.button
                  type="submit"
                  disabled={loading}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-3 px-12 py-5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 text-white font-black text-xl shadow-2xl shadow-emerald-500/30 hover:shadow-emerald-500/50 transition-shadow disabled:opacity-50 shimmer"
                >
                  {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <Send className="w-6 h-6" />}
                  {loading ? 'جاري الإرسال...' : 'إرسال التقرير'}
                </motion.button>
              </div>
            </motion.div>
          )}
        </form>
      </div>
    </main>
  );
}

// Fix missing import
function ArrowLeft(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
    </svg>
  );
}
