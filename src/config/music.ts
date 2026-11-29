const GITHUB_SEGMENT = /^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/
const BRANCH_SEGMENT = new RegExp('^(?!.*(?:^|/)\\.\\.?($|/))[A-Za-z0-9][A-Za-z0-9._/-]*$')

export type MusicRepositoryConfig = Readonly<{
  owner: string
  repository: string
  branch: string
}>

const defaults: MusicRepositoryConfig = {
  owner: 'sriharichakri',
  repository: 'music-library',
  branch: 'main',
}

function configuredValue(value: string | undefined, fallback: string): string {
  return value?.trim() || fallback
}

export function validateMusicRepositoryConfig(config: MusicRepositoryConfig): string[] {
  const errors: string[] = []
  if (!GITHUB_SEGMENT.test(config.owner)) errors.push('GitHub username is invalid.')
  if (!GITHUB_SEGMENT.test(config.repository)) errors.push('Music repository name is invalid.')
  if (!BRANCH_SEGMENT.test(config.branch)) errors.push('Music branch name is invalid.')
  return errors
}

export const musicRepository: MusicRepositoryConfig = Object.freeze({
  owner: configuredValue(import.meta.env.VITE_GITHUB_USERNAME, defaults.owner),
  repository: configuredValue(import.meta.env.VITE_MUSIC_REPOSITORY, defaults.repository),
  branch: configuredValue(import.meta.env.VITE_MUSIC_BRANCH, defaults.branch),
})

export const musicRepositoryErrors = validateMusicRepositoryConfig(musicRepository)

export function assertMusicRepositoryConfig(): void {
  if (musicRepositoryErrors.length > 0) {
    throw new Error(`Invalid music repository configuration: ${musicRepositoryErrors.join(' ')}`)
  }
}

