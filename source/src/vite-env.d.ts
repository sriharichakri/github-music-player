/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GITHUB_USERNAME?: string
  readonly VITE_MUSIC_REPOSITORY?: string
  readonly VITE_MUSIC_BRANCH?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

