import type { ButtonHTMLAttributes } from 'react'

export type SwitchProps = Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'onChange' | 'role' | 'aria-checked'
> & {
    checked: boolean
    onChange: (checked: boolean) => void
    'aria-label': string
}
