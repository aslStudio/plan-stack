import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { getAppearance } from '@/shared/lib/appearance'

import styles from './Colors.stories.module.scss'

const groups = [
    {
        title: 'Основа',
        tokens: ['bg', 'fg', 'muted', 'line', 'track', 'field', 'raised', 'dash', 'scrim']
    },
    {
        title: 'Стекло',
        tokens: ['glass-bg', 'glass-border', 'glass-strong-bg', 'glass-strong-border']
    },
    {
        title: 'Акценты',
        tokens: [
            'accent',
            'accent-on',
            'accent-violet',
            'accent-blue',
            'accent-orange',
            'accent-green',
            'accent-mono'
        ]
    },
    {
        title: 'Группы',
        tokens: [
            'group-work',
            'group-study',
            'group-health',
            'group-home',
            'group-teal',
            'group-sky',
            'group-purple',
            'group-rose',
            'group-slate'
        ]
    },
    {
        title: 'Приоритеты и статусы',
        tokens: [
            'prio-high',
            'prio-high-text',
            'prio-medium',
            'prio-medium-text',
            'prio-low',
            'prio-low-text',
            'success',
            'success-text',
            'danger',
            'streak'
        ]
    }
] as const

const ColorPalette: React.FC = () => {
    const { theme, accentColor } = getAppearance()
    const computed = getComputedStyle(document.documentElement)

    return (
        <main className={styles.page}>
            <header className={styles.header}>
                <div>
                    <p className={styles.eyebrow}>PlanStack / Design tokens</p>
                    <h1>Цвета</h1>
                    <p className={styles.description}>
                        Переключайте тему и акцент в панели Storybook. Образцы и значения обновятся
                        сразу.
                    </p>
                </div>
                <div className={styles.selection}>
                    <span>Тема: {theme === 'light' ? 'светлая' : 'тёмная'}</span>
                    <span>Акцент: {accentColor}</span>
                </div>
            </header>

            <div className={styles.accentPreview}>
                <span>Активный акцент</span>
                <strong>{computed.getPropertyValue('--accent').trim()}</strong>
            </div>

            {groups.map(({ title, tokens }) => (
                <section className={styles.section} key={title} aria-label={title}>
                    <h2>{title}</h2>
                    <ul className={styles.grid}>
                        {tokens.map((token) => (
                            <li className={styles.token} key={token}>
                                <span
                                    className={styles.swatch}
                                    style={
                                        {
                                            '--swatch-color': `var(--${token})`
                                        } as React.CSSProperties
                                    }
                                    aria-hidden="true"
                                />
                                <div className={styles.tokenInfo}>
                                    <code>--{token}</code>
                                    <span>{computed.getPropertyValue(`--${token}`).trim()}</span>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </main>
    )
}

const meta = {
    title: 'Design Tokens/Colors',
    component: ColorPalette,
    parameters: {
        layout: 'fullscreen'
    }
} satisfies Meta<typeof ColorPalette>

export default meta

type Story = StoryObj<typeof meta>

export const Palette: Story = {}
