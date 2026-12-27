# Mongolia Adventure Travel

Modern English-language Mongolia travel website built with **Next.js + TypeScript + Tailwind CSS**.

## Run locally

Requirements:
- Node.js 18.18+ (Node 20 recommended)
- npm

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production

```bash
npm run build
npm start
```

## Supabase and admin

1. Copy `.env.example` to `.env.local`.
2. In Supabase, run [`supabase/schema.sql`](./supabase/schema.sql) in the SQL Editor. Re-running it migrates tour highlights, included/excluded items, and route stops from categories to each tour, then removes those fields from categories.
3. Set `NEXT_PUBLIC_SUPABASE_ANON_KEY` to the project's **publishable key** (`sb_publishable_...`) or legacy public `anon` key. Never put a `sb_secret_...` or service-role key in a `NEXT_PUBLIC_` variable.
4. In Cloudinary, find the cloud name, API key, and API secret under **Settings → API Keys**. Set `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_API_SECRET` in `.env.local`. Keep the API secret server-only; do not prefix it with `NEXT_PUBLIC_`.
5. Create an administrator in Supabase Authentication, then run the commented `admin_users` insert at the end of `supabase/schema.sql`, using that user's email.
6. Restart the Next.js server and open `/admin/login`.

The admin has separate managers for tour categories, tours, experiences, page text, and incoming inquiries. Editable image fields (category backgrounds, tour covers and route stops, experience cards, and page hero/story images) upload directly to Cloudinary with a short-lived signature issued only to authenticated administrators; image URLs are saved in Supabase. Configure all three Cloudinary variables before uploading. Existing bundled `/images/...` files remain as the initial sample content until replaced in the admin. Public pages read published tour and experience rows from Supabase; when Supabase is not configured, they keep using the built-in sample content. The contact forms save inquiries to the `inquiries` table.

The `site_content` keys currently used by pages are `home.hero.eyebrow`, `home.hero.title`, `home.hero.description`, `home.hero.image`, `home.contact.title`, `home.contact.description`, `about.hero.title`, `about.hero.description`, `about.hero.image`, `about.story.title`, `about.story.description`, `about.story.image`, `experiences.hero.title`, `experiences.hero.description`, `experiences.hero.image`, `experiences.section.title`, `experiences.section.description`, and `tours.hero.image`. Edit an image key in Page content to upload a replacement to Cloudinary.

**Credential safety:** if a Supabase `sb_secret_...` key was shared or entered in `NEXT_PUBLIC_SUPABASE_ANON_KEY`, rotate/revoke it in the Supabase dashboard. The app deliberately refuses to use a secret key in this public variable; use only the publishable/public anon key.

## Images

All site imagery is local and loaded from:

```text
public/images/
```

The section background and tour-card filenames are referenced directly in `app/page.tsx`, so you can replace any JPG with your own photo without changing the layout.

## Main sections

- Adventure & Expeditions
- Nomadic Experiences
- Gobi Desert Tours
- Luxury & Wellness
- Naadam Festival Tours
- Short Tours

The category sections are intentionally taller than the reference so each destination and tour card has more breathing room.
