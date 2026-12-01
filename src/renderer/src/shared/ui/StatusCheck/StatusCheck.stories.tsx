import type { Meta, StoryObj } from '@storybook/react-vite'
import React, { useState } from 'react'

import { StatusCheck } from './StatusCheck'
import { statusCheckLabels, statusCheckStatuses } from './model'
import type { StatusCheckStatus } from './model'

const meta = {
    title: 'Shared/StatusCheck',
    component: StatusCheck,
    args: {
        status: 'todo',
        onChange: () => {}
    },
    argTypes: {
        status: { control: 'select', options: statusCheckStatuses },
        isArchived: { control: 'boolean' },
        disabled: { control: 'boolean' },
        onChange: { table: { disable: true } }
    },
    parameters: {
        layout: 'centered'
    }
} satisfies Meta<typeof StatusCheck>

export default meta

type Story = StoryObj<typeof meta>

const InteractiveStatusCheck: React.FC<{
    initialStatus: StatusCheckStatus
    isArchived?: boolean
}> = ({ initialStatus, isArchived }) => {
    const [status, setStatus] = useState(initialStatus)

    return (
        <StatusCheck status={status} onChange={setStatus} isArchived={isArchived}>
            {statusCheckLabels[status]}
        </StatusCheck>
    )
}

export const Playground: Story = {
    render: (args) => (
        <InteractiveStatusCheck initialStatus={args.status} isArchived={args.isArchived} />
    )
}

export const AllStates: Story = {
    render: () => (
        <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {statusCheckStatuses.map((status) => (
                <InteractiveStatusCheck key={status} initialStatus={status} />
            ))}
        </div>
    )
}

export const Archived: Story = {
    render: () => <InteractiveStatusCheck initialStatus="done" isArchived />
}
