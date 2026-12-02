import { useEffect, useState } from 'react'

import type { TodayChange, TodaySnapshot } from './model'
import { todayRepository } from './repository'

export function useTodayData() {
    const [snapshot, setSnapshot] = useState<TodaySnapshot | null>(null)
    const [loadError, setLoadError] = useState('')

    useEffect(() => {
        const unsubscribe = todayRepository.subscribe(setSnapshot)
        void todayRepository
            .read()
            .then(setSnapshot)
            .catch(() => setLoadError('Не удалось загрузить данные'))
        return unsubscribe
    }, [])

    async function write(change: TodayChange): Promise<TodaySnapshot> {
        const next = await todayRepository.write(change)
        setSnapshot(next)
        return next
    }

    return { snapshot, loadError, write }
}
