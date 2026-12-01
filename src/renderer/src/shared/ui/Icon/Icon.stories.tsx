import type { Meta, StoryObj } from '@storybook/react-vite'

import { colors } from '@/shared/styles/color'

import { Icon } from './Icon'

const meta = {
    title: 'Shared/Icon',
    component: Icon,
    args: {
        name: 'menu',
        size: 24,
        color: 'fg'
    },
    argTypes: {
        color: { control: 'select', options: colors },
        size: { control: { type: 'number', min: 8, max: 96 } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Icon>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}
