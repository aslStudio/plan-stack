import clsx from 'clsx'
import React, { useEffect, useId, useRef, useState } from 'react'

import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { Input } from '@/shared/ui/Input'
import { Button } from '@/shared/ui/buttons'

import styles from './Select.module.scss'
import { selectGroupColors } from './model'
import type { SelectGroupColor, SelectProps } from './model'

export const Select: React.FC<SelectProps> = ({
    data,
    value,
    onChange,
    onCreate,
    label,
    description,
    errorText,
    isError = false,
    isDisabled = false,
    placeholder = 'Выберите группу',
    searchPlaceholder = 'Найти или создать группу',
    listLabel = 'Группы',
    className
}) => {
    const id = useId()
    const rootRef = useRef<HTMLDivElement>(null)
    const triggerRef = useRef<HTMLButtonElement>(null)
    const searchRef = useRef<HTMLInputElement>(null)
    const nameRef = useRef<HTMLInputElement>(null)
    const [isOpen, setIsOpen] = useState(false)
    const [isCreating, setIsCreating] = useState(false)
    const [query, setQuery] = useState('')
    const [newName, setNewName] = useState('')
    const [newColor, setNewColor] = useState<SelectGroupColor>('group-teal')
    const [activeIndex, setActiveIndex] = useState(0)
    const [isSaving, setIsSaving] = useState(false)
    const [createError, setCreateError] = useState('')
    const selected = data.find((option) => option.id === value)
    const filtered = data.filter((option) =>
        option.text.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase())
    )
    const canCreateFromQuery = Boolean(onCreate && query.trim() && filtered.length === 0)
    const actionCount = filtered.length + (canCreateFromQuery ? 1 : 0)
    const hasError = isError || Boolean(errorText)

    const close = (restoreFocus = false) => {
        setIsOpen(false)
        setIsCreating(false)
        setQuery('')
        setCreateError('')
        if (restoreFocus) triggerRef.current?.focus()
    }

    const open = () => {
        setIsOpen(true)
        setActiveIndex(0)
    }

    const beginCreate = (name = '') => {
        setNewName(name)
        setNewColor('group-teal')
        setCreateError('')
        setIsCreating(true)
    }

    useEffect(() => {
        if (!isOpen) return

        const handlePointerDown = (event: PointerEvent) => {
            if (!rootRef.current?.contains(event.target as Node)) close()
        }
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                close(true)
            }
        }

        document.addEventListener('pointerdown', handlePointerDown)
        document.addEventListener('keydown', handleKeyDown)

        return () => {
            document.removeEventListener('pointerdown', handlePointerDown)
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [isOpen])

    useEffect(() => {
        if (isOpen) {
            if (isCreating) nameRef.current?.focus()
            else searchRef.current?.focus()
        }
    }, [isOpen, isCreating])

    const choose = (optionValue: string | number) => {
        onChange(optionValue)
        close(true)
    }

    const handleSearchKeyDown: React.KeyboardEventHandler<HTMLInputElement> = (event) => {
        if (event.key === 'ArrowDown') {
            event.preventDefault()
            setActiveIndex((index) => Math.min(index + 1, actionCount - 1))
        } else if (event.key === 'ArrowUp') {
            event.preventDefault()
            setActiveIndex((index) => Math.max(index - 1, 0))
        } else if (event.key === 'Enter') {
            event.preventDefault()
            if (activeIndex < filtered.length) choose(filtered[activeIndex].id)
            else if (canCreateFromQuery) beginCreate(query.trim())
        }
    }

    const handleCreate: React.FormEventHandler<HTMLFormElement> = async (event) => {
        event.preventDefault()
        const name = newName.trim()
        if (!name || !onCreate || isSaving) return

        setIsSaving(true)
        setCreateError('')
        try {
            const nextValue = await onCreate(name, newColor)
            onChange(nextValue)
            close(true)
        } catch {
            setCreateError('Не удалось создать группу. Попробуйте ещё раз.')
        } finally {
            setIsSaving(false)
        }
    }

    return (
        <div className={clsx(styles.root, className)} ref={rootRef}>
            {label && (
                <span className={styles.label} id={`${id}-label`}>
                    {label}
                </span>
            )}
            <button
                ref={triggerRef}
                type="button"
                className={clsx(styles.trigger, hasError && styles.error)}
                aria-label={
                    label
                        ? undefined
                        : `${listLabel}: ${selected?.displayValue ?? selected?.text ?? placeholder}`
                }
                aria-labelledby={label ? `${id}-label ${id}-value` : undefined}
                aria-haspopup="listbox"
                aria-expanded={isOpen}
                aria-controls={isOpen && !isCreating ? `${id}-list` : undefined}
                aria-invalid={hasError || undefined}
                aria-describedby={description || errorText ? `${id}-helper` : undefined}
                disabled={isDisabled}
                onClick={() => (isOpen ? close() : open())}
                onKeyDown={(event) => {
                    if (!isOpen && (event.key === 'ArrowDown' || event.key === 'ArrowUp')) {
                        event.preventDefault()
                        open()
                    }
                }}
            >
                {selected?.color && <Dot size={8} color={selected.color} />}
                <span
                    id={`${id}-value`}
                    className={clsx(styles.value, !selected && styles.placeholder)}
                >
                    {selected?.displayValue ?? selected?.text ?? placeholder}
                </span>
                <Icon
                    name="chevron-down"
                    size={14}
                    className={clsx(styles.chevron, isOpen && styles.chevronOpen)}
                />
            </button>
            {(errorText || description) && (
                <span
                    className={clsx(styles.helper, hasError && styles.helperError)}
                    id={`${id}-helper`}
                >
                    {errorText || description}
                </span>
            )}
            {isOpen && (
                <div className={clsx(styles.menu, isCreating && styles.createMenu)}>
                    {isCreating ? (
                        <form onSubmit={handleCreate}>
                            <Input
                                inputRef={nameRef}
                                label="Новая группа"
                                placeholder="Например, Финансы"
                                value={newName}
                                onChange={(event) => setNewName(event.target.value)}
                                maxLength={100}
                                isDisabled={isSaving}
                            />
                            <div className={styles.colorField}>
                                <span className={styles.fieldLabel}>Цвет</span>
                                <div
                                    className={styles.swatches}
                                    role="group"
                                    aria-label="Цвет группы"
                                >
                                    {selectGroupColors.map((color, index) => (
                                        <button
                                            key={color}
                                            type="button"
                                            className={styles.swatch}
                                            style={
                                                {
                                                    '--swatch-color': `var(--${color})`
                                                } as React.CSSProperties
                                            }
                                            aria-label={`Цвет ${index + 1}`}
                                            aria-pressed={newColor === color}
                                            disabled={isSaving}
                                            onClick={() => setNewColor(color)}
                                        />
                                    ))}
                                </div>
                            </div>
                            {createError && (
                                <span className={styles.createError} role="alert">
                                    {createError}
                                </span>
                            )}
                            <div className={styles.actions}>
                                <Button
                                    size={28}
                                    onClick={() => setIsCreating(false)}
                                    isDisabled={isSaving}
                                >
                                    Отмена
                                </Button>
                                <Button
                                    size={28}
                                    view="primary"
                                    type="submit"
                                    isDisabled={!newName.trim()}
                                    isLoading={isSaving}
                                >
                                    Создать
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <Input
                                inputRef={searchRef}
                                className={styles.search}
                                iconLeft="search"
                                placeholder={searchPlaceholder}
                                aria-label={`Поиск: ${listLabel.toLocaleLowerCase()}`}
                                role="combobox"
                                aria-autocomplete="list"
                                aria-expanded="true"
                                aria-controls={`${id}-list`}
                                aria-activedescendant={
                                    actionCount ? `${id}-option-${activeIndex}` : undefined
                                }
                                value={query}
                                onChange={(event) => {
                                    setQuery(event.target.value)
                                    setActiveIndex(0)
                                }}
                                onKeyDown={handleSearchKeyDown}
                            />
                            <div
                                className={styles.options}
                                id={`${id}-list`}
                                role="listbox"
                                aria-label={listLabel}
                            >
                                {filtered.map((option, index) => (
                                    <button
                                        key={option.id}
                                        id={`${id}-option-${index}`}
                                        type="button"
                                        className={clsx(
                                            styles.option,
                                            index === activeIndex && styles.activeOption
                                        )}
                                        role="option"
                                        aria-selected={option.id === value}
                                        tabIndex={-1}
                                        onMouseEnter={() => setActiveIndex(index)}
                                        onClick={() => choose(option.id)}
                                    >
                                        {option.color && <Dot size={8} color={option.color} />}
                                        <span className={styles.optionText}>{option.text}</span>
                                        {option.count !== undefined && (
                                            <span className={styles.count}>{option.count}</span>
                                        )}
                                        <span className={styles.check}>
                                            {option.id === value && (
                                                <Icon name="check" size={14} color="accent" />
                                            )}
                                        </span>
                                    </button>
                                ))}
                                {canCreateFromQuery && (
                                    <button
                                        id={`${id}-option-${filtered.length}`}
                                        type="button"
                                        className={clsx(
                                            styles.option,
                                            styles.createOption,
                                            activeIndex === filtered.length && styles.activeOption
                                        )}
                                        role="option"
                                        aria-selected="false"
                                        tabIndex={-1}
                                        onClick={() => beginCreate(query.trim())}
                                    >
                                        Создать группу «{query.trim()}»
                                    </button>
                                )}
                                {!filtered.length && !canCreateFromQuery && (
                                    <span className={styles.empty}>Группы не найдены</span>
                                )}
                            </div>
                            {onCreate && (
                                <div className={styles.footer}>
                                    <button
                                        type="button"
                                        className={styles.newGroup}
                                        onClick={() => beginCreate(query.trim())}
                                    >
                                        <span aria-hidden="true">+</span> Новая группа
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            )}
        </div>
    )
}
