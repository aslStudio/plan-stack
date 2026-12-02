import { contextBridge, ipcRenderer } from 'electron'

import type {
    TodayChange,
    TodayCollection,
    TodaySnapshot
} from '../renderer/src/entities/today/model'

const desktopApi = {
    getToday: (): Promise<TodaySnapshot> => ipcRenderer.invoke('today:get'),
    changeToday: (change: TodayChange): Promise<TodaySnapshot> =>
        ipcRenderer.invoke('today:change', change),
    deleteToday: (collection: TodayCollection, id: string): Promise<TodaySnapshot> =>
        ipcRenderer.invoke('today:delete', collection, id),
    onTodayChanged: (listener: (snapshot: TodaySnapshot) => void): (() => void) => {
        const handler = (_event: Electron.IpcRendererEvent, snapshot: TodaySnapshot): void =>
            listener(snapshot)
        ipcRenderer.on('today:changed', handler)
        return () => ipcRenderer.removeListener('today:changed', handler)
    }
}

contextBridge.exposeInMainWorld('desktopApi', desktopApi)
