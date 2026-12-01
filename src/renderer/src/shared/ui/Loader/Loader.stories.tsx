import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { colors } from '@/shared/styles/color'

import { Loader } from './Loader'

const sizes = [16, 18, 32]

const meta = {
    title: 'Shared/Loader',
    component: Loader,
    args: {
        size: 32,
        color: 'accent',
        isActive: true
    },
    argTypes: {
        size: { control: { type: 'number', min: 8, max: 96 } },
        color: { control: 'select', options: colors },
        isActive: { control: 'boolean' }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Loader>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const AllSizes: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
            {sizes.map((size) => (
                <Loader key={size} size={size} />
            ))}
        </div>
    )
}
