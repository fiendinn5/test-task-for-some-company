import { apiClient, ApiError } from './api'
import { API_CONFIG } from '@/config/api'
import type { Document, DocumentsResponse } from '@/types/document'

export async function getDocuments(query?: string): Promise<DocumentsResponse> {
  try {
    const searchParams: Record<string, string> = {}
    
    if (query) {
      searchParams.search = query
    }

    const documents = await apiClient.get<Document[]>(API_CONFIG.ENDPOINTS.USER_DOCS, searchParams)
    
    return {
      success: true,
      documents
    }
  } catch (error) {
    return {
      success: false,
      error: error instanceof ApiError ? error.message : 'Неизвестная ошибка'
    }
  }
}
