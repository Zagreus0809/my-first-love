# My First Love 💌

A mobile-friendly digital love letter and memory scrapbook built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion. The site includes an envelope opening, editable love letter, combined story timeline with photos, and a days counter.

## Run locally

1. Install Node.js 20.9 or newer.
2. Extract the project and open the `my-first-love` folder.
3. Run `npm install`, then `npm run dev`.
4. Open `http://localhost:3000`.

## Edit the website

Visit `/admin` on your deployed website to edit the recipient and sender names, introduction, letter, visible headings, story chapters, photos, and counter start date. The editor loads content from `public/content/site-content.json`.

To publish, enter the private editor password and tap **Publish changes**. The server saves the updated JSON and uploaded photos to the GitHub repository. A successful commit triggers a new Vercel deployment.

Photo uploads accept JPG, PNG, WEBP, and GIF. Keep each image under 3 MB.

## Required Vercel environment variables

Add these under **Project → Settings → Environment Variables** for the Production environment:

- `GITHUB_OWNER` = `Zagreus0809`
- `GITHUB_REPO` = `my-first-love`
- `GITHUB_TOKEN` = a GitHub fine-grained personal access token restricted to this repository with **Contents: Read and write** permission
- `ADMIN_PASSWORD` = a strong password you create and keep private

Never put the GitHub token in browser code or share it with anyone. After adding or changing environment variables, redeploy the Vercel project.

## Deployment notes

This project uses the Next.js server runtime because the editor publishes through `/api/publish`. Do not set `output: "export"` and do not set a static Output Directory in Vercel. Use the **Next.js** framework preset, build command `npm run build`, and the default output directory.

The public website is view-only. The `/admin` page is not hidden behind a login screen, but publishing requires the `ADMIN_PASSWORD`. Keep the editor URL and password private. Anyone with the public website URL can view the site.
