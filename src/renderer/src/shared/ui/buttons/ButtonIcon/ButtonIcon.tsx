import React from 'react'

import { Button } from '../Button'

import type { ButtonIconProps } from './model'

export const ButtonIcon: React.FC<ButtonIconProps> = ({ icon, ...props }) => (
    <Button {...props} iconLeft={icon} isIconOnly />
)
