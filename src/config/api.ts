export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://app.site.ru/api',
  ENDPOINTS: {
    USER_DOCS: import.meta.env.VITE_API_USER_DOCS_ENDPOINT || 'user/docs',
  },
} as const

export const getApiUrl = (endpoint: string) => `${API_CONFIG.BASE_URL}/${endpoint}`
