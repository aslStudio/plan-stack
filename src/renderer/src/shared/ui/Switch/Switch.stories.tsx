import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { Switch } from './Switch'
import type { SwitchProps } from './model'

const meta = {
    title: 'Shared/Switch',
    component: Switch,
    args: {
        checked: false,
        onChange: () => {},
        'aria-label': 'В календарь'
    },
    argTypes: {
        checked: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onChange: { table: { disable: true } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof Switch>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveSwitch: React.FC<SwitchProps> = (props) => {
    const [checked, setChecked] = useState(props.checked)

    return <Switch {...props} checked={checked} onChange={setChecked} />
}

export const Playground: Story = {
    render: (args) => <InteractiveSwitch {...args} />
}

const CalendarSwitchExample: React.FC = () => {
    const [checked, setChecked] = useState(true)

    return (
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Switch checked={checked} onChange={setChecked} aria-label="В календарь" />В календарь
            {checked && (
                <span
                    style={{
                        padding: '6px 10px',
                        borderRadius: 9,
                        background: 'var(--field)',
                        font: '500 11px/1 var(--font-mono)'
                    }}
                >
                    20:00 → 21:30
                </span>
            )}
        </span>
    )
}

export const States: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                <InteractiveSwitch checked={false} onChange={() => {}} aria-label="Выключено" />
                Выкл
            </span>
            <CalendarSwitchExample />
        </div>
    )
}
