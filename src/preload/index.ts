import { contextBridge, ipcRenderer } from 'electron'

const desktopApi = {
    getAppVersion: (): Promise<string> => ipcRenderer.invoke('app:get-version')
}

contextBridge.exposeInMainWorld('desktopApi', desktopApi)
