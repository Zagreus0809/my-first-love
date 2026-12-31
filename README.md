# My First Love 💌

A static, mobile-friendly digital love-letter and memory scrapbook built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Run locally

1. Install Node.js 20.9+.
2. Extract this project and open the folder in VS Code.
3. In the terminal, run:

```bash
npm install
npm run dev
```

4. Open http://localhost:3000.

## Personalize the website

Most editable text, dates, memories, and gallery entries are in:

`src/data/memories.ts`

Change:
- `recipientName` and `senderName`
- `relationshipStartDate` (use `YYYY-MM-DD`; this powers the days counter)
- `letterParagraphs`
- `timeline`
- `gallery`
- `surpriseMessage`

### Add your photos

1. Put your photos in `public/images/`.
2. Update the `src` fields in `src/data/memories.ts`, for example:
   `src: "/images/first-date.jpg"`
3. Use JPG, PNG, or WebP. Keep image files reasonably compressed for quick mobile loading.

The included gallery uses clearly labeled placeholder images from Unsplash. Replace these with your own photos before sharing the site.

### Add background music

Browsers generally block autoplay. The music starts only after she presses the music button.

1. Add a music file you have permission to use to `public/music/our-song.mp3`.
2. In `src/data/memories.ts`, set `musicSrc: "/music/our-song.mp3"`.
3. If you do not add a track, the music button displays a reminder instead of trying to play a missing file.

## Deploy to GitHub + Vercel

1. Create a GitHub repository.
2. Upload/push the contents of this folder to the repository.
3. In Vercel, choose **Add New → Project**, import your GitHub repository, and deploy.
4. Vercel detects Next.js automatically. The project uses `output: "export"` so the production build creates a static `out/` folder.
5. After deploying, open the Vercel URL on your phone to test it.

You can also build locally with `npm run build`; the static website will be generated in `out/`.

## Notes

- No database, login, or backend is required.
- The hidden surprise opens when the visitor taps the sealed-letter button near the bottom.
- The date counter uses the browser's local date. Update the start date to the day you want to count from.
- This is a private-by-link website, not password-protected. Anyone with the URL can view it. Avoid adding sensitive private information.

## Private editor and publishing setup

The editor is available at `/admin`. It can edit all visible text, add/remove/reorder story entries, and upload a photo for each story. Publishing commits `public/content/site-content.json` and uploaded images to GitHub; Vercel deploys the update.

In Vercel, open **Project → Settings → Environment Variables** and add these variables for Production (and Preview if desired):

- `GITHUB_OWNER` = `Zagreus0809`
- `GITHUB_REPO` = `my-first-love`
- `GITHUB_TOKEN` = a GitHub fine-grained personal access token for this repository, with **Contents: Read and write** permission
- `ADMIN_PASSWORD` = a strong, private password you create for the editor

Create the token in GitHub Settings → Developer settings → Personal access tokens → Fine-grained tokens. Restrict it to the `my-first-love` repository and grant only Contents read/write. Never put the token in browser code or share it with anyone.

After adding the variables, redeploy the Vercel project. Then visit `https://YOUR-VERCEL-DOMAIN/admin`. Keep that URL and password private. The editor requires the Vercel server runtime and therefore does not use static export.
