# Адаптация ПрофКВЕСТ для SWEB

## Что изменено

### 1. `package.json` (корневой)
- Убран `preinstall` скрипт — он блокировал npm/yarn и требовал pnpm с Replit-окружением

### 2. `pnpm-workspace.yaml`
- Убраны `minimumReleaseAge: 1440` и `minimumReleaseAgeExclude` — это Replit-форк pnpm, стандартный pnpm эти поля не знает
- Убраны `overrides` для всех платформ (darwin, win32, arm, freebsd и т.д.) — они блокировали установку нативных бинарей esbuild/rollup/lightningcss на любой платформе кроме linux-x64
- Убраны `@replit/*` из каталога

### 3. `artifacts/mobile/app.json`
- Убран `"origin": "https://replit.com/"` из плагина expo-router — без этого Expo Web работает с любым доменом
- Добавлен `"web": { "bundler": "metro", "output": "static" }` для статической сборки

### 4. `artifacts/mobile/package.json`
- Скрипт `dev` упрощён: убраны все `REPLIT_*` переменные окружения
- Убран `@expo/ngrok` из зависимостей

### 5. `artifacts/mobile/scripts/build.js` (новый / заменить старый)
- Запускает `expo export --platform web --output-dir dist`

### 6. `artifacts/mobile/server/serve.js` (новый / заменить старый)
- Раздаёт статику из `dist/`
- Читает порт из `process.env.PORT` (SWEB задаёт порт через эту переменную)
- SPA-fallback: все неизвестные пути отдают `index.html` (нужно для Expo Router)

---

## Куда положить файлы

```
package.json              → корень проекта (заменить)
pnpm-workspace.yaml       → корень проекта (заменить)
app.json                  → artifacts/mobile/app.json (заменить)
mobile-package.json       → artifacts/mobile/package.json (заменить)
build.js                  → artifacts/mobile/scripts/build.js (заменить)
serve.js                  → artifacts/mobile/server/serve.js (заменить)
```

---

## Деплой на SWEB

1. Загрузить проект на сервер (git clone или архив)
2. Установить зависимости:
   ```bash
   pnpm install
   ```
3. Собрать Expo Web:
   ```bash
   pnpm --filter @workspace/mobile run build
   ```
   Это создаст папку `artifacts/mobile/dist/`

4. Запустить сервер:
   ```bash
   pnpm --filter @workspace/mobile run serve
   ```

### Переменные окружения для SWEB

Если лидерборд нужен — задайте в настройках SWEB:
```
EXPO_PUBLIC_DOMAIN=ваш-домен.sweb.ru
PORT=8080
```

Если `EXPO_PUBLIC_DOMAIN` не задан, API-запросы пойдут на `/api` (относительный путь).
Это значит API-сервер должен быть на том же домене или настроен reverse proxy.

---

## Важно про API-сервер

`artifacts/api-server` запускается отдельно на порту 5000.
На SWEB нужно либо:
- Запустить оба процесса и настроить nginx reverse proxy (`/api` → порт 5000)
- Или использовать один процесс: добавить Express в `serve.js` и монтировать API роуты

Если нужна помощь с reverse proxy или объединением серверов — обращайтесь.
