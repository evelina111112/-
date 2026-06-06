# ПрофКВЕСТ

Мобильное приложение для профориентации подростков 11–18 лет. Помогает выбрать профессию через тесты личности, интерактивные квесты и карту из 50 профессий.

## Run & Operate

- `pnpm --filter @workspace/mobile run dev` — запустить Expo dev server
- `pnpm --filter @workspace/api-server run dev` — запустить API сервер (порт 5000)
- `pnpm run typecheck` — полная проверка типов
- `pnpm run build` — typecheck + сборка всех пакетов

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Mobile: Expo (SDK 54), React Native, Expo Router
- State: React Context + AsyncStorage (offline-first)
- Icons: @expo/vector-icons (Feather)
- Animation: React Native Animated API
- API: Express 5 (готов для расширения)

## Where things live

- `artifacts/mobile/app/` — все экраны (Expo Router)
- `artifacts/mobile/constants/colors.ts` — тема (dark neon cyan + warm beige)
- `artifacts/mobile/constants/data.ts` — 50 профессий, 3 квеста, 3 теста
- `artifacts/mobile/contexts/AppContext.tsx` — состояние приложения
- `artifacts/mobile/components/` — NeonButton, ProfessionCard, SkillBar, AchievementBadge

## Architecture decisions

- Offline-first: всё хранится в AsyncStorage, без бэкенда для MVP
- Expo Router для file-based навигации (аналог Next.js Pages Router)
- Контекст AppContext управляет: юзером, навыками, квестами, тестами, ачивками
- Темная тема как основная (нет light mode для MVP — аутентичный vibe coding)
- Квест-система: сцена → выбор → следствие → навыки (state machine без бэкенда)

## Product

- Карта профессий: 50 профессий из 12 сфер с поиском и фильтром по категории
- Квесты: 3 полных интерактивных квеста (фронтенд-разработчик, хирург, логист)
- Тесты: Большая пятёрка (Big Five), тест Голланда (RIASEC), профориентация
- Профиль: прогресс-бар навыков (Логика, Коммуникация, Внимательность, Креативность)
- Ачивки: 6 достижений (первый квест, первый тест и др.)

## User preferences

- Язык интерфейса: русский
- Аудитория: подростки 14–18 лет
- Эстетика: вайбкодинг — нeon cyan #00D4FF + тёмный фон #0D0D1A + warm beige #F5E6C8

## Gotchas

- Expo web не поддерживает `useNativeDriver` — в консоли будут предупреждения, на нативе всё ок
- Квесты и тесты хранятся локально; для мультиплеера/синхронизации нужен бэкенд
- Иконки только из набора Feather (@expo/vector-icons)
- `app/index.tsx` — welcome screen (авто-редирект в `/(tabs)/` если залогинен)

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
