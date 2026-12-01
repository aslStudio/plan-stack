import clsx from 'clsx'
import React from 'react'

import styles from './Dot.module.scss'
import type { DotProps } from './model'

export const Dot: React.FC<DotProps> = ({
    size = 8,
    color,
    className,
    style,
    'aria-label': ariaLabel,
    ...props
}) => (
    <span
        {...props}
        className={clsx(styles.root, className)}
        style={
            {
                width: size,
                height: size,
                borderRadius: size === 10 ? 3 : '50%',
                '--c': color ? `var(--${color})` : undefined,
                ...style
            } as React.CSSProperties
        }
        role={ariaLabel ? 'img' : undefined}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
    />
)
