import clsx from 'clsx'
import React, { useLayoutEffect, useRef } from 'react'

import { Icon } from '@/shared/ui/Icon'

import styles from './Checkbox.module.scss'
import type { CheckboxProps } from './model'

export const Checkbox: React.FC<CheckboxProps> = ({
    checked,
    onChange,
    size = 18,
    isIndeterminate = false,
    disabled = false,
    className,
    'aria-label': ariaLabel,
    ...props
}) => {
    const inputRef = useRef<HTMLInputElement>(null)

    useLayoutEffect(() => {
        if (inputRef.current) inputRef.current.indeterminate = isIndeterminate
    }, [isIndeterminate])

    return (
        <span className={clsx(styles.root, styles[`size_${size}`], className)}>
            <input
                {...props}
                ref={inputRef}
                className={styles.input}
                type="checkbox"
                checked={checked}
                disabled={disabled}
                aria-label={ariaLabel}
                aria-checked={isIndeterminate ? 'mixed' : checked}
                onChange={(event) => onChange(event.currentTarget.checked)}
            />
            <span
                className={clsx(styles.box, (checked || isIndeterminate) && styles.selected)}
                aria-hidden="true"
            >
                {isIndeterminate ? (
                    <span className={styles.indeterminate} />
                ) : (
                    checked && <Icon name="outline-check" size={size - 4} color="accent-on" />
                )}
            </span>
        </span>
    )
}
