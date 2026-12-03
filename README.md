# City Pin Builders: public website

The public website for City Pin Builders Land & Home's (Dharmapuri, Tamil Nadu), built with Next.js.

```
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
```

## Content and the admin panel (no outside database)

The website and its admin panel are one Next.js app. The owner signs in at **`/admin`** to add properties, "Currently selling"
layouts, the home video, reviews and settings, and to read enquiries. Everything is stored by the site itself in one file
(`db.json`), and uploaded photos and videos are kept next to it. No Supabase or other database account is needed.

Set these **environment variables** on the server (copy `.env.local.example` to `.env.local` when working locally):

| Name | What |
|---|---|
| `ADMIN_EMAIL` | The owner's sign-in email for `/admin` (required) |
| `ADMIN_PASSWORD` | The owner's password. Choose a long one (required) |
| `DATA_DIR` | Folder where `db.json` and `uploads/` are kept. Default `./data`. **If your host replaces the project folder on every deploy, point this to a folder outside the project** (for example `/home/youruser/city-pin-data`) so nothing is lost |
| `INSTAGRAM_ACCESS_TOKEN` | Optional, see "Instagram reels" below |

The first time the site runs it starts with the starting content in `app/lib/seed.json`. After that, `DATA_DIR/db.json` is the
live data. **Back up `DATA_DIR`** now and then (it holds enquiries, reviews and uploads).

Customers can leave a review at `/review`; it stays hidden until the owner approves it in Admin -> Reviews.

## Where things are

| Path | What |
|---|---|
| `app/page.js` | The home page, section by section |
| `app/components/` | One file per section (Hero, About, Services, Featured, ...) |
| `app/data.js` | Built-in text and fixed content |
| `app/components/SiteData.js` | Loads the live content for the public pages |
| `app/admin/` | The owner's admin panel (`/admin`) |
| `app/api/db`, `app/api/auth`, `app/api/upload`, `app/uploads/` | The site's own data, sign-in, upload and file routes |
| `app/lib/store.js`, `app/lib/seed.json` | Where data is saved, and the starting data |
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
