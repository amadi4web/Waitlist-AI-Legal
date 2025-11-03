# Legal AI Advisor Waitlist Page

A privacy-focused, marketing-optimized waitlist landing page for Legal AI Advisor.

## Features

- ✅ SEO optimized with Open Graph and Twitter Cards
- ✅ Structured data (JSON-LD) for Organization and FAQ
- ✅ UTM parameter tracking
- ✅ Formspree integration for email collection
- ✅ Responsive design (mobile-first)
- ✅ Accessibility compliant (WCAG 2.1)
- ✅ Progressive enhancement (works without JavaScript)

## Setup Instructions

### 1. Configure Formspree

1. Sign up at [Formspree.io](https://formspree.io) (free tier available)
2. Create a new form and copy your form endpoint
3. Replace the Formspree endpoint in `index.html` with your actual form endpoint

### 2. Update Domain References

Replace all instances of `YOUR_DOMAIN` in `index.html`:
- Canonical URL
- Open Graph URL
- Twitter card URL
- JSON-LD Organization URL

### 3. Add Open Graph Image

Replace `assets/og-image-placeholder.txt` with a 1200×630px image:
- Upload as `assets/og-image.png`
- Update the meta tag URLs if you use a different filename or hosting location

### 4. Customize Content (Optional)

- Update hero copy in `index.html` (lines 82-86)
- Modify benefits section (lines 90-115)
- Edit FAQ questions/answers (lines 135-165)
- Adjust color scheme in `styles.css` (`:root` variables, lines 5-16)

## File Structure

```
.
├── index.html          # Main HTML file
├── styles.css          # All styles
├── script.js           # Form handling and UTM capture
├── robots.txt          # SEO crawler directives
├── assets/
│   ├── logo.svg        # Placeholder logo (replace with your own)
│   └── og-image.png    # Add your 1200×630px OG image here
└── README.md           # This file
```

## Testing

1. **Local Testing**: Open `index.html` in a browser
   - Test form submission (will work with Formspree configured)
   - Test with JavaScript disabled (should still submit via POST)
   - Test responsive design (resize browser window)

2. **Form Testing**:
   - Submit valid email → Should show success message
   - Submit invalid email → Should show validation error
   - Test honeypot spam protection (should silently fail)

## Deployment

This is a static site. Deploy to:
- **Netlify**: Drag and drop the folder
- **Vercel**: Connect your Git repository
- **GitHub Pages**: Push to a repository and enable Pages
- **Any static hosting**: Upload files via FTP/SFTP

## Privacy & Compliance

- Email addresses are collected via Formspree (review their privacy policy)
- No cookies or tracking scripts used
- Client-side only processing (no server-side code)
- Honeypot field for basic spam protection

## Support

For issues or questions:
1. Check Formspree documentation: https://help.formspree.io
2. Verify all `YOUR_DOMAIN` placeholders are replaced

## License

Customize as needed for your project.

