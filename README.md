# نظام التقارير الأسبوعية - اللجنة العلمية المركزية

## جامعة 21 سبتمبر للعلوم الطبية والتطبيقية

---

## 🚀 التشغيل السريع

```bash
# 1. تثبيت التبعيات
npm install

# 2. تثبيت tailwindcss-animate
npm install tailwindcss-animate

# 3. إعداد قاعدة البيانات
npx prisma db push
npx prisma db seed
npx prisma generate

# 4. تشغيل التطبيق
npm run dev
```

افتح: http://localhost:3000

---

## 🔐 بيانات الدخول

| | |
|:---|:---|
| **اسم المستخدم** | `admin` |
| **كلمة المرور** | `CSC@2024#21Sep` |
| **الاسم** | محمد الحسني |

---

## 📁 هيكل المشروع

```
csc-premium-app/
├── prisma/
│   ├── schema.prisma      # نموذج قاعدة البيانات
│   └── seed.ts            # بيانات أولية
├── src/
│   ├── app/
│   │   ├── api/           # API Routes
│   │   ├── dashboard/     # لوحة التحكم
│   │   ├── submit/        # صفحة التقرير
│   │   ├── login/         # صفحة الدخول
│   │   ├── page.tsx       # الصفحة الرئيسية
│   │   ├── layout.tsx     # التخطيط
│   │   └── globals.css    # التنسيقات
│   ├── components/
│   │   ├── navbar.tsx
│   │   ├── background.tsx
│   │   ├── toast.tsx
│   │   ├── analytics-card.tsx
│   │   ├── banner-slider.tsx
│   │   ├── stats-counter.tsx
│   │   └── providers.tsx
│   ├── lib/
│   │   ├── prisma.ts
│   │   ├── utils.ts
│   │   └── auth.ts
│   └── hooks/
├── public/                # الملفات العامة
├── package.json
├── tsconfig.json
├── next.config.mjs
├── tailwind.config.ts
└── .env
```

---

## 🎯 المميزات

- ✅ تصميم ضخم وفاخر (Glassmorphism + Neon + Animations)
- ✅ نظام إعلانات متكامل مع سلايدر تفاعلي
- ✅ مصادقة آمنة (NextAuth.js + bcrypt)
- ✅ قاعدة بيانات حقيقية (SQLite + Prisma)
- ✅ رسوم بيانية تفاعلية (Chart.js)
- ✅ تصدير Excel/CSV
- ✅ نظام مواعيد نهائية تلقائي
- ✅ متابعة التقارير المتأخرة
- ✅ RTL كامل بالعربية
- ✅ تصميم متجاوب 100%

---

## 🌐 النشر على Vercel

```bash
# 1. رفع على GitHub
# 2. ربط بـ Vercel
# 3. إضافة Environment Variables
# 4. Deploy!
```

---

## 📞 الدعم

لأي استفسار أو مشكلة، الرجاء التواصل مع فريق التطوير.

**© 2024 - اللجنة العلمية المركزية - جامعة 21 سبتمبر**
