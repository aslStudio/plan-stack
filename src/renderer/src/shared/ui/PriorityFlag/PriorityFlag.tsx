import clsx from 'clsx'
import React from 'react'

import { Icon } from '@/shared/ui/Icon'

import styles from './PriorityFlag.module.scss'
import { priorityConfig } from './model'
import type { PriorityFlagProps } from './model'

export const PriorityFlag: React.FC<PriorityFlagProps> = ({
    level,
    className,
    style,
    title,
    'aria-label': ariaLabel,
    ...props
}) => {
    const priority = priorityConfig[level]
    const description = `Приоритет: ${priority.label}`

    return (
        <span
            {...props}
            className={clsx(styles.root, className)}
            style={
                {
                    '--priority-color': `var(--${priority.color})`,
                    '--priority-text': `var(--${priority.textColor})`,
                    ...style
                } as React.CSSProperties
            }
            role="img"
            aria-label={ariaLabel ?? description}
            title={title ?? description}
        >
            <Icon name="priority-flag" color={priority.color} size={12} />
            <span aria-hidden="true">{level.toUpperCase()}</span>
        </span>
    )
}
