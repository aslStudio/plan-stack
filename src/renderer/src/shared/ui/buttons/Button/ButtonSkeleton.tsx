import clsx from 'clsx'
import React from 'react'

import styles from './Button.module.scss'
import type { ButtonSkeletonProps } from './model'

export const ButtonSkeleton: React.FC<ButtonSkeletonProps> = ({
    view = 'secondary',
    size = 34,
    isWide = false,
    className
}) => (
    <div
        aria-hidden="true"
        className={clsx(
            styles.root,
            styles[`view_${view}`],
            styles[`size_${size}`],
            styles.skeleton,
            isWide && styles.wide,
            className
        )}
    />
)
