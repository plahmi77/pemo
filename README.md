# PEMOO — سامانه منوی دیجیتال چندکسب‌وکاره

## پیش‌نیازها
- Node.js نسخه 22 یا بالاتر و npm نسخه 10 یا بالاتر
- PostgreSQL سازگار با Prisma 6

## راه‌اندازی محلی

```bash
npm install
cp .env.example .env
# مقدار DATABASE_URL و کلیدهای امنیتی را در .env تنظیم کنید
npm run db:validate
npm run db:migrate -- --name init
npm run db:seed
npm run check
npm run build
```

پس از نصب موفق، فایل `package-lock.json` را به مخزن اضافه کنید. از آن پس در CI و استقرارهای تکراری از `npm ci` استفاده کنید تا نسخه وابستگی‌ها ثابت بماند.

## توسعه زیردامنه
برای تست چندمستاجری روی سیستم محلی، مقدار `ROOT_DOMAIN=localhost` را تنظیم کنید و کسب‌وکار را از مسیر `<slug>.localhost:3000` باز کنید.

## استقرار
راهنمای استقرار در `docs/deploy.md` قرار دارد. در محیط Production، مقدارهای واقعی و امن متغیرهای محیطی را از پنل میزبان تنظیم کنید؛ فایل `.env` را در مخزن قرار ندهید.

## وضعیت فعلی زیرساخت
- Next.js در حالت standalone ساخته می‌شود؛ پس از Build، فایل‌های static و public به خروجی مستقل کپی می‌شوند و دستور start مستقیماً سرور standalone را اجرا می‌کند. فایل تنظیمات Next.js عمداً CommonJS است تا با مرحله‌ای از Build لیارا که ممکن است `require()` تزریق کند سازگار بماند.
- Prisma Client هنگام Build تولید می‌شود.
- Migration اولیه هنوز باید با Prisma CLI و بر اساس همین schema تولید و بازبینی شود؛ migration دست‌نویس یا حدسی وارد پروژه نشده است.
- تا زمانی که `package-lock.json` ساخته و commit نشده، نصب وابستگی‌ها کاملاً reproducible نیست.
