import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { Select } from './Select'
import type { SelectOption, SelectProps, SelectValue } from './model'

const groups: SelectOption[] = [
    { id: 'work', text: 'Работа', color: 'group-work', count: 13 },
    { id: 'study', text: 'Учёба', color: 'group-study', count: 7 },
    { id: 'health', text: 'Здоровье', color: 'group-health', count: 4 },
    { id: 'home', text: 'Дом', color: 'group-home', count: 7 },
    { id: 'travel', text: 'Путешествия', color: 'group-sky', count: 2 },
    { id: 'sport', text: 'Спорт', color: 'group-teal', count: 3 },
    { id: 'books', text: 'Книги', color: 'group-purple', count: 1 },
    { id: 'other', text: 'Разное', color: 'group-slate', count: 0 }
]

const InteractiveSelect: React.FC<SelectProps> = (props) => {
    const [value, setValue] = useState<SelectValue | null>(props.value)
    const [data, setData] = useState(props.data)

    return (
        <Select
            {...props}
            data={data}
            value={value}
            onChange={setValue}
            onCreate={(name, color) => {
                const id = `group-${Date.now()}`
                setData((current) => [...current, { id, text: name, color, count: 0 }])
                return id
            }}
        />
    )
}

const meta = {
    title: 'Shared/Select',
    component: Select,
    args: {
        data: groups,
        value: 'work',
        onChange: () => {},
        label: 'Группа'
    },
    argTypes: {
        onChange: { table: { disable: true } },
        onCreate: { table: { disable: true } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Playground: Story = {
    render: (args) => <InteractiveSelect {...args} />
}

export const States: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <InteractiveSelect
                data={groups}
                value={null}
                onChange={() => {}}
                label="Без значения"
            />
            <InteractiveSelect data={groups} value="study" onChange={() => {}} label="Группа" />
            <InteractiveSelect
                data={groups}
                value="work"
                onChange={() => {}}
                label="Недоступно"
                isDisabled
            />
            <InteractiveSelect
                data={groups}
                value={null}
                onChange={() => {}}
                label="Группа"
                errorText="Выберите группу"
            />
        </div>
    )
}
