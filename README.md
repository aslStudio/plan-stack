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
      pages/        Экраны приложения
      shared/       Общий код без бизнес-смысла
```

Структура renderer следует Feature-Sliced Design: `app → pages → widgets → features → entities → shared`. Добавляйте `widgets`, `features` и `entities` по мере появления соответствующего кода; пустые слои не нужны. Слайсы экспортируют компоненты через `index.ts`, а импорты идут только в нижележащие слои. Алиас `@/` указывает на `src/renderer/src` в TypeScript, SCSS, приложении и Storybook. Например: `@use '@/shared/styles/colors';`.

Доступ к Node.js из React отключён. Новые возможности Electron добавляйте через `src/preload` и обработчики в `src/main`, предоставляя renderer только нужные методы.
