# Mohamed Mahmoud Seliem - Portfolio

Recruiter-facing personal portfolio website optimized for GitHub Pages deployment.

## 🚀 Quick Deploy

### Option 1: GitHub Pages (Recommended)

1. **Create a new repository** on GitHub (e.g., `portfolio`)
2. **Push your code:**
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to Repository Settings → Pages
   - Source: Select **Deploy from a branch**
   - Branch: `main` → `/ (root)`
   - Click **Save**

4. Your site will be live at: `https://YOUR_USERNAME.github.io/portfolio`

### Option 2: Using GitHub CLI

```bash
gh repo create portfolio --public --source=. --push
gh pages site create --source branch=main
```

---

## 📁 Project Structure

```
portfolio/
├── index.html          # Main entry point
├── style.css           # Styling & Design tokens
├── script.js           # Interactive logic & animations
├── assets/
│   ├── portfolio image.jpg
│   ├── *_Demo.html      # Interactive project dashboards
│   ├── preview_*.png    # Project thumbnails
│   └── CERTIFICATE_*.jpeg # Certification reel assets
└── README.md           # This file
```

---

## ✨ Features

- **Responsive Design** - Works on mobile, tablet, and desktop
- **Smooth Navigation** - Anchor links with scroll behavior
- **Interactive Elements** - Hover effects, animations, custom cursor
- **SEO Optimized** - Meta tags for search engines
- **Dashboard Style** - Terminal/analytics aesthetic for recruiters

---

## 🎨 Customization

### Update Personal Info
Edit `index.html` to update:
- Name and tagline (lines ~30-40)
- Contact information (lines ~430-450)
- Project links (lines ~320-360)

### Color Scheme
Colors are defined in `style.css` (lines ~1-20):
```css
:root {
    --primary: #00f2ff;      /* Main accent color */
    --background: #040711;   /* Dark background */
    --accent: #00f2ff;       /* Secondary accent */
}
```

---

## 📋 Requirements

- Any modern web browser
- No build tools required
- Works with GitHub Pages (static hosting)

---

## 📄 License

Copyright © 2026 Mohamed Mahmoud Seliem. All rights reserved.

---

## 📬 Contact

- **Email:** muhammadsleem03@gmail.com
- **LinkedIn:** [sleemisme](https://www.linkedin.com/in/sleemisme)
- **GitHub:** [sleem13](https://github.com/sleem13)