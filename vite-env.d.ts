/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_URL: string
  readonly VITE_SEO_API?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}