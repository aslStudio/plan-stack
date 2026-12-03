import '@fontsource-variable/inter/wght.css'
import type { Preview } from '@storybook/react-vite'
import React from 'react'

import '@/app/styles/global.scss'

import { type LocalRepository, createEmptyLocalData } from '@/shared/api/local-store'
import { SpriteInjector } from '@/shared/ui/SpriteInjector'

const localData = createEmptyLocalData()

;(
    window as unknown as Window & {
        desktopApi: {
            getLocalData: LocalRepository['read']
            changeLocalData: LocalRepository['write']
            deleteLocalData: LocalRepository['remove']
            onLocalChanged: LocalRepository['subscribe']
        }
    }
).desktopApi = {
    getLocalData: async () => ({ data: localData, syncStatus: 'local' }),
    changeLocalData: async ({ collection, record }) => {
        const records = localData[collection] as unknown as Array<
            Record<string, unknown> & { id: string }
        >
        const index = records.findIndex((item) => item.id === record.id)
        const next = {
            ...(index >= 0 ? records[index] : {}),
            ...record,
            updatedAt: new Date().toISOString()
        }
        if (index >= 0) records[index] = next
        else records.push(next)
        return { data: structuredClone(localData), syncStatus: 'local' }
    },
    deleteLocalData: async () => ({ data: localData, syncStatus: 'local' }),
    onLocalChanged: () => () => {}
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
