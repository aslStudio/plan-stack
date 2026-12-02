import '@fontsource-variable/inter/wght.css'
import type { Preview } from '@storybook/react-vite'
import React from 'react'

import '@/app/styles/global.scss'

import { type TodayRepository, createEmptyTodayData } from '@/entities/today/model'

import { SpriteInjector } from '@/shared/ui/SpriteInjector'

const todayData = createEmptyTodayData()

;(
    window as unknown as Window & {
        desktopApi: {
            getToday: TodayRepository['read']
            changeToday: TodayRepository['write']
            deleteToday: TodayRepository['remove']
            onTodayChanged: TodayRepository['subscribe']
        }
    }
).desktopApi = {
    getToday: async () => ({ data: todayData, syncStatus: 'local' }),
    changeToday: async ({ collection, record }) => {
        const records = todayData[collection] as unknown as Array<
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
        return { data: structuredClone(todayData), syncStatus: 'local' }
    },
    deleteToday: async () => ({ data: todayData, syncStatus: 'local' }),
    onTodayChanged: () => () => {}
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
