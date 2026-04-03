# transportation-trencin — CLAUDE.md

## Проект
Лендинг для транспортной компании **TransConnect** — регулярные рейсы мини-буса между Словакией и Украиной.

## Технологии
- **Next.js 16** (App Router, TypeScript strict)
- **Tailwind CSS v4** (никаких CSS Modules, inline styles запрещены)
- **next-intl 4** — i18n (локали: `sk`, `en`, `uk`)
- Иконки — только inline SVG (никаких icon библиотек)
- Анимации — только CSS `@keyframes` (Framer Motion запрещён)

## Структура
```
src/
├── app/
│   ├── [locale]/layout.tsx   # NextIntlClientProvider
│   ├── [locale]/page.tsx     # Главная страница — собирает секции
│   ├── globals.css           # Tailwind + @theme inline токены
│   └── layout.tsx            # root layout (без lang — только в [locale])
├── components/
│   ├── sections/             # HeroSection, StatsBar, RoutesSection, ...
│   ├── layout/               # Header, Footer
│   └── ui/                   # Button
├── i18n/
│   ├── routing.ts            # defineRouting — locales: ['sk','en','uk']
│   └── request.ts            # getRequestConfig
├── lib/
│   ├── constants.ts          # ВСЕ данные (ROUTES, ADVANTAGES, REVIEWS, ...)
│   └── types.ts              # ВСЕ типы
├── middleware.ts             # next-intl middleware
├── styles/
│   └── design-tokens.ts     # референс токенов (документация)
messages/
├── sk.json                   # Словацкий (основной язык)
├── en.json
└── uk.json
```

## Дизайн-токены (Tailwind @theme)
Определены в `globals.css` через `@theme inline`:
- `--color-primary: #1e40af` → `bg-primary`, `text-primary`
- `--color-primary-dark: #1e3a5f` → `bg-primary-dark`
- `--color-primary-light: #3b82f6` → `bg-primary-light`
- `--color-accent: #f59e0b` → `bg-accent`, `text-accent`
- `--color-accent-dark: #d97706`
- `--color-dark: #1e3a5f`
- `--color-bg: #f8fafc` → `bg-bg`
- `--color-green: #10b981` → `text-green`
- `--color-text: #1e293b` → `text-text`
- `--color-text-muted: #64748b` → `text-text-muted`
- `--color-border: #e2e8f0` → `border-border`

**ЗАПРЕЩЕНО**: хардкодить цвета (`#1e40af`, `rgba(...)`, `blue`) — только через Tailwind классы.

## Данные
Все бизнес-данные в `src/lib/constants.ts`:
- `COMPANY` — название, телефоны SK/UA, WhatsApp, Viber
- `ROUTES` — маршруты Bratislava→Užhorod, Košice→Užhorod, Bratislava→Ľviv
- `ADVANTAGES` — 6 преимуществ
- `REVIEWS` — отзывы пассажиров
- `FAQ_ITEMS` — вопросы FAQ
- `BUS_FEATURES` — возможности автобуса
- `UPCOMING_DEPARTURES` — ближайшие отправления
- `STATS` — статистика (5+ лет, 1000+ пассажиров, ...)

## i18n правило
При создании нового компонента с текстом:
1. Добавить ключи в `messages/sk.json` (основной)
2. Добавить переводы в `messages/en.json`
3. Добавить переводы в `messages/uk.json`
4. В компоненте: `const t = useTranslations()` + `t('section.key')`
5. Никогда не оставлять хардкод текст в JSX

## Важные команды
```bash
pnpm dev          # запуск dev сервера
pnpm build        # production build (проверка перед коммитом)
npx tsc --noEmit  # проверка типов
```

## 'use client' — только где нужен state/effects
- Header (мобильное меню, pathname)
- FaqSection (accordion открытие/закрытие)
- Все остальные компоненты — server components

## После изменений
1. `npx tsc --noEmit` — нет ошибок TypeScript
2. `pnpm build` — успешная сборка
3. `git add <файлы> && git commit -m "..."`
