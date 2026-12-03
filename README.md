# Planstask Desktop

Electron, React, TypeScript и SCSS Modules. Сборка трёх процессов выполняется через electron-vite.

## Запуск

```bash
npm install
npm run dev
```

```bash
npm run typecheck
npm run lint
npm run build
npm start
```

Для форматирования файлов используйте `npm run format`; для проверки без изменений — `npm run format:check`. Отступ в исходниках — четыре пробела. Prettier сортирует импорты по слоям FSD, ESLint проверяет код и объявления React-компонентов.

## Storybook и цветовые темы

```bash
npm run storybook
npm run build-storybook
```

Цветовые токены находятся в `src/renderer/src/shared/styles/_colors.scss`. Карты `$light` и `$dark` задают цвета тем, `$shared` содержит одинаковые для обеих тем цвета, а `$light-accents` и `$dark-accents` — варианты `violet`, `blue`, `orange`, `green`, `mono`. Имена CSS-переменных соответствуют дизайну: `var(--bg)`, `var(--fg)`, `var(--muted)`, `var(--line)` и остальные. Текущий акцент доступен как `var(--accent)`, цвет текста на нём — `var(--accent-on)`.

При запуске приложение восстанавливает тему и акцент из `localStorage`. Для будущего экрана настроек используйте `setTheme('dark')` и `setAccentColor('blue')` из `@/shared/lib/appearance`; функции сразу применяют выбор и сохраняют его. `getAppearance()` возвращает текущие значения. По умолчанию используются светлая тема и фиолетовый акцент. В Storybook оба параметра переключаются на панели инструментов.

История `Design Tokens / Colors / Palette` показывает все цветовые токены, их значения и активный акцент. Для сравнения вариантов используйте переключатели «Тема» и «Акцент» на панели Storybook.

## Типографика

Inter подключён через `@fontsource-variable/inter` и поставляется вместе с приложением; файлы шрифта добавлять вручную не нужно. Токены размеров и начертаний находятся в `src/renderer/src/shared/styles/_typography.scss`, а компонент — в `src/renderer/src/shared/ui/TheText`.

```tsx
import React from 'react'

import { TheText } from '@/shared/ui/TheText'

const Title: React.FC = () => (
    <TheText as="h1" size="display" color="fg">
        Заголовок
    </TheText>
)
```

Доступны стили `display`, `title-lg`, `title`, `heading`, `stat`, `body-strong`, `body-medium`, `body`, `caption`, `overline`, `mono`. Все используют Inter; `mono` включает табличные цифры. В Storybook история `Shared / TheText` показывает все стили и варианты компонента.
Проп `color` принимает только имена существующих цветовых токенов из `Color` (`src/renderer/src/shared/styles/color.ts`). Смена цвета плавная по умолчанию; `isCrossed` включает зачёркивание.

## Структура

```text
src/
  main/             Electron main process
  preload/          Узкий типизированный мост к Electron
  renderer/
    src/
      app/          Инициализация приложения и глобальные стили
      processes/    Контейнеры маршрутов и подготовка данных для страниц
      pages/        Типы props и верстка страниц
      widgets/      Боковые панели и составные блоки экрана
      entities/     Модели задач, привычек, календаря и других сущностей
      features/     Общее состояние редактора и действий оболочки
      shared/       Локальный транспорт, query-кэш и базовые UI-компоненты
```

`app` задаёт маршруты и общий `AppLayout`. Каждый маршрут проходит через свой контейнер в `processes`: он читает данные сущностей и передаёт странице props. В `pages` лежат модели props и верстка. `Sidebar` и `RightSidebar` вынесены в `widgets` и остаются на экране при смене маршрута. Для Electron используется `HashRouter`: сейчас доступны `/today`, `/backlog`, `/goals` и `/calendar`. Слайсы экспортируют код через `index.ts`. Алиас `@/` указывает на `src/renderer/src` в TypeScript, SCSS, приложении и Storybook.

Доступ к Node.js из React отключён. Новые возможности Electron добавляйте через `src/preload` и обработчики в `src/main`, предоставляя renderer только нужные методы.

## Экран «Сегодня» и хранение

Модели задач, групп, целей, привычек, отметок привычек, блоков календаря и настроек вида разнесены по `entities/task`, `entities/group`, `entities/goal`, `entities/habit`, `entities/calendar` и `entities/preference`. Каждый слайс содержит `model.ts`, `query.ts` и `mutation.ts`. Даты хранятся в формате `YYYY-MM-DD` по местному календарному дню, время — в формате `HH:mm`. Отсутствие даты у задачи означает бэклог. Удалённые записи помечаются `deletedAt`, чтобы будущая синхронизация могла передавать удаления.

Electron main process сохраняет данные атомарной заменой JSON-файла `today-v1.json` в `app.getPath('userData')`. Имя файла сохранено для совместимости с уже записанными данными. Renderer обращается к типизированному preload-мосту через `shared/api/local-store`; `shared/query` держит общий кэш TanStack Query и обновляет его при изменениях IPC. При подключении backend транспорт можно заменить без изменений компонентов экрана. `mergeLocalData` в `src/main/local-store.ts` подготовлен для входящих изменений: для каждой записи выбирается более позднее `updatedAt`.

На macOS экран сейчас показывает «iCloud не подключён»: отдельный CloudKit контейнер, Bundle ID, Apple Team и подписанная сборка ещё не созданы. Локальное хранение работает независимо от этого. Следующий этап синхронизации — создать CloudKit private database и custom zone, подписать macOS приложение с iCloud/CloudKit entitlement, передавать изменения задач, привычек и календаря, включая tombstone-записи, через нативный мост, а после подтверждения сервера обновлять статус в интерфейсе. На других платформах остаётся только локальное хранение.
