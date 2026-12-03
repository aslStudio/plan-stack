import {
    QueryClient,
    QueryClientProvider,
    useMutation,
    useQuery,
    useQueryClient
} from '@tanstack/react-query'
import React, { useEffect } from 'react'

import {
    type LocalCollection,
    type LocalPatch,
    type LocalSnapshot,
    localRepository
} from '@/shared/api/local-store'
import type { RecordBase } from '@/shared/lib/record'

export const localQueryKey = ['local-data'] as const

export const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            staleTime: Infinity,
            refetchOnWindowFocus: false,
            retry: 1
        }
    }
})

export function useLocalSnapshotQuery() {
    return useQuery({
        queryKey: localQueryKey,
        queryFn: localRepository.read
    })
}

export function useLocalMutation<T extends RecordBase>(collection: LocalCollection) {
    const client = useQueryClient()

    return useMutation({
        mutationFn: (record: LocalPatch<T>) => localRepository.write({ collection, record }),
        onSuccess: (snapshot) => client.setQueryData(localQueryKey, snapshot)
    })
}

export function useLocalDeleteMutation(collection: LocalCollection) {
    const client = useQueryClient()

    return useMutation({
        mutationFn: (id: string) => localRepository.remove(collection, id),
        onSuccess: (snapshot) => client.setQueryData(localQueryKey, snapshot)
    })
}

type Props = React.PropsWithChildren

const LocalStoreEvents: React.FC = () => {
    const client = useQueryClient()

    useEffect(
        () =>
            localRepository.subscribe((snapshot: LocalSnapshot) => {
                client.setQueryData(localQueryKey, snapshot)
            }),
        [client]
    )

    return null
}

export const LocalDataProvider: React.FC<Props> = ({ children }) => (
    <QueryClientProvider client={queryClient}>
        <LocalStoreEvents />
        {children}
    </QueryClientProvider>
)
