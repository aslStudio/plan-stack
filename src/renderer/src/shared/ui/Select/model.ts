import type { Color } from '@/shared/styles/color'

export type SelectValue = string | number

export type SelectGroupColor = Extract<Color, `group-${string}`>

export type SelectOption = {
    id: SelectValue
    text: string
    displayValue?: string
    color?: SelectGroupColor
    count?: number
}

export type SelectProps = {
    data: SelectOption[]
    value: SelectValue | null
    onChange: (value: SelectValue | null) => void
    onCreate?: (name: string, color: SelectGroupColor) => SelectValue | Promise<SelectValue>
    label?: string
    description?: string
    errorText?: string
    isError?: boolean
    isDisabled?: boolean
    placeholder?: string
    searchPlaceholder?: string
    listLabel?: string
    className?: string
}

export const selectGroupColors: SelectGroupColor[] = [
    'group-work',
    'group-study',
    'group-health',
    'group-home',
    'group-teal',
    'group-orange',
    'group-sky',
    'group-purple',
    'group-slate'
]
