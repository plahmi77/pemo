# PEMO redesign — Stage 1 (design system, panel shell, business dashboard)

Changed: globals.css (tokens, shadows, keyframes), ui/{button,surface,modal}.tsx,
new ui/{tabs,tooltip,confirm-dialog,line-chart}.tsx, dashboard/{shell,icons}.tsx,
tenant-admin/[slug]/{layout,page}.tsx.
Not verified: npm/tsc/tests could not run (no network). Run `npm run check` first.
Framer Motion is not installed; Stage 1 uses CSS animations only.
No Order model exists in the schema, so the dashboard shows real visit/menu data only.

## Stage 2 — product management
menu/products.tsx (new): search, category chips, availability filter, responsive list (table on desktop, cards on mobile),
inline availability toggle, row edit/create in modal reusing the existing forms and actions, bulk actions with confirm.
menu/actions.ts: new `bulk()` server action (requires menu.manage). menu/page.tsx: tabs "محصولات" and "دسته‌ها و ترتیب" (old UI kept for categories and drag ordering).
Still unverified: no npm/tsc here. Product images: schema has imageKey but no upload flow exists, so emoji is used as thumbnail.

## Stage 3 — theme gallery & customizer
themes.ts: 14 themes (10 requested + the 4 original keys kept for stored data), per-theme decor + ornament, new tokens `layout` (override) and `buttonStyle`.
globals.css: CSS-only header patterns (.m-deco-*), .m-btn styles. menu-view.tsx: same single MenuView, now reads decor/layout/buttonStyle.
appearance/editor.tsx: gallery of live-styled tiles, tabbed customizer (colors, shape/typography, display), live phone-frame preview, AA check blocks saving.
tests/themes.test.ts: extra checks. Not run (no npm here).
Not done: logo/cover upload (no upload infra), extra fonts (@fontsource packages can't be installed offline), plan `themeKeys` limits are not enforced by the existing code.

## Stage 4 — public menu
menu-view.tsx: active-category highlight while scrolling (IntersectionObserver), staggered-free CSS entrance, product sheet with real item options (ItemOption) and live total,
Escape to close, contact footer (call + Instagram from Business.socials, https only). menu/[slug]/page.tsx loads options and instagram.
Not built: shopping cart/ordering (no Order model), cover/logo images (no upload), editing item options in admin (no UI yet).

## Stage 5 — business settings & item options
settings/{page,form,actions}.tsx (new, OWNER only via business.manage): business info + instagram/telegram/whatsapp, menu link/QR shortcuts, audit log entry.
Public footer now renders any https social links. Item options (ItemOption) editable inside the product editor modal (menu.manage), up to 20 per item.
Not built: operating hours and ordering preferences (no schema fields; needs a migration), slug change, logo upload.

## Stage 6 — super admin panel (/super-admin on the root host)
Access: platform staff = users with a platform Role (existing schema). The first super admin is created by the existing seed from ADMIN_MOBILE (09xxxxxxxxx), then `npm run db:seed`.
Guard: modules/platform/{guard,policy}.ts — non-staff get 404. Permissions: seeded roles (super-admin "*", finance, support, content).
Pages: overview (platform stats, visit and signup charts), businesses (search, filter, suspend/unsuspend), users (search, block/unblock, sessions revoked),
subscriptions & plans (edit price/limits/themes/publish; recent subscriptions), themes (usage per theme), system settings (trial; "*" only). All writes audit-logged.
Seed now registers all 14 theme keys. Not built: manual subscription grants, payment gateway/SMS/storage provider settings UI, CMS pages.

## Stage 7 — visual redesign (peach / glass / charcoal style)
globals.css: brighter orange gradient, peach background glow, `.glass` cards, orbs, ring animation, Vazirmatn 500/800 weights.
New: ui/logo.tsx (P mark + "pemo"), `CardHead`, `IconBubble`, `Ring`; more icons. Shell: floating charcoal sidebar + glass top bar + promo card.
Restyled: landing page (hero card, theme gallery, QR card, panel preview), tenant dashboard, product table (category sidebar, icon actions),
QR page, login, super-admin overview, tabs, buttons, fields, dialogs. Checked: tsc + tests pass; landing/login/panel shell viewed in the browser
with sample data (no database here, so the real admin pages were not loaded).
