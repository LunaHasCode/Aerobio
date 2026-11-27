# Luna’s Crib

A personal website for Luna, styled with a Windows 7 Aero aesthetic.

## Features

- Profile card with live Discord status
- Idiots message wall
- VLC media player window placeholder
- About section
- Visitor counter

## Setup

Use Node.js 20.9 or newer.

```bash
git clone https://github.com/LunaHasCode/Aerobio.git
cd Aerobio
npm ci
cp .env.example .env
npx prisma generate
npx prisma db push
npm run dev
```

## Environment variables

```env
DATABASE_URL="file:./dev.db"
ADMIN_SECRET=
TRUSTED_IP_HEADER=
SITE_URL=
DISCORD_ID=
```

- **Discord ID** — Join the [Lanyard Discord server](https://discord.gg/lanyard), enable Discord Developer Mode, then copy your Discord user ID.
- **Admin secret** — Generate a long, random value to enable moderation at `/admin`.
- **Site URL** — Set this to the public HTTPS origin for link previews.
- **Trusted IP header** — Leave blank locally. Behind a reverse proxy, set this to a single-IP header the proxy overwrites on every request. For Cloudflare Tunnel, use `CF-Connecting-IP`.

## Deployment

```bash
npm ci
npx prisma generate
npx prisma db push
npm run build
npm start
```

The message wall and visitor counter use the configured database.

## Credits

- [7.css](https://github.com/nicepkg/7.css) — Windows 7 UI kit
- [Lanyard](https://github.com/Phineas/lanyard) — Discord presence API

