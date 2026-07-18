# Personal App

A lightweight, production-ready Next.js application for personal use. Single-user authentication, local SQLite storage, and a simple Notes CRUD example.

## Tech Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- Drizzle ORM + SQLite (`better-sqlite3`)
- Zod validation
- Server Actions

## Project Structure

```
app/                 # Routes, layouts, error/loading states
components/          # Reusable UI and feature components
db/                  # Drizzle schema, client, migrations
hooks/               # Client hooks (theme)
lib/                 # Server actions and domain logic
scripts/             # Utility scripts (password hash, migrate)
types/               # Shared TypeScript types
utils/               # Small helpers
public/              # Static assets
```

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Copy the example env file and fill in your values:

```bash
cp .env.example .env
```

Generate a password hash:

```bash
npm run hash-password -- your-secure-password
```

Generate a session secret (32+ characters):

```bash
openssl rand -base64 32
```

Update `.env`:

```env
APP_USERNAME=admin
APP_PASSWORD_HASH=<hash-from-script>
SESSION_SECRET=<random-secret>
DATABASE_URL=db/database.sqlite
```

### 3. Run database migration

```bash
npm run db:migrate
```

### 4. Start development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in with your credentials.

## Production Build

```bash
npm install
npm run db:migrate
npm run build
npm start
```

The app runs on port `3000` by default. Set `PORT` if needed.

## Authentication

This app supports exactly one user.

- Username and password hash are stored in environment variables
- Passwords are verified with `bcryptjs`
- Sessions use signed, HTTP-only cookies (`SESSION_SECRET`)
- Middleware protects all routes except `/login`

No OAuth, NextAuth, Clerk, or external auth services.

## Example Feature: Notes CRUD

Protected routes:

- `/dashboard` — overview
- `/notes` — list notes
- `/notes/new` — create note
- `/notes/[id]` — view note
- `/notes/[id]/edit` — edit note

Server actions live in `lib/notes/actions.ts`.

## Deployment (Ubuntu + Nginx + PM2)

These steps assume a fresh Ubuntu server with your domain pointed to the server IP.

### 1. Install system dependencies

```bash
sudo apt update
sudo apt install -y curl git nginx build-essential python3
```

Install Node.js 20 LTS:

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
```

Install PM2:

```bash
sudo npm install -g pm2
```

### 2. Clone and configure the app

```bash
git clone <your-repo-url> /var/www/personal-app
cd /var/www/personal-app
npm install
cp .env.example .env
```

Edit `.env` with production values:

```env
APP_USERNAME=admin
APP_PASSWORD_HASH=...
SESSION_SECRET=...
DATABASE_URL=db/database.sqlite
NODE_ENV=production
```

Run migration and build:

```bash
npm run hash-password -- your-secure-password
npm run db:migrate
npm run build
```

Ensure the database directory is writable:

```bash
mkdir -p db
chmod 755 db
```

### 3. Start with PM2

```bash
pm2 start npm --name personal-app -- start
pm2 save
pm2 startup
```

Follow the `pm2 startup` command output to enable boot persistence.

### 4. Configure Nginx reverse proxy

Create `/etc/nginx/sites-available/personal-app`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:

```bash
sudo ln -s /etc/nginx/sites-available/personal-app /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 5. Enable HTTPS (recommended)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

Certbot configures SSL and auto-renewal.

### 6. Useful PM2 commands

```bash
pm2 status
pm2 logs personal-app
pm2 restart personal-app
```

## Database Commands

| Command | Description |
|---------|-------------|
| `npm run db:generate` | Generate new Drizzle migrations after schema changes |
| `npm run db:migrate` | Apply migrations to SQLite |
| `npm run db:push` | Push schema directly (dev only) |
| `npm run db:studio` | Open Drizzle Studio |

## Security Notes

- Keep `.env` out of version control
- Use a strong password and long `SESSION_SECRET`
- Run behind Nginx with HTTPS in production
- Back up `db/database.sqlite` regularly

## License

Private personal use.
