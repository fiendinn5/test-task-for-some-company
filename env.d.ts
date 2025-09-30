interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_API_USER_DOCS_ENDPOINT: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
