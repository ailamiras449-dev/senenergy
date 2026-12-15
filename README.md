# SENEnergy — ресми веб-сайт

Next.js 15 · TypeScript · Tailwind CSS · 3 тіл (KZ / RU / EN, әдепкі — қазақша)

## Іске қосу

```bash
npm install
npm run dev        # http://localhost:3000 → /kk
npm run build && npm start   # продакшн
```

Node.js 18.18+ (20 немесе 22 ұсынылады).

## Құрылым

```
src/
  app/
    [locale]/layout.tsx     # <html lang>, SEO метадеректері, hreflang
    [locale]/page.tsx       # Басты бет: барлық бөлімдер
    api/contact/route.ts    # Екі форманың да серверлік өңдеуі
    robots.ts, sitemap.ts
  components/
    Header.tsx              # Мәзір, белсенді бөлім, мобильді мәзір
    LanguageSwitcher.tsx    # KZ / RU / EN (cookie-де сақталады)
    Hero.tsx                # 1. Басты бет
    About.tsx               # 2. Компания туралы
    Team.tsx + ApplicationForm.tsx   # 3. Командаға қосылу
    Investors.tsx           # 4. Инвесторлар
    Contact.tsx + ContactForm.tsx    # 5. Байланыс
    Footer.tsx, Reveal.tsx (анимация), form-kit.tsx, icons.tsx
  i18n/
    config.ts               # Тілдер тізімі, әдепкі тіл
    dictionaries/kk.ts|ru.ts|en.ts   # БАРЛЫҚ мәтін осында
  config/site.ts            # Email, телефон, қала, әлеуметтік желілер
  lib/validation.ts         # Форма тексеру ережелері (клиент + сервер)
  middleware.ts             # "/" → "/kk" (немесе таңдалған тіл)
public/images/              # Логотип және концепт визуалдар
```

## Жиі өзгертілетін нәрселер

- **Мәтіндер** — `src/i18n/dictionaries/*.ts`. Үш файлдың құрылымы бірдей; TypeScript бір тілде кілт жетіспесе, қате көрсетеді.
- **Байланыс деректері мен әлеуметтік желілер** — `src/config/site.ts`. Бос жол сайтта «Жақында» болып көрінеді, толтырсаңыз, сілтеме автоматты түрде шығады.
- **Домен** — `src/config/site.ts` → `url`.
- **Суреттер** — `public/images/` ішіндегі файлды сол атаумен ауыстырыңыз.
- **Түстер** — `tailwind.config.ts` → `colors` (navy, brand, mist).

## Формалар

Екі форма да (командаға өтінім және байланыс) клиентте және серверде тексеріледі, спамнан жасырын өріс пен жылдамдық шектеуі арқылы қорғалған.

Әдепкіде хаттар сервер логына жазылады. Поштаға жіберу үшін [Resend](https://resend.com) тіркеліп, `.env.example` файлын `.env.local` деп көшіріп, толтырыңыз:

```
RESEND_API_KEY=re_...
CONTACT_TO_EMAIL=info@senenergy.kz
CONTACT_FROM_EMAIL=SENEnergy <noreply@senenergy.kz>
```

Басқа сервис қолданғыңыз келсе, тек `src/app/api/contact/route.ts` өзгереді.

## Орналастыру (deploy)

Ең оңай жол — [Vercel](https://vercel.com): репозиторийді қосып, env айнымалыларын енгізсеңіз жеткілікті. Node.js қолдайтын кез келген хостингте де `npm run build && npm start` арқылы жұмыс істейді.

## Мазмұн принциптері

Компания алғашқы даму кезеңінде, сондықтан сайтта жалған өнім сипаттамалары, қаржылық көрсеткіштер, табыс кепілдігі немесе жоқ нысандар көрсетілмейді. Барлық визуалдар «концепт визуализациясы» деп белгіленген.
