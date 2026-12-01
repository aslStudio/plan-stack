import clsx from 'clsx'
import React from 'react'

import styles from './Switch.module.scss'
import type { SwitchProps } from './model'

export const Switch: React.FC<SwitchProps> = ({
    checked,
    onChange,
    className,
    onClick,
    type = 'button',
    ...props
}) => (
    <button
        {...props}
        type={type}
        role="switch"
        aria-checked={checked}
        className={clsx(styles.root, checked && styles.active, className)}
        onClick={(event) => {
            onChange(!checked)
            onClick?.(event)
        }}
    />
)
