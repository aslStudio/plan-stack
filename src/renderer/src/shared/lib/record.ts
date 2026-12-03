export type RecordBase = {
    id: string
    updatedAt: string
    deletedAt?: string
}

export function activeRecords<T extends RecordBase>(records: T[]): T[] {
    return records.filter((record) => !record.deletedAt)
}
