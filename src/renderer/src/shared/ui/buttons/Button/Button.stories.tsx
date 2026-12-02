import type { Meta, StoryObj } from '@storybook/react-vite'
import React from 'react'

import { Icon } from '@/shared/ui/Icon'

import { buttonSizes, buttonViews } from '../model'

import { Button } from './Button'
import { ButtonSkeleton } from './ButtonSkeleton'

const meta = {
    title: 'Shared/Buttons/Button',
    component: Button,
    args: {
        children: 'Создать',
        view: 'primary',
        size: 34
    },
    argTypes: {
        view: { control: 'select', options: buttonViews },
        size: { control: 'select', options: buttonSizes },
        isLoading: { control: 'boolean' },
        isDisabled: { control: 'boolean' },
        isWide: { control: 'boolean' }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Button>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {}

export const Variants: Story = {
    render: () => (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 12 }}>
            <Button view="primary">
                <Icon name="plus" size={15} /> Задача
            </Button>
            <Button>Отмена</Button>
            <Button view="soft">
                <Icon name="plus" size={15} /> Задача на день
            </Button>
            <Button view="ghost">Показать ещё 3</Button>
            <Button view="danger">Удалить</Button>
            <Button view="primary" shortcut="⌘↵">
                Создать
            </Button>
            <Button view="primary" isDisabled>
                Создать
            </Button>
            <Button size={28}>На сегодня</Button>
            <Button view="primary" isLoading>
                Создать
            </Button>
        </div>
    )
}

export const Skeleton: Story = {
    render: () => <ButtonSkeleton view="primary" />
}
