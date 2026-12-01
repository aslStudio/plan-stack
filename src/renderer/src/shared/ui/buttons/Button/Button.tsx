import clsx from 'clsx'
import React from 'react'

import { Icon } from '@/shared/ui/Icon'
import { Loader } from '@/shared/ui/Loader'

import styles from './Button.module.scss'
import type { ButtonProps } from './model'

export const Button: React.FC<ButtonProps> = ({
    tag: Tag = 'button',
    href,
    target,
    rel,
    type = 'button',
    view = 'secondary',
    size = 34,
    isLoading = false,
    isDisabled = false,
    isWide = false,
    isIconOnly = false,
    isRound = false,
    iconLeft,
    iconRight,
    shortcut,
    children,
    className,
    onClick,
    ...props
}) => {
    const blocked = isDisabled || isLoading
    const iconSize = size === 28 ? 14 : 18
    const loaderColor =
        view === 'primary' || view === 'danger'
            ? 'accent-on'
            : view === 'ghost'
              ? 'muted'
              : view === 'soft'
                ? 'accent'
                : 'fg'

    const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
        if (blocked) {
            event.preventDefault()
            return
        }

        onClick?.(event)
    }

    return (
        <Tag
            {...props}
            className={clsx(
                styles.root,
                styles[`view_${view}`],
                styles[`size_${size}`],
                isWide && styles.wide,
                isIconOnly && styles.iconOnly,
                isRound && styles.round,
                isLoading && styles.loading,
                className
            )}
            href={Tag === 'a' && !blocked ? href : undefined}
            target={Tag === 'a' ? target : undefined}
            rel={Tag === 'a' ? rel : undefined}
            type={Tag === 'button' ? type : undefined}
            disabled={Tag === 'button' ? blocked : undefined}
            tabIndex={Tag === 'a' && blocked ? -1 : props.tabIndex}
            aria-disabled={Tag === 'a' && blocked ? true : undefined}
            aria-busy={isLoading || undefined}
            onClick={handleClick}
        >
            <span className={styles.content} aria-hidden={isLoading || undefined}>
                {iconLeft && <Icon name={iconLeft} size={iconSize} />}
                {children}
                {shortcut && <span className={styles.shortcut}>{shortcut}</span>}
                {iconRight && <Icon name={iconRight} size={iconSize} />}
            </span>
            {isLoading && <Loader className={styles.loader} size={iconSize} color={loaderColor} />}
        </Tag>
    )
}
