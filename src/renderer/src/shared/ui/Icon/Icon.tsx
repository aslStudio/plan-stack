import clsx from 'clsx'
import React from 'react'

import styles from './Icon.module.scss'
import type { IconProps } from './model'

export const Icon: React.FC<IconProps> = ({
    name,
    size = 24,
    color,
    className,
    style,
    'aria-label': ariaLabel,
    ...props
}) => (
    <svg
        {...props}
        className={clsx(styles.root, className)}
        width={size}
        height={size}
        style={{ color: color ? `var(--${color})` : undefined, ...style }}
        aria-label={ariaLabel}
        aria-hidden={ariaLabel ? undefined : true}
        role={ariaLabel ? 'img' : undefined}
        focusable="false"
    >
        <use href={`#${name}`} />
    </svg>
)
