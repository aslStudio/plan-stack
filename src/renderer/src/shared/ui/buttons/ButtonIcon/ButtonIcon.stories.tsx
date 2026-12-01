import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { buttonSizes, buttonViews } from '../model'

import { ButtonIcon } from './ButtonIcon'
import { ButtonIconSkeleton } from './ButtonIconSkeleton'

const meta = {
    title: 'Shared/Buttons/ButtonIcon',
    component: ButtonIcon,
    args: {
        icon: 'menu',
        'aria-label': 'Открыть меню',
        size: 34,
        view: 'secondary'
    },
    argTypes: {
        view: { control: 'select', options: buttonViews },
        size: { control: 'select', options: buttonSizes },
        isRound: { control: 'boolean' },
        isLoading: { control: 'boolean' },
        isDisabled: { control: 'boolean' }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof ButtonIcon>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Skeleton: Story = {
    render: () => <ButtonIconSkeleton />
}
