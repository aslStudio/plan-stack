import React, { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from '@/app'

import { initializeAppearance } from '@/shared/lib/appearance'

initializeAppearance()

const root = document.getElementById('root')

if (!root) throw new Error('Root element was not found')

createRoot(root).render(
    <StrictMode>
        <App />
    </StrictMode>
)
