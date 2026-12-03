# City Pin Builders: public website

The public website for City Pin Builders Land & Home's (Dharmapuri, Tamil Nadu), built with Next.js.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Content and the admin site

The properties, reviews, numbers (years, plots sold, ...), phone number and address shown on the site come from a
**Supabase** database that is edited through a **separate admin website** (the `citypin-admin` project, on its own address).
The contact form also saves each enquiry there.

To connect this site to that database, copy `.env.local.example` to `.env.local` and paste in the two Supabase values
(the same project the admin site uses). The database tables and the setup steps are in the admin project's `README.md`
and `supabase/schema.sql`.

Without those two values, or if the database cannot be reached, the site shows the built-in content in `app/data.js`,
so it never appears empty.

## Where things are

| Path | What |
|---|---|
| `app/page.js` | The home page, section by section |
| `app/components/` | One file per section (Hero, About, Services, Featured, ...) |
| `app/data.js` | Built-in content, used when the database is not connected |
| `app/components/SiteData.js` | Loads the live content from Supabase |
| `app/privacy`, `app/terms` | Privacy Policy and Terms pages |
| `public/media/` | Photos and videos |

## Instagram reels in "Watch Our Videos"

The Videos section is not edited in the admin panel. It reads the newest reels from the business's own Instagram account
(`app/api/instagram/route.js`, Instagram's official API, refreshed about once an hour). Until it is connected, the site shows
the built-in reels from `app/data.js`.

To connect it (the account owner does this once):

1. The Instagram account must be a **Business** or **Creator** account (Instagram app -> Settings -> Account type).
2. In Meta for Developers (developers.facebook.com) create an app, add the **Instagram API with Instagram login** product,
   add the Instagram account as a tester and generate an **access token**.
3. Put the token in the hosting environment (and `.env.local` when running locally) as `INSTAGRAM_ACCESS_TOKEN`.
   Never commit it. Long-lived tokens last 60 days and can be refreshed from the same Meta page.
