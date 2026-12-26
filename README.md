# NEXUS

React + Vite website with Supabase authentication, dashboard and contact form.

## Run locally
1. Copy `.env.example` to `.env.local` and fill in the Supabase project URL and publishable key. Never use a secret or service_role key.
2. `npm install`
3. `npm run dev`

## Deploy on Vercel
Import the GitHub repository (framework: Vite), add the two variables above, deploy.
Then in Supabase, Authentication → URL Configuration: set the site URL and add `/dashboard` and `/reset-password` as redirect URLs.

`supabase/migrations` records the SQL already applied to the `nexus` project. Do not run it again.

## Demo apps
`/projects/taskflow`, `/projects/moneytrack`, `/projects/cinescope` (code in `src/demos`). They store data in the browser only, not in Supabase.
