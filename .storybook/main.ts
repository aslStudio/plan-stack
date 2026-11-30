import type { StorybookConfig } from '@storybook/react-vite'
import { fileURLToPath } from 'node:url'
import { mergeConfig } from 'vite'

const config: StorybookConfig = {
    stories: ['../src/renderer/src/**/*.stories.@(ts|tsx)'],
    framework: '@storybook/react-vite',
    viteFinal: async (viteConfig) =>
        mergeConfig(viteConfig, {
            resolve: {
                alias: {
                    '@': fileURLToPath(new URL('../src/renderer/src', import.meta.url))
                }
            }
        })
}

export default config
