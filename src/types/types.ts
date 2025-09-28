export interface NoteType {
    userId: number,
    id: number,
    title: string,
    body: string
}

export interface FolderType {
    id: string
    notes: NoteType[]
    name: string
}

export interface LabelType {
    id: string
    name: string
    notes: NoteType[]
}