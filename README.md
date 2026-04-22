# Construction Website Template

A premium, dark-themed construction company website template. Built for web agencies to customize quickly per client.

---

## How to Use This Template

### 1. Copy the Folder
Copy this entire folder for each new client. Example:
```
/clients
  ├── apex-construction/    ← Client 1
  ├── smith-homes/           ← Client 2
  └── johnson-reno/          ← Client 3
```

### 2. Edit `config.js` Only
Open `config.js` in any text editor. Change the values — that's it. No HTML knowledge needed.

```javascript
const CLIENT = {
    brand: {
        name: "Apex Construction",   // ← Change client name
        logo: "APEX",                // ← Change or use image
        tagline: "Building Excellence...",
    },
    contact: {
        phone: "+1 303 555-1234",    // ← Change phone
        email: "info@example.com",    // ← Change email
        // ...
    },
    colors: {
        primary: "#fbbf24",           // ← Change color scheme
        // ...
    },
    // ... all other sections
};
```

### 3. Replace Images
Swap images in the `/images` folder (or update URLs in `config.js`).

### 4. Deploy
1. Push to GitHub
2. Connect repo to Vercel
3. Done — site is live

---

## What You Can Change (in config.js)

| Section | What to Change |
|---------|---------------|
| `brand` | Company name, logo text, tagline |
| `contact` | Phone, WhatsApp, email, address, hours |
| `socials` | Facebook, Instagram, LinkedIn, Twitter links |
| `colors` | Primary, dark, and text colors |
| `hero` | Badge, headline, subtitle, background image |
| `stats` | Numbers and labels (250 projects, 15 years, etc.) |
| `services` | Service names, icons, descriptions |
| `projects` | Project name, category, location, images |
| `about` | About text, badge, trust badges |
| `whyUs` | Why choose us cards |
| `testimonials` | Client name, quote, stars, photo |
| `cta` | Call-to-action text |
| `footer` | Footer description, copyright |
| `mapUrl` | Google Maps embed URL |

---

## Changing Colors

The `colors` section in `config.js` controls the entire color scheme:

```javascript
colors: {
    primary: "#fbbf24",       // Main accent (yellow)
    primaryDark: "#d97706",   // Darker accent
    primaryLight: "#fcd34d",  // Lighter accent
    darkBg: "#0f172a",        // Main background (dark navy)
    darkBgSecondary: "#1e293b", // Secondary background
    textPrimary: "#ffffff",   // Main text (white)
    textSecondary: "#94a3b8",  // Secondary text (gray)
}
```

---

## Adding Images

**Option 1:** Replace image URLs in `config.js`:
```javascript
hero: {
    image: "https://your-cdn.com/hero.jpg",
},
```

**Option 2:** Host images on Vercel:
1. Create an `/images` folder in the project
2. Add images there
3. Update `config.js` to point to local paths: `images/hero.jpg`

---

## Deploying to Vercel

1. Push project to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repo
5. Vercel auto-detects it's a static site
6. Click Deploy

Your site will be live at `your-project.vercel.app`

---

## Tech Details

- Single HTML file with embedded CSS and JS
- No frameworks or build tools needed
- Fonts: Google Fonts (Outfit + Space Grotesk)
- No database — fully static
- Works on all screen sizes (mobile responsive)
