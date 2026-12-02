# سماء واحدة | One Sky — LUMERA

موقع تفاعلي (Next.js 14 + TypeScript، بدون مكتبات واجهة إضافية) فيه لعبة اكتشاف ١٢ جرمًا سماويًا وقسم «سماء الليلة».

## التشغيل محليًا
```powershell
npm install
npm run images     # ينزّل الصور الحقيقية إلى public/images
npm run dev        # http://localhost:3000
```

## النشر على Vercel
ارفع المجلد إلى GitHub ثم Import في Vercel. الإعدادات تُكتشف تلقائيًا (Framework: Next.js)، ولا تحتاج ملف إعداد.
> تأكد أن مجلد `public/images` فيه الصور قبل الرفع (نفّذ `npm run images` وأضفها للـ commit).

## التعديل
| ماذا | أين |
|---|---|
| الأجرام ونصوصها وأسماء صورها | `src/data/objects.ts` |
| نص «عن لوميرا» والرابط | `src/data/site.ts` |
| الألوان (داكن/فاتح) | أول `src/app/globals.css` |
| حساب القمر والاقتراح الموسمي | `src/lib/sky.ts` |

## هيكل المشروع
```
src/app          layout.tsx, page.tsx, globals.css, icon.svg
src/components   Header, Hero, Game, Tonight, About, Footer, Starfield, Logo, ObjectIcon, ObjectImage, MoonSvg
src/data         objects.ts, site.ts
src/lib          sky.ts
scripts          download-images.mjs
public           lumera-logo.png, images/
```

## قائمة فحص الجودة (تحتاج مراجعتك على جهازك)
- [ ] RTL والواجهة على عرض ٣٢٠px
- [ ] التنقل بلوحة المفاتيح
- [ ] الثيمان (داكن وفاتح) وتقليل الحركة
- [ ] تعطيل localStorage: اللعبة تعمل بدون حفظ
- [ ] تشغيل Lighthouse على الموبايل

## افتراضات
- لم أضف اختبار الأسئلة الاختياري ولا زر EN/AR، حفاظًا على جودة العربية.
- النص في «عن لوميرا» مؤقت وبلا ادعاءات عن الأعضاء.

