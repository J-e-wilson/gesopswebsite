# GESOPS CMS — setup guide

The site's content for the Homepage Hero Banner, Homepage Carousel, Board,
Management Team, Service Providers, District Representatives, Past Trustees,
Annual Reports, Member Engagement Reports, News, and Forms is managed through
a `/admin` panel built into this same site, backed by a plain **PHP + MySQL**
API (`api/`) — the same stack cPanel hosting runs natively, no external
service required.

- **Local development**: XAMPP (Apache isn't used directly — PHP's own
  built-in server runs the API; XAMPP supplies MySQL and the `php`/`mysql`
  binaries).
- **Production**: cPanel's own MySQL database and Apache/PHP, no different
  from any other PHP site you'd deploy there.

## 1. One-time local setup

1. Start XAMPP's **MySQL** module (Apache isn't needed for local dev with
   this setup, but leaving it on is harmless).
2. Create the schema:
   ```bash
   "C:\xampp\mysql\bin\mysql.exe" -u root < sql/schema.sql
   ```
   Safe to re-run. Creates the `gesops_cms` database and all 13 tables
   (12 content tables + `admins`).
3. Load the real, verified starter content:
   ```bash
   npm run seed
   ```
   Safe to re-run — every insert is an upsert keyed on a stable natural key
   (name, title, slug, etc.), so this updates rather than duplicates rows.
4. Create your first admin login:
   ```bash
   "C:\xampp\php\php.exe" scripts/create-admin.php you@example.com "a-strong-password" "Your Name"
   ```
   Re-run with the same email to reset a forgotten password.

## 2. Running it

Two servers, in separate terminals:

```bash
npm run dev    # Vite, the React app — http://localhost:5173
npm run api    # PHP's built-in server, the API — http://localhost:8080
```

Vite proxies `/api/*` requests through to the PHP server (see
`vite.config.ts`), so the browser only ever talks to `localhost:5173` — no
CORS configuration needed, and it matches how production serves both from
one domain.

Visit `http://localhost:5173/admin` and log in with the account from step 4
above.

## 3. Deploying to cPanel

1. **Database**: cPanel → MySQL Databases → create a database and a user
   with all privileges on it (cPanel prefixes both with your account
   username, e.g. `gespen6_cms`). Import `sql/schema.sql` via phpMyAdmin
   (cPanel → phpMyAdmin → your new database → Import), or run it through
   phpMyAdmin's SQL tab.
2. **Config**: copy `api/config.local.example.php` to `api/config.local.php`
   on the server (upload it directly, or create it via cPanel's File
   Manager) and fill in the real database name/user/password from step 1.
   This file is gitignored — never commit real credentials.
3. **Upload**: put the built site's `dist/` contents at your domain's
   document root, and the whole `api/` folder alongside it (so it's reachable
   at `yourdomain.com/api/...`). Build first with `npm run build`.
4. **Seed + admin account**: if your hosting plan includes cPanel's
   **Terminal** feature, SSH in and run the same `npm run seed` /
   `create-admin.php` commands as local setup, pointing at the production
   database. Without Terminal access, run `sql/schema.sql` via phpMyAdmin's
   Import, then insert an admin row directly: phpMyAdmin can run
   `password_hash()`-equivalent hashing isn't available in raw SQL, so
   instead run `create-admin.php` once locally against a temporary
   `config.local.php` pointed at the *production* database credentials, then
   revert that file — this reuses the exact same script without needing
   shell access on the server.
5. Confirm `api/uploads/` is writable by the web server (usually already
   true for anything under your cPanel account) and that `.htaccess` files
   are respected (they are, by default, on virtually all cPanel/Apache
   hosting).

## Using the CMS

- Log in at `/admin`. The sidebar lists Hero Banner (a one-off settings page,
  not a list) plus 10 content areas (Service Providers splits into
  Categories and Companies, since companies belong to a category).
- Each list shows a live search box, page-size buttons, and up/down arrows to
  reorder how items appear on the public site — no drag-and-drop, just
  move-up/move-down. Reordering is disabled while a search filter is active.
- PDF and photo fields upload directly through the form; the resulting file
  becomes public immediately at `/api/uploads/<documents|photos>/...`.
- **Hero Banner**: the homepage's headline, supporting text, button labels,
  and an optional banner image. Leave the image empty to keep showing the
  site's crafted (non-photographed) Member Portal preview; upload a real
  photo or GIF to replace it. The "highlighted phrase" field must match a
  word-for-word substring of the headline exactly, or the accent color just
  won't apply (a harmless no-op, not an error).
- **Homepage Carousel**: the 4-photo community grid below the hero. Add,
  remove, reorder, or replace any photo; each needs a short description,
  shown as a caption over the bottom of the photo on the homepage.
- **District Representatives**: leave a zone's "Representative name" empty
  to keep showing the public site's honest "being updated" message for that
  zone instead of a blank name.
- **Member Engagement Reports**: leave the PDF field empty and the public
  page links out to the live regional-reports listing instead of a broken
  file link.
- **News**: leave "External link" empty and the article gets its own page on
  this site at `/news/your-slug`, using whatever you put in "Article body"
  (separate paragraphs with a blank line). Set an external link instead if
  you'd rather just point at an announcement elsewhere.
- Every admin account has equal access — there's no per-section permission
  split in this version. There's no public sign-up; create accounts with
  `scripts/create-admin.php`.

## What this doesn't cover

- **Fact Sheets** and **Tools** are still static files (`src/data/`), not in
  the CMS — out of scope for this pass.
- There's no rich text editor; article bodies are plain paragraphs.
- No per-section permissions — every admin account can edit everything.
- No automatic backups — the database is only as safe as your hosting
  provider's own backup policy (or your own `mysqldump` habit).
