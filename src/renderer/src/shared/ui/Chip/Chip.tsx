import clsx from 'clsx'
import React from 'react'

import { Dot } from '@/shared/ui/Dot'

import styles from './Chip.module.scss'
import type { ChipProps } from './model'

export const Chip: React.FC<ChipProps> = ({
    view = 'default',
    size = 28,
    isSelected = false,
    color = 'accent',
    showDot = false,
    count,
    children,
    className,
    style,
    type = 'button',
    ...props
}) => (
    <button
        {...props}
        type={type}
        aria-pressed={isSelected}
        className={clsx(
            styles.root,
            styles[`view_${view}`],
            styles[`size_${size}`],
            isSelected && styles.selected,
            className
        )}
        style={{ '--c': `var(--${color})`, ...style } as React.CSSProperties}
    >
        {showDot && <Dot size={7} />}
        <span className={styles.label}>{children}</span>
        {count !== undefined && <span className={styles.count}>{count}</span>}
    </button>
)
