import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import styles from './TheText.stories.module.scss'
import { TheText, TheTextSkeleton, colors, textAligns, textSizes, textWeights } from './index'

const meta = {
    title: 'Shared/TheText',
    component: TheText,
    args: {
        children: 'Сделано сегодня — уже прогресс.',
        size: 'body',
        color: 'fg'
    },
    argTypes: {
        size: { control: 'select', options: textSizes },
        weight: { control: 'select', options: textWeights },
        align: { control: 'select', options: textAligns },
        color: { control: 'select', options: colors },
        isCrossed: { control: 'boolean' },
        as: {
            control: 'select',
            options: ['span', 'p', 'div', 'h1', 'h2', 'h3', 'small', 'strong']
        }
    },
    parameters: {
        layout: 'padded'
    }
} satisfies Meta<typeof TheText>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllSizes: Story = {
    render: () => (
        <div className={styles.list}>
            {textSizes.map((size) => (
                <div className={styles.row} key={size}>
                    <code>text-{size}</code>
                    <TheText as="div" size={size}>
                        Планируйте день спокойно · 12:45
                    </TheText>
                </div>
            ))}
        </div>
    )
}

const ColorTransitionExample: React.FC = () => {
    const [active, setActive] = useState(false)

    return (
        <div className={styles.example}>
            <TheText as="p" size="title-lg" color={active ? 'accent' : 'fg'}>
                Цвет меняется плавно
            </TheText>
            <button type="button" onClick={() => setActive((value) => !value)}>
                Сменить цвет
            </button>
        </div>
    )
}

export const ColorTransition: Story = {
    render: () => <ColorTransitionExample />
}

export const Crossed: Story = {
    render: () => (
        <TheText size="body-strong" color="muted" isCrossed>
            Завершённая задача
        </TheText>
    )
}

export const Skeleton: Story = {
    render: () => (
        <div className={styles.example}>
            <TheTextSkeleton size="title-lg" width={220} />
            <TheTextSkeleton size="body" width={320} />
            <TheTextSkeleton size="caption" width={140} />
        </div>
    )
}
