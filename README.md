# Link Hub

Custom link-in-bio page. A self-hosted Linktree alternative.

## Features

- Clean, modern design with gradient background
- Profile picture + bio
- Animated link cards with descriptions
- Mobile-first responsive
- Easy to customize (edit page.tsx)
- Deploy on Vercel for free

## Customize

Edit `src/app/page.tsx`:
- `PROFILE` - your name, bio, avatar URL
- `LINKS` - your links with titles, descriptions, URLs, and colors

## Deploy

```bash
npm install
npm run build
vercel deploy
```

Point your domain (e.g., links.jeremypitault.com) to the Vercel deployment.
