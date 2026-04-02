# ☕ Chai Pe Chal — Brewed With Love

> A cozy café experience with the finest chai, snacks, and warm vibes. Visit Chai Pe Chal today!

![Next.js](https://img.shields.io/badge/Next.js-16.2.1-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-19.2.4-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-06B6D4?style=flat-square&logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.38.0-FF0080?style=flat-square&logo=framer)

---

## 🎬 Cinematic Storytelling Experience

Chai Pe Chal is not just a café website — it's an immersive cinematic journey that takes visitors through a compelling story about the art of chai making. Built with modern web technologies and smooth animations, this website creates an unforgettable digital experience.

### ✨ Key Features

- **🎭 Cinematic Story Flow** — Six-scene narrative structure that guides visitors through an engaging journey
- **🎨 Beautiful Animations** — Smooth, performant animations powered by Framer Motion
- **📱 Fully Responsive** — Optimized for all devices from mobile to desktop
- **⚡ Lightning Fast** — Built with Next.js 16 for optimal performance
- **🎯 Conversion Focused** — Strategic CTAs and trust-building sections
- **🌙 Dark Theme** — Elegant dark color scheme with warm accents

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18.17 or later
- **npm**, **yarn**, **pnpm**, or **bun**

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/chai-pe-chal.git

# Navigate to the project directory
cd chai-pe-chal

# Install dependencies
npm install
# or
yarn install
# or
pnpm install
# or
bun install
```

### Development

```bash
# Start the development server
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

---

## 📁 Project Structure

```
chai-pe-chal/
├── app/
│   ├── layout.tsx              # Root layout with fonts and PageTransition
│   ├── page.tsx                # Homepage with cinematic story flow
│   ├── globals.css             # Global styles and Tailwind imports
│   ├── favicon.ico             # Site favicon
│   │
│   ├── lib/
│   │   └── config.ts           # Shared configuration (contact, hours, social)
│   │
│   ├── hooks/
│   │   └── useScrollAnimation.ts  # Custom scroll animation hook
│   │
│   ├── components/             # Reusable UI components
│   │   ├── CinematicNavbar.tsx     # Animated navigation bar
│   │   ├── CinematicHero.tsx       # Hero section with cinematic effects
│   │   ├── ProblemScene.tsx        # Problem statement scene
│   │   ├── ProductReveal.tsx       # Product introduction scene
│   │   ├── FeaturesStory.tsx       # Features showcase in story mode
│   │   ├── TrustSection.tsx        # Testimonials and trust building
│   │   ├── ConversionCTA.tsx       # Call to action section
│   │   ├── CinematicFooter.tsx     # Footer with animations
│   │   ├── CinematicScrollTop.tsx  # Scroll to top button
│   │   ├── Navbar.tsx              # Standard navigation bar
│   │   ├── Hero.tsx                # Standard hero section
│   │   ├── Footer.tsx              # Standard footer
│   │   ├── AboutSection.tsx        # About section component
│   │   ├── ContactSection.tsx      # Contact section component
│   │   ├── FeaturedChai.tsx        # Featured chai products
│   │   ├── Gallery.tsx             # Image gallery component
│   │   ├── MenuSection.tsx         # Menu section component
│   │   ├── Testimonials.tsx        # Testimonials component
│   │   ├── ScrollToTop.tsx         # Scroll to top functionality
│   │   ├── PageTransition.tsx      # Page transition wrapper
│   │   └── animations.tsx          # Animation utilities and variants
│   │
│   ├── about/
│   │   └── page.tsx            # About page
│   │
│   ├── menu/
│   │   └── page.tsx            # Menu page
│   │
│   └── visit-us/
│       └── page.tsx            # Visit us page
│
├── public/                     # Static assets
│   ├── cafe-interior.png       # Café interior image
│   ├── hero-bg.png             # Hero background
│   ├── hero-chai.png           # Hero chai image
│   ├── chocolate-chai.png      # Chocolate chai product
│   ├── iced-chai.png           # Iced chai product
│   ├── kesar-chai.png          # Kesar chai product
│   ├── masala-chai.png         # Masala chai product
│   ├── gallery-*.png           # Gallery images (1-6)
│   ├── cpc-cafe-logo.png       # Café logo
│   └── *.svg                   # SVG icons
│
├── package.json                # Project dependencies and scripts
├── tsconfig.json               # TypeScript configuration
├── next.config.ts              # Next.js configuration
├── tailwind.config.ts          # Tailwind CSS configuration
├── postcss.config.mjs          # PostCSS configuration
└── eslint.config.mjs           # ESLint configuration
```

---

## 🎭 Homepage Cinematic Flow

The homepage follows a six-scene cinematic storytelling structure:

| Scene | Component | Description |
|-------|-----------|-------------|
| 1 | **CinematicHero** | Bold opening hook with immersive visuals |
| 2 | **ProblemScene** | Relatable problem statement that resonates with visitors |
| 3 | **ProductReveal** | Dramatic product introduction with reveal animations |
| 4 | **FeaturesStory** | Feature showcase presented in story mode |
| 5 | **TrustSection** | Testimonials and social proof to build trust |
| 6 | **ConversionCTA** | Compelling call to action to drive conversions |

---

## 📄 Pages

### 🏠 Homepage (`/`)
The main landing page with the cinematic story flow, showcasing the café's unique selling points and driving conversions.

### ℹ️ About (`/about`)
Learn about the story behind Chai Pe Chal, our mission, values, and the passion that drives us.

### 🍵 Menu (`/menu`)
Explore our carefully curated menu of chai varieties, snacks, and beverages, each crafted with love.

### 📍 Visit Us (`/visit-us`)
Find our location, business hours, contact information, and directions to visit us in person.

---

## ⚙️ Configuration

The [`app/lib/config.ts`](app/lib/config.ts) file contains centralized configuration for:

```typescript
// Contact Information
CONTACT = {
  phone: "+91 87000 23018",
  email: "hello@chaipechal.com"
}

// Address Details
ADDRESS = {
  street: "Plot no 341, opp. Metro pillar no- 791, Nishat Park",
  area: "Sector 15 Dwarka",
  city: "New Delhi",
  state: "Delhi",
  pincode: "110059"
}

// Business Hours
HOURS = {
  weekday: "10:00 AM - 11:00 PM",
  weekend: "10:00 AM - 11:00 PM"
}

// Social Media Links
SOCIAL = {
  instagram: "https://www.instagram.com/chai.pe.chal/",
  facebook: "https://facebook.com/chaipechal",
  twitter: "https://twitter.com/chaipechal"
}
```

---

## 🎨 Design System

### Typography
- **Headings**: Playfair Display (400, 500, 600, 700)
- **Body**: Inter

### Color Palette
- **Background**: Stone 950 (Dark theme)
- **Text**: White
- **Accents**: Warm tones for CTAs and highlights

### Animations
- Smooth page transitions with Framer Motion
- Scroll-triggered animations
- Cinematic reveal effects
- Parallax scrolling

---

## 🛠️ Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| **Next.js** | 16.2.1 | React framework with App Router |
| **React** | 19.2.4 | UI library |
| **TypeScript** | 5.0 | Type safety |
| **Tailwind CSS** | 4.0 | Utility-first CSS framework |
| **Framer Motion** | 12.38.0 | Animation library |
| **ESLint** | 9.0 | Code linting |

---

## 📦 Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint
```

---

## 🚀 Deployment

### Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/git/external?repository-url=https://github.com/yourusername/chai-pe-chal)

### Other Platforms

You can also deploy to:
- **Netlify** — [Deployment Guide](https://docs.netlify.com/frameworks/next-js/overview/)
- **AWS Amplify** — [Deployment Guide](https://docs.amplify.aws/nextjs/start/quickstart/nextjs-app-router-client-components/)
- **Docker** — Build and deploy using Docker containers

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is private and proprietary. All rights reserved.

---

## 📞 Contact

**Chai Pe Chal**

- 📍 Dwarka Mor, Plot no 341, opp. Metro pillar no- 791, Nishat Park, Sector 15 Dwarka, New Delhi 110059
- 📞 +91 87000 23018
- ✉️ hello@chaipechal.com
- 📸 [Instagram](https://www.instagram.com/chai.pe.chal/)
- 📘 [Facebook](https://facebook.com/chaipechal)
- 🐦 [Twitter](https://twitter.com/chaipechal)

---

<div align="center">

**[Website](https://chaipechal.com)** • **[Instagram](https://www.instagram.com/chai.pe.chal/)** • **[Facebook](https://facebook.com/chaipechal)**

Made with ☕ and ❤️ by Chai Pe Chal

</div>
