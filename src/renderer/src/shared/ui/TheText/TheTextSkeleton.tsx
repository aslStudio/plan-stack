import clsx from 'clsx'
import React from 'react'

import styles from './TheText.module.scss'
import type { TheTextSkeletonProps } from './model'

export const TheTextSkeleton: React.FC<TheTextSkeletonProps> = ({
    size = 'body',
    width = '60%',
    className
}) => {
    return (
        <span
            className={clsx(`text-${size}`, styles.skeleton, className)}
            style={{ width }}
            aria-hidden="true"
        />
    )
}
