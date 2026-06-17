export type PaginationMeta = {
    page : number;
    size : number;
    currentElements: number;
    hasNext: boolean;
    hasPrevious: boolean
}

export type PaginationResult<T> = {
    content: T[];
    metaData: PaginationMeta
}