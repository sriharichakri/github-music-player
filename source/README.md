# GitHub Music Player

A Spotify-inspired progressive web app shell for a personal music player hosted at GitHub Pages. Phase 1 deliberately contains no audio streaming or catalogue requests; it establishes the typed configuration, UI, routing, build, and deployment foundation for later phases.

## Project configuration

| Setting | Value |
| --- | --- |
| GitHub account | `sriharichakri` |
| Application repository | `github-music-player` |
| GitHub Pages base path | `/github-music-player/` |
| Music repository | `sriharichakri/music-library` |
| Music branch | `main` |

Repository values are defined in `src/config/music.ts`. They can be overridden at build time using the `VITE_GITHUB_USERNAME`, `VITE_MUSIC_REPOSITORY`, and `VITE_MUSIC_BRANCH` environment variables. Values are checked at application startup, so invalid configuration fails clearly instead of silently targeting an incorrect repository.

## Local setup

Requires Node.js 22 (or a current supported Node LTS) and npm.

```powershell
git clone https://github.com/sriharichakri/github-music-player.git
cd github-music-player
copy .env.example .env.local
npm install
npm run dev
```

Open the URL printed by Vite (normally `http://localhost:5173/github-music-player/`). The app base path is intentional and matches GitHub Pages.

To verify the production package locally:

```powershell
npm run build
npm run preview
```

## Publish to GitHub Pages

1. Create the public repository `sriharichakri/github-music-player` on GitHub, then push this project’s `main` branch:

   ```powershell
   git init
   git add .
   git commit -m "Create Phase 1 music player foundation"
   git branch -M main
   git remote add origin https://github.com/sriharichakri/github-music-player.git
   git push -u origin main
   ```

2. In GitHub, open **Settings → Pages** for `github-music-player` and set **Build and deployment → Source** to **GitHub Actions**.
3. Open the **Actions** tab and allow the **Deploy GitHub Pages** workflow to complete. Later pushes to `main` deploy automatically.
4. Visit `https://sriharichakri.github.io/github-music-player/`.

The workflow uses `npm ci`, so commit the generated `package-lock.json` along with source changes. `public/404.html` preserves direct links to client-side routes on GitHub Pages.

## Included in Phase 1

- React 19, TypeScript, Vite, Tailwind CSS v4, Lucide icons, and React Router.
- Spotify-inspired responsive dark application shell: sidebar, mobile navigation, page header, cards, and fixed player placeholder.
- Routes for Home, Search, Library, Playlists, and a not-found screen.
- A typed, validated configuration module for the separate music repository.
- GitHub Pages workflow and correct `/github-music-player/` base path.

## Deferred to later phases

Music catalogue fetching, GitHub API authentication, playback/streaming, persistent playlists, search behavior, background playback, album-art loading, and offline/PWA caching.
