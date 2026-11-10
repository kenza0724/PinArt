export interface Gallery{
    id: string
    ownerId?: number
    name: string
    description: string
    artworkCount: number
    artworkIds: string[]
}