import type { IconName } from '@/shared/ui/Icon'

import type { ButtonProps } from '../Button/model'
import type { ButtonSize, ButtonView } from '../model'

export type ButtonIconProps = Omit<
    ButtonProps,
    'children' | 'iconLeft' | 'iconRight' | 'shortcut' | 'isIconOnly'
> & {
    icon: IconName
    'aria-label': string
}

export type ButtonIconSkeletonProps = {
    view?: ButtonView
    size?: ButtonSize
    isRound?: boolean
    className?: string
}
