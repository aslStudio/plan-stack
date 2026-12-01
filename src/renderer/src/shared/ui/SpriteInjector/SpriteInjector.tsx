import React from 'react'

import sprite from '../../assets/icons/sprite/sprite.svg?raw'

export const SpriteInjector: React.FC = () => (
    <div aria-hidden="true" dangerouslySetInnerHTML={{ __html: sprite }} />
)
