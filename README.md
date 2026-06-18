# مطعم النخيل - Restaurant Website

A modern, production-ready marketing website for مطعم النخيل (Al-Nakheel Restaurant), built with Vite, React 18, TypeScript, and TailwindCSS.

## 🌟 Features

- ⚡️ **Lightning Fast** - Built with Vite for optimal performance
- 🎨 **Elegant Design** - Warm Arabian-inspired color palette with bordeaux and gold accents
- 📱 **Fully Responsive** - Mobile-first design that looks great on all devices
- ♿ **Accessible** - WCAG AA compliant with semantic HTML and ARIA labels
- 🎭 **Smooth Animations** - Scroll-triggered reveal animations with Intersection Observer
- 🌐 **RTL Support** - Optimized for Arabic right-to-left layout
- 🔍 **SEO Optimized** - Proper meta tags and semantic structure

## 🎨 Design System

### Color Palette
- **Primary**: #8B2635 (Deep bordeaux - luxury, warmth)
- **Secondary**: #C4965E (Warm gold - elegance)
- **Accent**: #A83244 (Bright bordeaux for CTAs)
- **Background**: #FAF7F2 (Warm cream)
- **Surface**: #F0EBE3 (Card backgrounds)
- **Text**: #2C1810 (Deep warm brown)

### Typography
- **Headings**: 'Amiri' serif (classical Arabic typography)
- **Body**: 'Cairo' sans-serif (clean, readable)

## 📦 Installation

```bash
npm install
```

## 🛠️ Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

## 🏗️ Build

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

## 📁 Project Structure

```
├── src/
│   ├── components/         # React components
│   │   ├── Header.tsx
│   │   ├── HeroSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── MenuSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── GallerySection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── lib/
│   │   └── siteContent.ts  # All site content and data
│   ├── App.tsx             # Main app component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles + Tailwind
├── index.html
└── tailwind.config.js      # Theme configuration
```

## 🎯 Page Sections

1. **Hero** - Full-screen welcome with booking CTA
2. **About** - Restaurant story and statistics
3. **Menu** - Featured dishes in bento-style grid
4. **Services** - Booking, delivery, and events
5. **Gallery** - Photo showcase
6. **Contact** - Location, hours, and contact info
7. **Footer** - Links and social media

## 🚀 Deployment

This site is optimized for deployment on Vercel:

1. Push to GitHub
2. Import project in Vercel
3. Vercel will auto-detect Vite and deploy

## 🔧 Technologies

- **Vite** - Build tool
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Lucide React** - Icons
- **Google Fonts** - Amiri & Cairo fonts

## 📝 License

© 2024 مطعم النخيل. All rights reserved.
