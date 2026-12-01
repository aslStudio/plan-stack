import type { SVGProps } from 'react'

import type { Color } from '@/shared/styles/color'

import { iconNames } from '../../assets/icons/sprite/types'

export type IconName = (typeof iconNames)[number]

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'color' | 'name'> & {
    name: IconName
    size?: number
    color?: Color
}
