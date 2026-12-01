import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { colors } from '@/shared/styles/color'

import { Dot } from './Dot'
import { dotSizes } from './model'

const meta = {
    title: 'Shared/Dot',
    component: Dot,
    args: {
        size: 8,
        color: 'group-work'
    },
    argTypes: {
        size: { control: 'select', options: dotSizes },
        color: { control: 'select', options: colors }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Dot>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Sizes: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, color: 'var(--muted)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Dot size={10} color="group-work" />
                10 · r 3 · сайдбар
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Dot size={8} color="group-study" />8 · селект, цель
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Dot size={7} color="group-health" />7 · чип
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <Dot size={6} color="group-home" />6 · тег, блок
            </span>
        </div>
    )
}
