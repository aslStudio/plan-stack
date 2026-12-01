import '@fontsource-variable/inter/wght.css'
import type { Preview } from '@storybook/react-vite'
import React from 'react'

import '@/app/styles/global.scss'

import { SpriteInjector } from '@/shared/ui/SpriteInjector'

window.desktopApi = {
    getAppVersion: async () => 'Storybook'
}

const preview: Preview = {
    globalTypes: {
        theme: {
            description: 'Цветовая тема',
            toolbar: {
                title: 'Тема',
                icon: 'paintbrush',
                items: [
                    { value: 'light', title: 'Светлая' },
                    { value: 'dark', title: 'Тёмная' }
                ],
                dynamicTitle: true
            }
        },
        accentColor: {
            description: 'Акцентный цвет',
            toolbar: {
                title: 'Акцент',
                icon: 'circlehollow',
                items: [
                    { value: 'violet', title: 'Фиолетовый' },
                    { value: 'blue', title: 'Синий' },
                    { value: 'orange', title: 'Оранжевый' },
                    { value: 'green', title: 'Зелёный' },
                    { value: 'mono', title: 'Монохромный' }
                ],
                dynamicTitle: true
            }
        }
    },
    initialGlobals: {
        theme: 'light',
        accentColor: 'violet'
    },
    decorators: [
        (Story, context) => {
            document.documentElement.dataset.theme = context.globals.theme as string
            document.documentElement.dataset.accent = context.globals.accentColor as string
            return (
                <>
                    <SpriteInjector />
                    <Story />
                </>
            )
        }
    ]
}

export default preview
