import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { Input } from './Input'
import { InputSkeleton } from './InputSkeleton'
import { inputViews } from './model'
import type { InputProps } from './model'

const meta = {
    title: 'Shared/Input',
    component: Input,
    args: {
        label: 'Название группы',
        placeholder: 'Например, Финансы',
        view: 'default'
    },
    argTypes: {
        view: { control: 'select', options: inputViews },
        isError: { control: 'boolean' },
        isDisabled: { control: 'boolean' }
    },
    parameters: {
        layout: 'padded'
    }
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveInput: React.FC<InputProps> = (props) => {
    const [value, setValue] = useState(String(props.value ?? ''))

    return (
        <Input {...props} value={value} onChange={(event) => setValue(event.currentTarget.value)} />
    )
}

export const Playground: Story = {
    render: (args) => (
        <div style={{ maxWidth: 420 }}>
            <InteractiveInput {...args} />
        </div>
    )
}

export const States: Story = {
    render: () => (
        <div style={{ display: 'grid', gap: 16, maxWidth: 420 }}>
            <Input label="Название группы" placeholder="Например, Финансы" />
            <Input label="В фокусе" defaultValue="Сверстать экран календаря" autoFocus />
            <Input label="Ошибка" isError errorText="Введите название" />
            <Input label="Недоступно" placeholder="Недоступное поле" disabled />
        </div>
    )
}

export const TaskTitle: Story = {
    render: () => (
        <div style={{ maxWidth: 420 }}>
            <Input view="title" placeholder="Название задачи" aria-label="Название задачи" />
        </div>
    )
}

export const Skeleton: Story = {
    render: () => (
        <div style={{ maxWidth: 420 }}>
            <InputSkeleton label="Название группы" placeholder="Например, Финансы" />
        </div>
    )
}
