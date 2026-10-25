# Portfolio

A reusable portfolio for one owner. The public site and every piece of content — profile, branding, projects, writing, and messages — are edited in the admin. You do not need to change the code to make it yours, or to hand it to someone else.

## Requirements

- PHP 8.3 or newer
- Composer
- Node.js 20 or newer
- A database. SQLite is the default.

## Setup

```bash
composer install
cp .env.example .env
php artisan key:generate
php artisan migrate --seed
php artisan storage:link
npm install
npm run dev
```

In another terminal, if you are not using `composer run dev`:

```bash
php artisan serve
```

`composer run dev` starts the PHP server, the queue listener, and Vite together.

Open the site at the `APP_URL` in `.env` (for a default setup, http://localhost:8000).

## Sample owner

After seeding, sign in at `/login`:

- Email: `admin@example.com`
- Password: `password`

Change that password immediately under **Settings → Security**. The sample biography, projects, and writing belong to a fictional studio profile named Avery Lang. Replace them from the admin.

Public registration is off. Set `PORTFOLIO_ALLOW_REGISTRATION=true` in `.env` only if you intentionally want a public sign-up page. With registration off, create extra owners from the command line if you need them.

## What you can edit

| Admin section                           | What it changes                                                              |
| --------------------------------------- | ---------------------------------------------------------------------------- |
| Profile                                 | Name, headline, biography, portrait, résumé                                  |
| Branding                                | Site name, accent color, logo, favicon, SEO text                             |
| Social links                            | Footer links                                                                 |
| Experience, education, skills, services | Home and about sections                                                      |
| Projects                                | Case studies. Drafts stay private. Featured projects appear on the home page |
| Writing                                 | Notes and essays                                                             |
| Messages                                | Contact form inbox                                                           |

Images accept JPG, PNG, and WebP up to 4 MB. Résumés are PDF. Body text uses blank lines for paragraphs. It is stored as text, not HTML.

## Production notes

- Set `APP_NAME`, `APP_URL`, and a real database in `.env`.
- Run `php artisan migrate --force`, `php artisan storage:link`, and `npm run build`.
- Keep `APP_DEBUG=false`.
- Turn on two-factor authentication from the security settings.
- Contact messages are stored in the admin. They are not emailed unless you add that yourself.
- The contact form is rate limited and ignores filled honeypot submissions.

## Tests

```bash
php artisan test --compact
```
