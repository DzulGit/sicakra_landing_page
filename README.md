# SICAKRA Landing Page

Modern ISP landing page built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Forms**: React Hook Form + Zod
- **Toast**: Sonner
- **Icons**: Lucide React
- **Font**: Syne (Google Fonts)

## Setup

### 1. Clone & Install

```bash
git clone https://github.com/yourusername/sicakra_landing_page.git
cd sicakra_landing_page
npm install
```

### 2. Environment Variables

Copy `.env.local` (already included) or create it:

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_API_URL=https://wifi-backend-978253671723.asia-southeast2.run.app
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

### 4. Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── globals.css       # Global styles + design tokens
│   ├── layout.tsx        # Root layout with metadata
│   └── page.tsx          # Main landing page
├── components/
│   └── landing/
│       ├── Navbar.tsx
│       ├── HeroSection.tsx
│       ├── StatsSection.tsx
│       ├── FeaturesSection.tsx
│       ├── PaketSection.tsx      # Fetches from API
│       ├── ShowcaseSection.tsx
│       ├── CaraDaftarSection.tsx
│       ├── FormDaftarSection.tsx # Submits to API
│       ├── TestimoniSection.tsx
│       ├── FaqSection.tsx
│       ├── ContactSection.tsx
│       └── Footer.tsx
├── hooks/
│   └── useInView.ts      # Scroll animation hook
├── lib/
│   └── utils.ts          # cn() helper
└── types/
    └── index.ts          # TypeScript types
```

## Customization

### Colors (globals.css)
```css
--accent-primary: #F5A623;   /* Gold accent */
--accent-secondary: #FFD166;
```

### Contact
- Update WhatsApp number in `ContactSection.tsx` and `Footer.tsx`
- Update address and contact info accordingly

### API Endpoints
- `GET /packages?active=true` — fetch packages
- `POST /registrations` — submit registration form

## Features

- ✅ Fully responsive (320px → 1440px+)
- ✅ Dark futuristic UI (Neura-style)
- ✅ Glassmorphism cards
- ✅ Gold glow accents
- ✅ Framer Motion animations
- ✅ API integration with skeleton loading
- ✅ Form validation (React Hook Form + Zod)
- ✅ Toast notifications (Sonner)
- ✅ Smooth scroll
- ✅ SEO metadata
- ✅ Scroll-triggered animations
