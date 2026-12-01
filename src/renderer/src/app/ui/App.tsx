import '@fontsource-variable/inter/wght.css'
import React from 'react'

import { HomePage } from '@/pages/home'

import { SpriteInjector } from '@/shared/ui/SpriteInjector'

import '../styles/global.scss'

export const App: React.FC = () => (
    <>
        <SpriteInjector />
        <HomePage />
    </>
)
