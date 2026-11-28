# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Personal website for Phil E. Taylor deployed on **Cloudflare Workers** with static assets. The site features a terminal-style interface with automatic dark mode support, security headers, and LLM-friendly content.

## Technology Stack

- **Hosting**: Cloudflare Workers with static assets serving
- **Styling**: Tailwind CSS v4.1
- **Deployment**: Wrangler CLI (v4.54.0)
- **Runtime**: Cloudflare Workers (ES modules)

## Development Commands

### Daily Development
```bash
npm run dev              # Build CSS once + start dev server (localhost:8787)
npm run start            # Watch CSS changes + start dev server (preferred for active CSS work)
npm run build:css        # Build Tailwind CSS once (minified)
npm run watch:css        # Watch and rebuild CSS on changes
```

### Deployment
```bash
npm run deploy           # Build CSS + deploy to Cloudflare Workers
npx wrangler deploy      # Deploy without rebuilding CSS
npx wrangler tail        # View live logs
npx wrangler deployments list  # View deployment history
```

### Cloudflare Authentication
```bash
npx wrangler login       # Authenticate with Cloudflare (first time only)
npx wrangler whoami      # Check current authentication status
```

## Project Architecture

### Worker Entry Point
- **index.js**: Minimal Cloudflare Worker that serves static assets via `env.ASSETS.fetch(request)`
- The Worker handles asset serving automatically via the assets binding configured in wrangler.toml

### Static Assets (`public/`)
All content is served from the `public/` directory:
- **index.html**: Main page (terminal-style design)
- **404.html**: Custom error page
- **_headers**: HTTP security headers configuration (CSP, HSTS, CORS, etc.)
- **styles.css**: Compiled Tailwind CSS (generated from src/input.css)
- **js/dark-mode.js**: System preference-based dark mode detection (loads in `<head>`)
- **js/analytics.js**: Google Analytics integration
- **.well-known/**: Domain verification files (security.txt, keybase.txt, Apple Pay, etc.)
- **llms.txt**: LLM-friendly content summary

### Styling System (`src/`)
- **input.css**: Tailwind v4 CSS-first configuration
  - Uses `@import "tailwindcss"` and `@source` for content detection
  - Theme customization via `@theme` block (custom font-mono)
  - Custom utilities via `@utility` directive
  - Custom SVG patterns for light/dark mode backgrounds
  - Cursor blink animation for terminal effect
  - Dark mode uses native `@media (prefers-color-scheme: dark)`

### Configuration Files
- **wrangler.toml**: Cloudflare Workers configuration
  - Static assets directory: `./public`
  - HTML handling: auto-trailing-slash
  - Custom domain: www.phil-taylor.com
  - 404 handling: serves 404.html
  - Observability enabled with full logging

## Security Configuration

Security headers are defined in `public/_headers`:
- CSP configured for Google Analytics and the mySites.guru live chat (chat.mysites.guru, loader public/js/chat.js)
- HSTS with preload
- X-Frame-Options: DENY
- Strict referrer policy
- Permissions policy for geolocation/microphone/camera
- CORS headers: cross-origin resource policy

When modifying security headers:
1. Test CSP changes thoroughly (scripts require sha256 hashes)
2. Ensure new third-party scripts are added to CSP whitelist
3. Keep HSTS max-age at 31536000 (1 year)

## Dark Mode Implementation

Dark mode is automatic based on system preferences:
1. Tailwind v4 uses native CSS `@media (prefers-color-scheme: dark)` by default
2. The `dark:` variant applies styles automatically based on OS preference
3. Background patterns switch between light/dark variants (defined in `src/input.css`)
4. `js/dark-mode.js` adds `dark` class to `<html>` for any non-Tailwind dark mode needs

## Deployment Architecture

- **Primary domain**: www.phil-taylor.com (configured in wrangler.toml routes)
- **Workers deployment**: Static assets served via Cloudflare's global CDN
- **Account ID**: 3daef84f0b44a778a448d8d299d0d0c9
- **Compatibility date**: 2025-12-14

The deployment process:
1. Compiles Tailwind CSS (minified) via @tailwindcss/cli
2. Deploys Worker + static assets to Cloudflare edge

## Common Modifications

### Adding New Pages
1. Create HTML file in `public/`
2. Update CSP in `public/_headers` if adding scripts
3. Test with `npm run dev`
4. Deploy with `npm run deploy`

### Modifying Styles
1. Edit HTML classes directly (Tailwind utility classes)
2. For custom CSS, edit `src/input.css`:
   - Use `@theme` block for design tokens (colors, fonts, spacing)
   - Use `@utility` directive for custom utility classes
   - Regular CSS works alongside Tailwind
3. Rebuild: `npm run build:css` or use `npm run watch:css` during development
4. Content sources defined via `@source` in input.css

### Testing Security Headers
1. Modify `public/_headers`
2. Test locally: `npm run dev`
3. Check headers in DevTools Network tab
4. Deploy: `npm run deploy`

### Adding Third-Party Scripts
1. Add script to HTML with integrity/crossorigin if available
2. Update CSP in `public/_headers` (add domain to script-src, connect-src as needed)
3. Calculate sha256 hash if inline script: `echo -n "script content" | openssl dgst -sha256 -binary | openssl base64`
4. Test thoroughly before deploying

## Design Context

### Users
Mixed audience of potential clients (seeking PHP/SaaS/DevOps expertise or site fixes) and technical peers (developers, open source community, industry contacts). Visitors arrive with a specific intent: either evaluating Phil as a hire/collaborator, or looking up contact and project info.

### Brand Personality
**Competent, direct, technical.** A serious professional who lets expertise and track record speak for itself. No flash, no hype.

### Aesthetic Direction
- **Reference:** GitHub profile page. The Primer-based design is the canonical reference.
- **Color system:** GitHub Primer palette with full light/dark mode via `prefers-color-scheme`.
- **Typography:** System font stack for body, monospace for technical elements.
- **Layout:** Two-column GitHub profile: fixed-width sidebar (296px desktop) + flexible main column.
- **Components:** Bordered cards with subtle hover-lift, pill badges, testimonial cards, project grid, tooltip popovers.
- **Interactions:** Minimal and purposeful. Small translate-y shifts, border color changes, soft shadows.
- **Anti-references:** Marketing-heavy landing pages, hero banners, gradients, illustration-heavy aesthetics.

### Design Principles
1. **Let the content prove competence.** Design never tries harder than the work itself.
2. **GitHub is the vernacular.** Primer conventions mean zero learning curve for the technical audience.
3. **Restraint is the brand.** Every element earns its place. No decorative flourishes.
4. **Dark mode is a first-class citizen.** Both themes must feel intentional.
5. **Trust through consistency.** Uniform spacing, predictable interactions, tight type scale.
