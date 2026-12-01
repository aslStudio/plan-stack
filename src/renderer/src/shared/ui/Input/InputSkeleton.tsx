import clsx from 'clsx'
import React from 'react'

import styles from './Input.module.scss'
import type { InputSkeletonProps } from './model'

export const InputSkeleton: React.FC<InputSkeletonProps> = ({
    label,
    placeholder,
    view = 'default',
    className
}) => (
    <div className={clsx(styles.root, styles[`view_${view}`], className)} aria-hidden="true">
        {label && <span className={styles.label}>{label}</span>}
        <div className={clsx(styles.control, styles.skeleton)}>
            {placeholder && <span className={styles.skeletonPlaceholder}>{placeholder}</span>}
        </div>
    </div>
)
