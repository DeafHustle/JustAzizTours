# JustAziz Tours - Tanzania Safari Website

A full-fledged safari booking website built with Next.js, designed for deployment on Netlify.

## 🚀 Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:3000` to see the site.

### Deploy to Netlify

1. **Connect your GitHub repo to Netlify**
   - Log in to [Netlify](https://app.netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect to GitHub and select this repository

2. **Build settings** (auto-detected from netlify.toml):
   - Build command: `npm run build`
   - Publish directory: `out`

3. **Environment variables** (optional):
   - None required for basic deployment

4. **Custom domain**:
   - Go to Domain settings → Add custom domain
   - Add `justaziz.tours` or your preferred domain

## 📁 Project Structure

```
justaziz-tours/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── Layout.tsx    # Main layout wrapper
│   │   ├── Navbar.tsx    # Navigation
│   │   ├── Footer.tsx    # Footer
│   │   ├── Hero.tsx      # Homepage hero
│   │   ├── WhatsAppButton.tsx  # Floating WhatsApp CTA
│   │   └── ...
│   ├── pages/            # Route pages
│   │   ├── index.tsx     # Homepage
│   │   ├── tours/        # Tour listings & details
│   │   ├── book.tsx      # Booking page
│   │   ├── about.tsx     # About page
│   │   ├── gallery.tsx   # Photo gallery
│   │   ├── reviews.tsx   # Testimonials
│   │   ├── contact.tsx   # Contact form
│   │   └── faq.tsx       # FAQ
│   ├── data/             # Tour data & content
│   └── styles/           # Global styles
├── public/               # Static assets
├── netlify.toml          # Netlify configuration
└── package.json
```

## 🔧 Configuration

### WhatsApp Number
Update the WhatsApp number in:
- `src/components/Hero.tsx`
- `src/components/Navbar.tsx`
- `src/components/Footer.tsx`
- `src/components/WhatsAppButton.tsx`
- `src/pages/book.tsx`
- `src/pages/contact.tsx`

Current: `+255 782 822 197`

### Tour Packages
Edit tour data in `src/data/tours.ts`

### Contact Email
Update email in Footer and Contact page:
Current: `info@justaziz.tours`

## 🛠 Integrations Setup

### 1. Cal.com (Booking)
1. Create account at [cal.com](https://cal.com)
2. Create booking event types for each tour
3. Get your embed code and add to `/book` page
4. Connect Stripe for payments

### 2. Stripe (Payments)
1. Create account at [stripe.com](https://stripe.com)
2. Connect to Cal.com for booking payments
3. Configure invoicing in Stripe Dashboard

### 3. Netlify Forms
Already configured! Forms on `/contact` will auto-submit to Netlify.
View submissions at: Netlify Dashboard → Forms

### 4. Resend (Email) - Optional
1. Create account at [resend.com](https://resend.com)
2. Add API key to Netlify environment variables
3. Configure email notifications for bookings

## 📝 Content Updates

### Adding a New Tour
1. Edit `src/data/tours.ts`
2. Add new tour object with all required fields
3. Commit and push - Netlify auto-deploys

### Updating Testimonials
Edit the `testimonials` array in `src/data/tours.ts`

### Adding Gallery Images
Edit the `galleryImages` array in `src/pages/gallery.tsx`

## 🎨 Styling

- **Tailwind CSS** for utility classes
- **Custom color palette**: sand, savanna, sunset, night
- **Fonts**: Playfair Display (headings), DM Sans (body)
- **Components**: See `src/styles/globals.css` for button styles

## 📱 Responsive Design

Fully responsive across:
- Mobile (< 640px)
- Tablet (640px - 1024px)
- Desktop (> 1024px)

## 🔒 Security

- SSL enabled via Netlify (automatic)
- Form spam protection via Netlify
- Security headers configured in `netlify.toml`

## 📊 Analytics (Optional)

Add Google Analytics or Plausible:
1. Get tracking ID
2. Add to `src/pages/_app.tsx`

## 🚦 Performance

- Static export for fast loading
- Image optimization recommendations
- Lazy loading for below-fold content
- Minified CSS/JS in production

## 📞 Support

For technical questions, contact the developer.
For tour inquiries: WhatsApp +255 782 822 197

---

Built with ❤️ for JustAziz Tours
