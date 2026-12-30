# تطبيق طلب أوردر - شركة الاصيل والفرج ستيل

## محتويات المشروع
- `www/index.html` : ضع هنا نسخة ملف `index (1).html` بعد إعادة تسميتها إلى `index.html` (مجهز بملفات PWA).
- `www/manifest.json` : إعدادات التطبيق للعمل كتطبيق موبايل (PWA).
- `www/sw.js` : Service Worker للتخزين المؤقت والعمل السريع.
- `vercel.json` : إعدادات الرفع المباشر على **Vercel**.
- `capacitor.config.json` و `package.json` : إعدادات تحويل الموقع إلى تطبيق أندرويد APK عبر Capacitor.
- `.github/workflows/build-apk.yml` : بناء تلقائي لملف `app-debug.apk` على GitHub Actions.
- `test.html` : صفحة اختبار ومعاينة التطبيق على مقاسات الموبايل المختلفة قبل الرفع.

## خطوات الرفع على Vercel
1. ارفع هذا المجلد على مستودع في **GitHub** (مع وضع ملف `index (1).html` داخل مجلد `www/` باسم `index.html`).
2. ادخل على **Vercel** واختر `Add New Project` ثم اختر المستودع.
3. في خانة `Output Directory` اكتب `www` ثم اضغط **Deploy**.

## خطوات استخراج ملف APK تلقائيًا
1. بعد رفع المجلد على GitHub، افتح تبويب **Actions**.
2. ستجد مهمة باسم **Build Android APK** تعمل تلقائيًا.
3. عند الانتهاء، اضغط على المهمة وحمّل الملف المضغوط `AlAsil-Steel-Order-APK` وستجد بداخله ملف `app-debug.apk` جاهز للتثبيت على أي موبايل أندرويد.
