# Vercel Deployment (No GitHub)

Deploy directly from your machine using the Vercel CLI. No `git push` or custom domain required.

**Live URL:** https://vezewireus.vercel.app

---

## Redeploy (standard)

```bash
# 1. Go to the project folder
cd /Users/krishankumarsafi/Desktop/vezewire.us

# 2. (Optional) Run a local build first to catch errors early
npm run build

# 3. Redeploy to Vercel
/opt/homebrew/bin/vercel --yes
```

## Redeploy to production (explicit)

```bash
cd /Users/krishankumarsafi/Desktop/vezewire.us
/opt/homebrew/bin/vercel --prod --yes
```

## Quick one-liner

```bash
cd /Users/krishankumarsafi/Desktop/vezewire.us && /opt/homebrew/bin/vercel --yes
```

---

## Useful commands

```bash
# Check you're logged in
/opt/homebrew/bin/vercel whoami

# List recent deployments
/opt/homebrew/bin/vercel ls

# Open project in browser
/opt/homebrew/bin/vercel open
```

---

## If `vercel` command fails (outdated CLI)

Your shell may pick up an old CLI from `~/.pnpm-global/bin/vercel`. Use the Homebrew path above, or upgrade:

```bash
npm i -g vercel@latest
vercel --version
```

You need version **47+** (Homebrew install is recommended).

---

## First-time setup (already done)

If deploying on a new machine:

```bash
npm i -g vercel@latest
vercel login
cd /Users/krishankumarsafi/Desktop/vezewire.us
vercel --yes
```

The project is linked to `krishukr12s-projects/vezewire.us` (`.vercel` folder in project root).
