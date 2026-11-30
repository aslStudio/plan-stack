export function getAppVersion(): Promise<string> {
    return window.desktopApi.getAppVersion()
}
