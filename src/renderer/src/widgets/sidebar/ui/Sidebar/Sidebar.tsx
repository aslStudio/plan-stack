import clsx from 'clsx'
import React from 'react'
import { NavLink, useNavigate } from 'react-router'

import { useTodayContext } from '@/entities/today'

import { Dot } from '@/shared/ui/Dot'
import { Icon } from '@/shared/ui/Icon'
import { Input } from '@/shared/ui/Input'
import { TheText } from '@/shared/ui/TheText'
import { Button } from '@/shared/ui/buttons'

import styles from './Sidebar.module.scss'

export const Sidebar: React.FC = () => {
    const navigate = useNavigate()
    const {
        searchRef,
        search,
        setSearch,
        selectedGroup,
        setSelectedGroup,
        groups,
        dayTasks,
        backlog,
        snapshot,
        openEditor
    } = useTodayContext()

    return (
        <aside className={clsx(styles.panel, styles.sidebar)}>
            <div className={styles['traffic-space']} />
            <div className={styles.brand}>
                <span className={styles['brand-mark']}>
                    <i />
                    <i />
                    <i />
                </span>
                <TheText as="strong" size="body-strong">
                    PlanStack
                </TheText>
            </div>
            <Input
                className={styles['sidebar-search']}
                inputRef={searchRef}
                iconLeft="search"
                action={<kbd>⌘K</kbd>}
                placeholder="Поиск задач"
                aria-label="Поиск задач"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
            />
            <nav className={styles.navigation} aria-label="Разделы">
                <NavLink
                    to="/today"
                    className={({ isActive }) => clsx(isActive && styles['active-nav'])}
                    onClick={() => setSelectedGroup('')}
                >
                    <Icon name="today" size={17} />
                    <TheText>Сегодня</TheText>
                    <TheText as="small" size="caption" color="muted">
                        {dayTasks.length}
                    </TheText>
                </NavLink>
                <NavLink
                    to="/backlog"
                    className={({ isActive }) => clsx(isActive && styles['active-nav'])}
                >
                    <Icon name="backlog" size={17} />
                    <TheText>Бэклог</TheText>
                    <TheText as="small" size="caption" color="muted">
                        {backlog.length}
                    </TheText>
                </NavLink>
                <NavLink
                    to="/goals"
                    className={({ isActive }) => clsx(isActive && styles['active-nav'])}
                >
                    <Icon name="target" size={17} />
                    <TheText>Цели</TheText>
                </NavLink>
                <NavLink
                    to="/calendar"
                    className={({ isActive }) => clsx(isActive && styles['active-nav'])}
                >
                    <Icon name="calendar" size={17} />
                    <TheText>Календарь</TheText>
                </NavLink>
            </nav>
            <div className={styles['sidebar-heading']}>
                <TheText size="overline" color="muted">
                    ГРУППЫ
                </TheText>
                <Button
                    view="ghost"
                    size={28}
                    onClick={() => openEditor('group')}
                    aria-label="Добавить группу"
                >
                    <Icon name="plus" size={16} />
                </Button>
            </div>
            <div className={styles['group-list']}>
                {groups.map((group) => (
                    <button
                        key={group.id}
                        className={clsx(selectedGroup === group.id && styles['selected-group'])}
                        onClick={() => {
                            setSelectedGroup(selectedGroup === group.id ? '' : group.id)
                            navigate('/today')
                        }}
                    >
                        <Dot size={10} color={group.color} />
                        <TheText>{group.name}</TheText>
                        <TheText as="small" size="caption" color="muted">
                            {dayTasks.filter((task) => task.groupId === group.id).length}
                        </TheText>
                    </button>
                ))}
            </div>
            <div className={styles['sidebar-bottom']}>
                <TheText as="span" size="caption" className={styles.sync}>
                    <i className={clsx(snapshot?.syncStatus === 'synced' && styles.synced)} />
                    {snapshot?.syncStatus === 'synced'
                        ? 'iCloud синхронизирован'
                        : snapshot?.syncStatus === 'local'
                          ? 'Локальное хранение'
                          : 'iCloud не подключён'}
                </TheText>
            </div>
        </aside>
    )
}
