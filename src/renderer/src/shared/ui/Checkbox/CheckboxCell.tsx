import clsx from 'clsx'
import React from 'react'

import { Checkbox } from './Checkbox'
import styles from './CheckboxCell.module.scss'
import type { CheckboxProps } from './model'

export type CheckboxCellProps = Pick<
    CheckboxProps,
    'checked' | 'onChange' | 'size' | 'isIndeterminate' | 'disabled'
> & {
    title: string
    description?: string
    className?: string
}

export const CheckboxCell: React.FC<CheckboxCellProps> = ({
    checked,
    onChange,
    size,
    isIndeterminate,
    disabled,
    title,
    description,
    className
}) => (
    <label className={clsx(styles.root, className)}>
        <Checkbox
            checked={checked}
            onChange={onChange}
            size={size}
            isIndeterminate={isIndeterminate}
            disabled={disabled}
        />
        <span className={styles.content}>
            <span className={styles.title}>{title}</span>
            {description && <span className={styles.description}>{description}</span>}
        </span>
    </label>
)
