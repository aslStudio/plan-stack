import clsx from 'clsx'
import React, { useId, useRef, useState } from 'react'

import { Icon } from '@/shared/ui/Icon'

import styles from './Input.module.scss'
import type { InputProps } from './model'

export const Input: React.FC<InputProps> = ({
    view = 'default',
    label,
    description,
    errorText,
    isError = false,
    isDisabled = false,
    disabled = false,
    placeholderOnFocus,
    iconLeft,
    iconRight,
    onIconLeftClick,
    onIconRightClick,
    iconLeftLabel,
    iconRightLabel,
    action,
    inputRef,
    id,
    className,
    style,
    placeholder,
    onFocus,
    onBlur,
    'aria-describedby': ariaDescribedBy,
    ...inputProps
}) => {
    const generatedId = useId()
    const fieldId = id ?? generatedId
    const helperId = `${fieldId}-helper`
    const fieldRef = useRef<HTMLInputElement>(null)
    const [focused, setFocused] = useState(false)
    const hasError = isError || Boolean(errorText)
    const helper = hasError ? errorText : description

    const setInputRef = (element: HTMLInputElement | null) => {
        fieldRef.current = element

        if (typeof inputRef === 'function') inputRef(element)
        else if (inputRef) inputRef.current = element
    }

    return (
        <div
            className={clsx(
                styles.root,
                styles[`view_${view}`],
                hasError && styles.error,
                (disabled || isDisabled) && styles.disabled,
                className
            )}
            style={style}
        >
            {label && (
                <label className={styles.label} htmlFor={fieldId}>
                    {label}
                </label>
            )}
            <div
                className={styles.control}
                onClick={(event) => {
                    if (event.target === event.currentTarget) fieldRef.current?.focus()
                }}
            >
                {iconLeft &&
                    (onIconLeftClick ? (
                        <button
                            type="button"
                            className={styles.iconAction}
                            onClick={onIconLeftClick}
                            aria-label={iconLeftLabel ?? 'Действие с полем'}
                            disabled={disabled || isDisabled}
                        >
                            <Icon name={iconLeft} size={18} />
                        </button>
                    ) : (
                        <Icon name={iconLeft} size={18} className={styles.icon} />
                    ))}
                <input
                    {...inputProps}
                    ref={setInputRef}
                    id={fieldId}
                    className={styles.field}
                    disabled={disabled || isDisabled}
                    placeholder={focused && placeholderOnFocus ? placeholderOnFocus : placeholder}
                    aria-invalid={hasError || undefined}
                    aria-describedby={
                        helper
                            ? [ariaDescribedBy, helperId].filter(Boolean).join(' ')
                            : ariaDescribedBy
                    }
                    onFocus={(event) => {
                        setFocused(true)
                        onFocus?.(event)
                    }}
                    onBlur={(event) => {
                        setFocused(false)
                        onBlur?.(event)
                    }}
                />
                {iconRight &&
                    (onIconRightClick ? (
                        <button
                            type="button"
                            className={styles.iconAction}
                            onClick={onIconRightClick}
                            aria-label={iconRightLabel ?? 'Действие с полем'}
                            disabled={disabled || isDisabled}
                        >
                            <Icon name={iconRight} size={18} />
                        </button>
                    ) : (
                        <Icon name={iconRight} size={18} className={styles.icon} />
                    ))}
                {action && <span className={styles.action}>{action}</span>}
            </div>
            {helper && (
                <span className={clsx(styles.helper, hasError && styles.errorText)} id={helperId}>
                    {helper}
                </span>
            )}
        </div>
    )
}
