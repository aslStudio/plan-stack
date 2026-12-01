import type { HTMLAttributes, ReactNode } from 'react'

export const buttonViews = ['primary', 'secondary', 'soft', 'ghost', 'danger'] as const
export const buttonSizes = [34, 28] as const

export type ButtonView = (typeof buttonViews)[number]
export type ButtonSize = (typeof buttonSizes)[number]

export type ButtonBaseProps = Omit<HTMLAttributes<HTMLElement>, 'color'> & {
    tag?: 'button' | 'a'
    href?: string
    target?: string
    rel?: string
    type?: 'button' | 'submit' | 'reset'
    view?: ButtonView
    size?: ButtonSize
    isLoading?: boolean
    isDisabled?: boolean
    isWide?: boolean
    shortcut?: ReactNode
}
