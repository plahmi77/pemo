# گزارش مرحله صفر — PEMOO

## تغییرات اعمال‌شده

1. **رفع ناسازگاری CommonJS/ESM در تنظیمات Next.js**
   - فیلد `type` از `package.json` حذف شد تا Next.js/Turbopack فایل‌های TypeScript/TSX را به‌اشتباه CommonJS تشخیص ندهد.
   - `next.config.js` با `module.exports` باقی مانده است؛ در حالت پیش‌فرض Node.js فایل `.js` بدون فیلد `type` همچنان CommonJS است و برای Build hook لیارا قابل استفاده می‌ماند.

2. **اصلاح اجرای خروجی standalone**
   - دستور `start` اکنون `node .next/standalone/server.js` را اجرا می‌کند.
   - اسکریپت `scripts/prepare-standalone.mjs` فایل‌های `.next/static` و در صورت وجود `public` را به خروجی standalone کپی می‌کند.

3. **قابل‌اتکاتر کردن Seed**
   - منطق Seed در تابع `main` قرار گرفت.
   - قطع اتصال Prisma در `finally` انجام می‌شود و خطاها exit code ناموفق ثبت می‌کنند.

4. **بهبود مستندات و فرمان‌های نگهداری**
   - فرمان‌های `db:validate`، `db:generate` و `check` اضافه شدند.
   - راهنمای استقرار Liara و اجرای standalone به‌روز شد.
   - نسخه حداقل Node.js در `package.json` مشخص شد.

## بررسی‌های انجام‌شده

- `node --check next.config.js`: موفق
- بارگذاری `package.json` با Node.js: موفق
- بارگذاری `next.config.js` با `require()`: موفق؛ `output` برابر `standalone` است.
- `node --check scripts/prepare-standalone.mjs`: موفق
- اجرای کامل نصب، Prisma، TypeScript، تست‌ها و Next.js Build انجام نشد؛ دسترسی npm registry در محیط بررسی timeout شد و وابستگی‌ها نصب نشدند.

## موارد باز و مانع تکمیل کامل مرحله صفر

1. **Migration اولیه تولید نشده است.** برای تولید و اعتبارسنجی مطمئن آن، Prisma CLI باید نصب باشد. این ZIP عمداً شامل SQL حدسی یا دست‌نویس نشده است.
2. **`package-lock.json` هنوز تولید نشده است.** باید در محیطی با دسترسی به npm registry دستور `npm install` اجرا و فایل lock commit شود. پس از آن نصب‌های CI/Production با `npm ci` انجام شوند.
3. **Build نهایی و تست‌های TypeScript/Prisma هنوز تأیید نشده‌اند.** اجرای `tsc` بدون نصب وابستگی‌ها خطاهای نبودن ماژول‌ها و تایپ‌های Next/React/Prisma را نشان داد؛ این خروجی را نباید به‌عنوان شکست قطعی کد یا تست موفق تفسیر کرد.
4. **خطای Liara باید با Build واقعی بعد از Deploy مجدد تأیید شود.** تغییر CommonJS مستقیماً علت `require is not defined` را هدف می‌گیرد، اما اجرای Build در خود Liara در این محیط ممکن نبود.

## فرمان‌های لازم پس از دریافت فایل

```bash
npm install
cp .env.example .env
# مقادیر DATABASE_URL و OTP_HMAC_SECRET را در .env تنظیم کنید
npm run db:validate
npm run db:migrate -- --name init
npm run db:seed
npm run check
npm run build
```

پس از تولید migration، پوشه `prisma/migrations` و فایل `package-lock.json` را به مخزن اضافه کنید.


## اصلاح پس از خطای استقرار Liara

لاگ استقرار نسخه قبلی نشان داد که مقدار `"type": "commonjs"` در `package.json` باعث می‌شود Turbopack فایل‌های `.ts` و `.tsx` دارای `import/export` را CommonJS فرض کند. در این بسته، فیلد `type` حذف شده است. `next.config.js` همچنان CommonJS باقی مانده و باید با Node.js در حالت پیش‌فرض اجرا شود.

Build واقعی روی زیرساخت Liara در این محیط اجرا نشده است؛ بنابراین موفقیت Deploy هنوز نیازمند آزمون در Liara است.


## Liara build follow-up (2026-12-01)

The next Liara build compiled successfully and reached TypeScript checking, then failed because `FormData` was not recognized as iterable in two server actions. The `tsconfig.json` `lib` list now includes `dom.iterable` alongside `dom` and `esnext`, which supplies the iterable DOM typings needed by `FormData`, `[...form]`, and `Object.fromEntries(form)`. This is a targeted type-definition fix; it has not been independently validated by a successful Liara deployment.
