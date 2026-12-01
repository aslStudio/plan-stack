import clsx from 'clsx'
import React, { useLayoutEffect, useRef, useState } from 'react'

import { Icon } from '@/shared/ui/Icon'

import styles from './SegmentControl.module.scss'
import type { SegmentControlProps, SegmentControlValue } from './model'

export const SegmentControl: React.FC<SegmentControlProps> = ({
    value,
    setValue,
    data,
    'aria-label': ariaLabel,
    size = 32,
    isDisabled = false,
    className
}) => {
    const rootRef = useRef<HTMLDivElement>(null)
    const itemRefs = useRef(new Map<SegmentControlValue, HTMLButtonElement>())
    const [box, setBox] = useState<{ left: number; width: number } | null>(null)

    useLayoutEffect(() => {
        const root = rootRef.current
        if (!root) return

        const updateBox = () => {
            const activeItem = itemRefs.current.get(value)
            setBox(
                activeItem ? { left: activeItem.offsetLeft, width: activeItem.offsetWidth } : null
            )
        }

        updateBox()

        const observer = new ResizeObserver(updateBox)
        observer.observe(root)
        itemRefs.current.forEach((item) => observer.observe(item))

        return () => observer.disconnect()
    }, [data, size, value])

    return (
        <div
            ref={rootRef}
            role="group"
            aria-label={ariaLabel}
            className={clsx(styles.root, styles[`size_${size}`], className)}
        >
            {box && (
                <span
                    className={styles.box}
                    aria-hidden="true"
                    style={{ transform: `translateX(${box.left}px)`, width: box.width }}
                />
            )}
            {data.map(({ id, text, iconLeft, iconRight, isDisabled: itemDisabled }) => {
                const active = id === value

                return (
                    <button
                        key={id}
                        ref={(element) => {
                            if (element) itemRefs.current.set(id, element)
                            else itemRefs.current.delete(id)
                        }}
                        type="button"
                        className={clsx(styles.item, active && styles.active)}
                        aria-pressed={active}
                        disabled={isDisabled || itemDisabled}
                        onClick={() => setValue(id)}
                    >
                        {iconLeft && <Icon name={iconLeft} size={size === 32 ? 14 : 18} />}
                        <span>{text}</span>
                        {iconRight && <Icon name={iconRight} size={size === 32 ? 14 : 18} />}
                    </button>
                )
            })}
        </div>
    )
}
