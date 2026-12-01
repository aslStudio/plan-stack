import type { InputHTMLAttributes, ReactNode, Ref } from 'react'

import type { IconName } from '@/shared/ui/Icon'

export const inputViews = ['default', 'title'] as const

export type InputView = (typeof inputViews)[number]

export type InputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'children'> & {
    view?: InputView
    label?: string
    description?: string
    errorText?: string
    isError?: boolean
    isDisabled?: boolean
    placeholderOnFocus?: string
    iconLeft?: IconName
    iconRight?: IconName
    onIconLeftClick?: () => void
    onIconRightClick?: () => void
    iconLeftLabel?: string
    iconRightLabel?: string
    action?: ReactNode
    inputRef?: Ref<HTMLInputElement>
}

export type InputSkeletonProps = {
    label?: string
    placeholder?: string
    view?: InputView
    className?: string
}
