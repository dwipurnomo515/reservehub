/// <reference types="vite/client" />

interface ViteTypeOptions {
  // Make unknown import.meta.env keys a type error (catches typos)
  strictImportMetaEnv: unknown
}

interface ImportMetaEnv {
  readonly VITE_API_URL: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}