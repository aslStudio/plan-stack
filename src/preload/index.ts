import { contextBridge, ipcRenderer } from 'electron'

import type {
    LocalChange,
    LocalCollection,
    LocalSnapshot
} from '../renderer/src/shared/api/local-store/model'

const desktopApi = {
    getLocalData: (): Promise<LocalSnapshot> => ipcRenderer.invoke('local:get'),
    changeLocalData: (change: LocalChange): Promise<LocalSnapshot> =>
        ipcRenderer.invoke('local:change', change),
    deleteLocalData: (collection: LocalCollection, id: string): Promise<LocalSnapshot> =>
        ipcRenderer.invoke('local:delete', collection, id),
    onLocalChanged: (listener: (snapshot: LocalSnapshot) => void): (() => void) => {
        const handler = (_event: Electron.IpcRendererEvent, snapshot: LocalSnapshot): void =>
            listener(snapshot)
        ipcRenderer.on('local:changed', handler)
        return () => ipcRenderer.removeListener('local:changed', handler)
    }
}

contextBridge.exposeInMainWorld('desktopApi', desktopApi)
