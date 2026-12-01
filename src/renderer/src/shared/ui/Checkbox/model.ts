import type { InputHTMLAttributes } from 'react'

export const checkboxSizes = [16, 18, 20] as const

export type CheckboxSize = (typeof checkboxSizes)[number]

export type CheckboxProps = Omit<
    InputHTMLAttributes<HTMLInputElement>,
    'checked' | 'onChange' | 'size' | 'type' | 'children'
> & {
    checked: boolean
    onChange: (checked: boolean) => void
    size?: CheckboxSize
    isIndeterminate?: boolean
}
