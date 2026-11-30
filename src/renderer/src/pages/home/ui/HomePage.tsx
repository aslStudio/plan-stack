import React, { useEffect, useState } from 'react'

import { getAppVersion } from '@/shared/api/desktop'

import styles from './HomePage.module.scss'

type VersionState = { status: 'loading' } | { status: 'ready'; value: string } | { status: 'error' }

export const HomePage: React.FC = () => {
    const [version, setVersion] = useState<VersionState>({ status: 'loading' })

    useEffect(() => {
        let active = true

        getAppVersion()
            .then((value) => {
                if (active) setVersion({ status: 'ready', value })
            })
            .catch(() => {
                if (active) setVersion({ status: 'error' })
            })

        return () => {
            active = false
        }
    }, [])

    return (
        <main className={styles.page}>
            <div className={styles.wordmark}>Planstask</div>
            <section className={styles.content} aria-labelledby="page-title">
                <p className={styles.eyebrow}>Рабочая область</p>
                <h1 id="page-title">Проект готов к разработке.</h1>
                <p className={styles.description}>
                    Основа настольного приложения настроена. Новые экраны и функции можно добавлять
                    по мере развития продукта.
                </p>
                <div className={styles.stack} aria-label="Технологии проекта">
                    <span>Electron</span>
                    <span>React</span>
                    <span>TypeScript</span>
                    <span>SCSS Modules</span>
                    <span>FSD</span>
                </div>
            </section>
            <footer className={styles.footer} aria-live="polite">
                {version.status === 'loading' && 'Загрузка версии приложения…'}
                {version.status === 'ready' && `Версия ${version.value}`}
                {version.status === 'error' && 'Не удалось получить версию приложения'}
            </footer>
        </main>
    )
}
