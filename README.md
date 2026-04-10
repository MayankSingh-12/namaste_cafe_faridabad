# ☕ Namaste Café — Official Website

**Celebrate Every Moment with Food & Vibes**

Premium website for Namaste Café, Faridabad — built with pure HTML, CSS & JavaScript.

---

## 🚀 Live Website

Once deployed:
**`https://<your-github-username>.github.io/namaste-cafe-website/`**

---

## 📁 Folder Structure

```
namaste-cafe-website/
├── index.html          ← Main page (all sections)
├── style.css           ← Premium CSS (glassmorphism, animations)
├── js/
│   └── main.js         ← Scroll animations, navbar, lightbox, etc.
├── images/
│   └── .gitkeep        ← Add your café images here
├── videos/
│   └── hero.mp4        ← Replace with your hero video (see below)
└── README.md
```

---

## 🎬 Hero Video Setup

The hero section uses a **video background**. To activate it:

1. Download a free café ambiance video from [Pexels](https://www.pexels.com/search/videos/cafe/) or [Mixkit](https://mixkit.co/free-stock-video/cafe/)
2. Convert/compress it (recommended: 1080p, H.264, ~5–10 MB) using [HandBrake](https://handbrake.fr/) (free)
3. Rename it `hero.mp4` and place it in the `videos/` folder
4. The site automatically uses it as the hero background

> **Without a video:** The page shows a beautiful animated warm gradient as fallback — it still looks great!

---

## 🖼️ Adding Your Own Images

Replace the Unsplash placeholder images with your actual café photos:

1. Add your images to the `images/` folder
2. In `index.html`, find the gallery `<img>` tags and update their `src`:

```html
<!-- Before -->
<img src="https://images.unsplash.com/photo-xxxx" alt="..." />

<!-- After -->
<img src="images/your-photo.jpg" alt="Birthday celebration at Namaste Café" />
```

---

## 🌐 Deploy to GitHub Pages — Step by Step

### Prerequisites
- [Git](https://git-scm.com/) installed
- A [GitHub](https://github.com) account (free)

---

### Step 1 — Initialize Git Repository

Open a terminal in the `namaste-cafe-website/` folder:

```bash
cd namaste-cafe-website
git init
git add .
git commit -m "Initial commit: Namaste Café website"
```

---

### Step 2 — Create GitHub Repository

1. Go to [github.com/new](https://github.com/new)
2. Repository name: `namaste-cafe-website`
3. Set to **Public**
4. Do NOT initialise with README (we already have one)
5. Click **Create repository**

---

### Step 3 — Push to GitHub

Copy the commands from GitHub (they'll look like this):

```bash
git remote add origin https://github.com/<YOUR-USERNAME>/namaste-cafe-website.git
git branch -M main
git push -u origin main
```

Replace `<YOUR-USERNAME>` with your actual GitHub username.

---

### Step 4 — Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** → **Pages** (left sidebar)
3. Under **Source**, select `Deploy from a branch`
4. Branch: **main** | Folder: **/ (root)**
5. Click **Save**

GitHub will show: *"Your site is published at `https://<username>.github.io/namaste-cafe-website/`"*

> ⏱️ It may take **1–3 minutes** for the site to go live.

---

### Step 5 — Your Live URL

```
https://<your-github-username>.github.io/namaste-cafe-website/
```

Share this link on Instagram, Google, and WhatsApp!

---

## 🔄 Making Updates

After editing any file:

```bash
git add .
git commit -m "Update: describe what you changed"
git push
```

GitHub Pages will automatically rebuild and redeploy within ~1 minute.

---

## 📱 Features

| Feature | Details |
|---|---|
| Hero Video | Full-screen video background with animated overlay |
| Sticky Navbar | Transparent → glass on scroll, mobile hamburger |
| Scroll Animations | Fade-in/slide-in via IntersectionObserver |
| Gallery Lightbox | Click any photo to open fullscreen with arrows & swipe |
| WhatsApp FAB | Floating "Book Now" button with pulse animation |
| Click-to-Call | Direct call buttons for both numbers |
| Google Map | Embedded map for the café address |
| SEO Ready | Title, meta description, Open Graph, schema-friendly |
| Mobile First | Fully responsive from 320px to 4K |
| Performance | Lazy-loaded images, deferred JS, optimised animations |

---

## 📞 Business Info

| | |
|---|---|
| **Name** | Namaste Café |
| **Address** | 3E 69 BP, NIT 3, Faridabad, Haryana |
| **Phone 1** | +91 87503 88389 |
| **Phone 2** | +91 88004 36355 |
| **Instagram** | [@namaste_cafe_faridabad](https://www.instagram.com/namaste_cafe_faridabad/) |
| **Threads** | [@namaste_cafe_faridabad](https://www.threads.com/@namaste_cafe_faridabad) |
| **Google** | [View on Google Maps](https://share.google/yctVis8kMJByc6091) |

---

## 🎨 Tech Stack

- **HTML5** — Semantic, SEO-friendly structure
- **CSS3** — Custom properties, glassmorphism, animations, CSS Grid & Flexbox
- **Vanilla JavaScript** — Zero dependencies, IntersectionObserver, touch events
- **Google Fonts** — Playfair Display + Poppins
- **Unsplash** — Placeholder images (replace with your own)

---

## 📄 License

© 2026 Namaste Café, Faridabad. All rights reserved.
