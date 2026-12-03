import type { LocalRepository } from './model'

type DesktopBridge = {
    getLocalData: LocalRepository['read']
    changeLocalData: LocalRepository['write']
    deleteLocalData: LocalRepository['remove']
    onLocalChanged: LocalRepository['subscribe']
}

const desktop = (): DesktopBridge =>
    (window as unknown as Window & { desktopApi: DesktopBridge }).desktopApi

export const localRepository: LocalRepository = {
    read: () => desktop().getLocalData(),
    write: (change) => desktop().changeLocalData(change),
    remove: (collection, id) => desktop().deleteLocalData(collection, id),
    subscribe: (listener) => desktop().onLocalChanged(listener)
}
