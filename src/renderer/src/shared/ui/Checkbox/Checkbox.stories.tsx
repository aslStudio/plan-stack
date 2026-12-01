import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { Checkbox } from './Checkbox'
import { CheckboxCell } from './CheckboxCell'
import { checkboxSizes } from './model'
import type { CheckboxProps } from './model'

const meta = {
    title: 'Shared/Checkbox',
    component: Checkbox,
    args: {
        checked: false,
        onChange: () => {},
        'aria-label': 'Выбрать'
    },
    argTypes: {
        checked: { control: 'boolean' },
        size: { control: 'select', options: checkboxSizes },
        isIndeterminate: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onChange: { table: { disable: true } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveCheckbox: React.FC<CheckboxProps> = (props) => {
    const [checked, setChecked] = useState(props.checked)

    return <Checkbox {...props} checked={checked} onChange={setChecked} />
}

export const Playground: Story = {
    render: (args) => <InteractiveCheckbox {...args} />
}

export const Examples: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <InteractiveCheckbox checked={false} onChange={() => {}} aria-label="Не выбрано" />
            <InteractiveCheckbox checked onChange={() => {}} aria-label="Выбрано" />
            <InteractiveCheckbox
                checked
                isIndeterminate
                onChange={() => {}}
                aria-label="Выбрано частично"
            />
            <CheckboxCellExample />
        </div>
    )
}

const CheckboxCellExample: React.FC = () => {
    const [checked, setChecked] = useState(false)

    return <CheckboxCell checked={checked} onChange={setChecked} title="Создать ещё одну" />
}

export const AllSizes: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            {checkboxSizes.map((size) => (
                <React.Fragment key={size}>
                    <InteractiveCheckbox
                        checked={false}
                        onChange={() => {}}
                        size={size}
                        aria-label="Не выбрано"
                    />
                    <InteractiveCheckbox
                        checked
                        onChange={() => {}}
                        size={size}
                        aria-label="Выбрано"
                    />
                </React.Fragment>
            ))}
        </div>
    )
}
