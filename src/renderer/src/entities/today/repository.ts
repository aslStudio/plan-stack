import type { TodayRepository } from './model'

type DesktopBridge = {
    getToday: TodayRepository['read']
    changeToday: TodayRepository['write']
    deleteToday: TodayRepository['remove']
    onTodayChanged: TodayRepository['subscribe']
}

const desktop = (): DesktopBridge =>
    (window as unknown as Window & { desktopApi: DesktopBridge }).desktopApi

export const todayRepository: TodayRepository = {
    read: () => desktop().getToday(),
    write: (change) => desktop().changeToday(change),
    remove: (collection, id) => desktop().deleteToday(collection, id),
    subscribe: (listener) => desktop().onTodayChanged(listener)
}
