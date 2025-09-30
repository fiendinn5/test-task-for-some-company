import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getDocuments } from '@/services/index'
import type { Document, DocumentsResponse } from '@/types/index'

export const useDocumentsStore = defineStore('documents', () => {
  const documents = ref<Document[]>([])
  const selectedDocument = ref<Document | null>(null)
  const loading = ref(false)
  const error = ref(false)
  const errorMessage = ref('')
  const lastQuery = ref('')

  const hasError = computed(() => error.value)
  const isLoading = computed(() => loading.value)
  const hasSelectedDocument = computed(() => selectedDocument.value !== null)

  async function searchDocuments(query: string): Promise<void> {
    loading.value = true
    error.value = false
    errorMessage.value = ''
    lastQuery.value = query

    try {
      const result: DocumentsResponse = await getDocuments(query)

      if (result.success && result.documents) {
        documents.value = result.documents
        error.value = false
      } else {
        documents.value = []
        error.value = true
        errorMessage.value = result.error || 'Произошла ошибка при загрузке документов'
      }
    } catch (err) {
      documents.value = []
      error.value = true
      errorMessage.value = 'Произошла неожиданная ошибка'
      console.error('Search error:', err)
    } finally {
      loading.value = false
    }
  }

  function clearResults(): void {
    documents.value = []
    error.value = false
    errorMessage.value = ''
    lastQuery.value = ''
  }

  function clearError(): void {
    error.value = false
    errorMessage.value = ''
  }

  function selectDocument(document: Document): void {
    selectedDocument.value = document
  }

  function clearSelectedDocument(): void {
    selectedDocument.value = null
  }

  return {
    documents,
    selectedDocument,
    loading,
    error,
    errorMessage,
    lastQuery,

    hasError,
    isLoading,
    hasSelectedDocument,

    searchDocuments,
    clearResults,
    clearError,
    selectDocument,
    clearSelectedDocument,
  }
})
