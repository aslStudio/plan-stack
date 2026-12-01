import clsx from 'clsx'
import React from 'react'

import { Icon } from '@/shared/ui/Icon'

import styles from './StatusCheck.module.scss'
import { getNextStatus, statusCheckLabels } from './model'
import type { StatusCheckProps } from './model'

export const StatusCheck: React.FC<StatusCheckProps> = ({
    status,
    onChange,
    children,
    isArchived = false,
    disabled = false,
    className,
    title,
    'aria-label': ariaLabel
}) => {
    const staticStatus = status === 'backlog' || (status === 'done' && isArchived)
    const label = ariaLabel ?? statusCheckLabels[status]
    const markClassName = clsx(
        styles.mark,
        styles[status],
        isArchived && status === 'done' && styles.archived
    )
    const check = status === 'done' && (
        <Icon name="check" size={13} color={isArchived ? 'success' : 'accent-on'} />
    )

    return (
        <span
            className={clsx(styles.root, className)}
            role={staticStatus && !children ? 'img' : undefined}
            aria-label={staticStatus && !children ? label : undefined}
        >
            {staticStatus ? (
                <span className={markClassName} aria-hidden="true">
                    {check}
                </span>
            ) : (
                <button
                    type="button"
                    className={markClassName}
                    aria-label={label}
                    title={title ?? label}
                    disabled={disabled}
                    onClick={() => onChange(getNextStatus(status))}
                >
                    {check}
                </button>
            )}
            {children && (
                <span className={clsx(styles.label, status === 'done' && styles.completed)}>
                    {children}
                </span>
            )}
        </span>
    )
}
