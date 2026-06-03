# Mercy — Portfolio Website

A production-ready Next.js 14 + Tailwind CSS portfolio website for a product designer.

## Tech Stack
- **Next.js 14** (App Router)
- **Tailwind CSS 3**
- **TypeScript**
- Google Fonts: Cormorant Garamond, DM Sans, Syne

## Brand Colors
- Deep Purple: `#1A1640`
- Mid Purple: `#26215C`
- Brand Purple: `#534AB7`
- Light Purple: `#AFA9EC`
- Pale Purple: `#EEEDFE`
- Black: `#0D0D0D`

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for production
```bash
npm run build
npm start
```

## Project Structure
```
src/
├── app/
│   ├── globals.css       # Global styles + Tailwind imports
│   ├── layout.tsx        # Root layout + metadata
│   └── page.tsx          # Home page (assembles all sections)
├── components/
│   ├── Navbar.tsx        # Sticky nav + mobile hamburger drawer
│   ├── Hero.tsx          # Full-screen hero section
│   ├── About.tsx         # About + skills + stats
│   ├── Work.tsx          # Work section wrapper
│   ├── CaseCard.tsx      # Expandable accordion case study card
│   ├── Process.tsx       # Design process + tools
│   ├── Contact.tsx       # Contact section
│   ├── Footer.tsx        # Footer
│   └── RevealOnScroll.tsx # Intersection observer reveal wrapper
└── data/
    └── content.ts        # All case study data + process steps
```

## Customizing Content

### Update case studies
Edit `src/data/content.ts` — each `CaseStudy` object has:
- `title`, `summary`, `problem`, `contributions`, `solutions`, `outcome`
- `screens` — array of `{ label, gradient }` for the screen mockups
- Replace gradient values with actual `<Image />` components when you have real screenshots

### Add real screenshots
In `CaseCard.tsx`, replace the `.screen-mock` divs with:
```tsx
import Image from "next/image";
<Image src="/screens/idcode-dashboard.png" alt="Dashboard" fill className="object-cover" />
```

### Update contact info
Edit `src/components/Contact.tsx` — replace `mercy@example.com` and social links.

### Deploy to Vercel
```bash
npx vercel
```
Or connect your GitHub repo at [vercel.com](https://vercel.com).
