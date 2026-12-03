import { BrowserWindow, app } from 'electron'
import { randomUUID } from 'node:crypto'
import { promises as fs } from 'node:fs'
import { join } from 'node:path'

import { type TaskGroup, normalizeGroupColor } from '../renderer/src/entities/group/model'
import {
    type LocalChange,
    type LocalCollection,
    type LocalData,
    type LocalSnapshot,
    type SyncStatus,
    createEmptyLocalData
} from '../renderer/src/shared/api/local-store/model'
import { type RecordBase } from '../renderer/src/shared/lib/record'

const collections: LocalCollection[] = [
    'groups',
    'goals',
    'tasks',
    'habits',
    'habitCompletions',
    'calendarBlocks',
    'preferences'
]

const localFile = (): string => join(app.getPath('userData'), 'today-v1.json')

let data = createEmptyLocalData()
let syncStatus: SyncStatus = process.platform === 'darwin' ? 'unavailable' : 'local'
let writeQueue = Promise.resolve()

function isRecord(value: unknown): value is RecordBase {
    return (
        typeof value === 'object' &&
        value !== null &&
        typeof (value as RecordBase).id === 'string' &&
        typeof (value as RecordBase).updatedAt === 'string'
    )
}

function parseData(value: unknown): LocalData {
    if (typeof value !== 'object' || value === null || (value as LocalData).schemaVersion !== 1) {
        throw new Error('Unsupported local data format')
    }

    const source = value as LocalData
    const result = createEmptyLocalData()

    for (const collection of collections) {
        const records = source[collection]
        if (!Array.isArray(records) || !records.every(isRecord)) {
            throw new Error(`Invalid local collection: ${collection}`)
        }
        ;(result[collection] as RecordBase[]) = records
    }

    result.groups = (result.groups as TaskGroup[]).map((group) => ({
        ...group,
        color: normalizeGroupColor(group.color)
    }))

    return result
}

function emit(): void {
    const snapshot = getLocalSnapshot()
    for (const window of BrowserWindow.getAllWindows()) {
        window.webContents.send('local:changed', snapshot)
    }
}

async function save(): Promise<void> {
    const file = localFile()
    const temporaryFile = `${file}.${randomUUID()}.tmp`
    await fs.mkdir(app.getPath('userData'), { recursive: true })
    await fs.writeFile(temporaryFile, JSON.stringify(data), 'utf8')
    await fs.rename(temporaryFile, file)
}

export async function initializeLocalStore(): Promise<void> {
    try {
        data = parseData(JSON.parse(await fs.readFile(localFile(), 'utf8')))
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw error
    }
}

export function getLocalSnapshot(): LocalSnapshot {
    return { data: structuredClone(data), syncStatus }
}

export function setLocalSyncStatus(status: SyncStatus): void {
    syncStatus = status
    emit()
}

export function mergeLocalData(remote: LocalData): Promise<LocalSnapshot> {
    writeQueue = writeQueue
        .catch(() => undefined)
        .then(async () => {
            const incoming = parseData(remote)
            const previous = structuredClone(data)
            let changed = false

            for (const collection of collections) {
                const localRecords = data[collection] as RecordBase[]
                const remoteRecords = incoming[collection] as RecordBase[]
                const byId = new Map(localRecords.map((record) => [record.id, record]))

                for (const record of remoteRecords) {
                    const current = byId.get(record.id)
                    if (!current || record.updatedAt > current.updatedAt) {
                        byId.set(record.id, record)
                        changed = true
                    }
                }

                ;(data[collection] as RecordBase[]) = [...byId.values()]
            }

            if (changed) {
                try {
                    await save()
                    emit()
                } catch (error) {
                    data = previous
                    throw error
                }
            }
        })

    return writeQueue.then(getLocalSnapshot)
}

export function changeLocalRecord(change: LocalChange): Promise<LocalSnapshot> {
    writeQueue = writeQueue
        .catch(() => undefined)
        .then(async () => {
            const { collection, record } = change
            if (
                !collections.includes(collection) ||
                !isRecord({ ...record, updatedAt: new Date().toISOString() })
            ) {
                throw new Error('Invalid local change')
            }

            const previous = structuredClone(data)
            const records = data[collection] as RecordBase[]
            const index = records.findIndex((item) => item.id === record.id)
            const now = new Date().toISOString()
            const next = { ...(index >= 0 ? records[index] : {}), ...record, updatedAt: now }

            if (index >= 0) records[index] = next
            else records.push(next)

            try {
                await save()
                emit()
            } catch (error) {
                data = previous
                throw error
            }
        })

    return writeQueue.then(getLocalSnapshot)
}

export function deleteLocalRecord(collection: LocalCollection, id: string): Promise<LocalSnapshot> {
    writeQueue = writeQueue
        .catch(() => undefined)
        .then(async () => {
            if (!collections.includes(collection)) throw new Error('Invalid local collection')

            const record = (data[collection] as RecordBase[]).find((item) => item.id === id)
            if (!record) return

            const previous = structuredClone(data)
            record.deletedAt = new Date().toISOString()
            record.updatedAt = record.deletedAt
            try {
                await save()
                emit()
            } catch (error) {
                data = previous
                throw error
            }
        })

    return writeQueue.then(getLocalSnapshot)
}
