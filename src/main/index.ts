import { BrowserWindow, app, ipcMain, shell } from 'electron'
import { join } from 'node:path'

import {
    changeLocalRecord,
    deleteLocalRecord,
    getLocalSnapshot,
    initializeLocalStore
} from './local-store'

function createWindow(): void {
    const window = new BrowserWindow({
        width: 1440,
        height: 900,
        minWidth: 720,
        minHeight: 520,
        titleBarStyle: process.platform === 'darwin' ? 'hiddenInset' : 'default',
        webPreferences: {
            preload: join(__dirname, '../preload/index.js'),
            sandbox: true,
            contextIsolation: true,
            nodeIntegration: false
        }
    })

    window.webContents.setWindowOpenHandler(({ url }) => {
        if (url.startsWith('https://')) void shell.openExternal(url)
        return { action: 'deny' }
    })

    if (process.env.ELECTRON_RENDERER_URL) {
        void window.loadURL(process.env.ELECTRON_RENDERER_URL)
    } else {
        void window.loadFile(join(__dirname, '../renderer/index.html'))
    }
}

app.whenReady().then(async () => {
    await initializeLocalStore()
    ipcMain.handle('local:get', getLocalSnapshot)
    ipcMain.handle('local:change', (_event, change) => changeLocalRecord(change))
    ipcMain.handle('local:delete', (_event, collection, id) => deleteLocalRecord(collection, id))
    createWindow()

    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
})

app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})
