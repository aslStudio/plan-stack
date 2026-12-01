import type { IconName } from '@/shared/ui/Icon'

export const segmentControlSizes = [32, 40] as const

export type SegmentControlSize = (typeof segmentControlSizes)[number]
export type SegmentControlValue = string | number

export type SegmentControlItem = {
    id: SegmentControlValue
    text: string
    iconLeft?: IconName
    iconRight?: IconName
    isDisabled?: boolean
}

export type SegmentControlProps = {
    value: SegmentControlValue
    setValue: (value: SegmentControlValue) => void
    data: SegmentControlItem[]
    'aria-label': string
    size?: SegmentControlSize
    isDisabled?: boolean
    className?: string
}
