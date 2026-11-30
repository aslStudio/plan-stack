/// <reference types="vite/client" />

interface Window {
    desktopApi: {
        getAppVersion: () => Promise<string>
    }
}
