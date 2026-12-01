import type { ReactNode } from 'react'

import type { IconName } from '@/shared/ui/Icon'

import type { ButtonBaseProps, ButtonSize, ButtonView } from '../model'

export type ButtonProps = ButtonBaseProps & {
    children?: ReactNode
    iconLeft?: IconName
    iconRight?: IconName
    isIconOnly?: boolean
    isRound?: boolean
}

export type ButtonSkeletonProps = {
    view?: ButtonView
    size?: ButtonSize
    isWide?: boolean
    className?: string
}
