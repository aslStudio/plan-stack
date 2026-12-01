import clsx from 'clsx'
import React from 'react'

import styles from '../Button/Button.module.scss'

import type { ButtonIconSkeletonProps } from './model'

export const ButtonIconSkeleton: React.FC<ButtonIconSkeletonProps> = ({
    view = 'secondary',
    size = 34,
    isRound = false,
    className
}) => (
    <div
        aria-hidden="true"
        className={clsx(
            styles.root,
            styles[`view_${view}`],
            styles[`size_${size}`],
            styles.iconOnly,
            styles.skeleton,
            isRound && styles.round,
            className
        )}
    />
)
