export interface Document {
  id: number
  name: string
  description: string
  image: string | null
}

export interface DocumentsResponse {
  success: boolean
  error?: string
  documents?: Document[]
}
