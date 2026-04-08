# NAONE Corp - GitHub Pages Website

A GitHub Pages site template for NAONE Corp, built with Jekyll. Dark-themed, responsive, and ready for customization.

## Pages

- **Home** (`index.html`) - Hero, partner marquee, services grid, documentation links
- **Mission** (`mission.html`) - Mission statement and current project details
- **Meet the Team** (`meet-the-team.html`) - Team philosophy and photo preview
- **Photos** (`photos.html`) - Photo gallery page
- **Newsletters** (`newsletters.html`) - Monthly update listing (from `_newsletters/` collection)
- **Contact** (`contact.html`) - Contact form with Google Form integration
- **Donate** (`donate.html`) - Donation options and information

## Setup

### Enable GitHub Pages

1. Go to **Settings > Pages** in your repository
2. Set **Source** to `Deploy from a branch`
3. Select the `main` branch and `/ (root)` folder
4. Click **Save**

### Local Development

```bash
gem install bundler
bundle install
bundle exec jekyll serve
```

Visit `http://localhost:4000` to preview.

## Customization

### Adding Images

Place images in `assets/images/` and reference them in your pages:

```html
<img src="/assets/images/your-image.jpg" alt="Description">
```

For gallery photos, use `assets/images/gallery/`.

### Adding Newsletters

Create a new markdown file in `_newsletters/`:

```markdown
---
title: "Your Newsletter Title"
date: 2025-06-15
excerpt_text: "A short preview of the newsletter content."
---

Your newsletter content here in markdown.
```

Filename format: `YYYY-MM-DD-slug-title.md`

### Google Form Integration

The contact page supports two integration methods:

**Option 1: Embedded Google Form (recommended)**

Edit `contact.html` and uncomment the iframe section, replacing the `src` with your Google Form embed URL.

**Option 2: Custom form submitting to Google Forms**

1. Create a Google Form with matching fields (Name, Email, Phone, Message, Reason)
2. Get the form's action URL and entry IDs from the pre-filled link
3. Update the `data-google-form` attribute with the form action URL
4. Update each input's `name` attribute with the corresponding `entry.XXXXXXX` ID

### Donation Links

Edit `donate.html` to replace the `#` placeholder links with your actual donation platform URLs (PayPal, Venmo, GoFundMe, etc.).

### Document Links

Edit `index.html` to update the Articles of Incorporation and Expense Reports links with your actual document URLs (PDF links, Google Sheets, etc.).

## Project Structure

```
.
├── _config.yml          # Jekyll configuration
├── _includes/           # Reusable HTML partials
│   ├── head.html        # <head> meta and stylesheets
│   ├── nav.html         # Site header and navigation
│   └── footer.html      # Site footer with notice
├── _layouts/            # Page templates
│   ├── default.html     # Base HTML layout
│   ├── page.html        # Standard page with header
│   └── newsletter.html  # Individual newsletter article
├── _newsletters/        # Newsletter markdown posts
├── assets/
│   ├── css/main.css     # All styles
│   ├── js/main.js       # Navigation and form JS
│   └── images/          # Site images
├── index.html           # Home page
├── mission.html         # Mission page
├── meet-the-team.html   # Team page
├── photos.html          # Photo gallery
├── newsletters.html     # Newsletter listing
├── contact.html         # Contact form
└── donate.html          # Donation page
```
