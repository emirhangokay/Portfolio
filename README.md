# Next.js 14 Portfolio Template

Modern, responsive portfolio website template built with Next.js 14, Tailwind CSS, and Framer Motion.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Language:** TypeScript
- **Deployment:** Vercel

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm / yarn / pnpm

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx       # Root layout with metadata & providers
│   ├── page.tsx         # Main page (section assembly)
│   └── globals.css      # Global styles, custom scrollbar
├── components/
│   ├── Navbar.tsx       # Sticky nav with TR/EN toggle
│   ├── Hero.tsx         # Hero with typing animation
│   ├── About.tsx        # About + tech stack grid
│   ├── Experience.tsx   # Timeline
│   ├── Projects.tsx     # Project cards grid
│   ├── Education.tsx    # Education cards
│   ├── Contact.tsx      # Contact form
│   ├── Footer.tsx       # Footer
│   └── ui/
│       ├── Button.tsx   # Reusable button
│       ├── Card.tsx     # Reusable card
│       └── Badge.tsx    # Tech badge
├── lib/
│   ├── constants.ts     # ⭐ All static content / data — edit this!
│   └── i18n.ts          # TR/EN translations + LanguageContext
public/
├── images/
│   └── placeholder.svg  # Replace with your project screenshots
└── cv/                  # Place your CV PDF here as "cv.pdf"
```

## Customization

### 1. Personal Info & Content

All content is centralized in `src/lib/constants.ts`. Edit this single file to update:

- Personal info (name, email, phone, social links)
- About section text
- Tech stack list
- Experience timeline
- Projects
- Education

### 2. Colors

Edit `tailwind.config.ts` to change the color scheme:

```ts
accent: "#E94560",      // red accent
secondary: "#0F3460",   // dark blue
background: "#0A0A0F",  // dark background
```

### 3. Translations

TR/EN strings are in `src/lib/i18n.ts`. The default language is Turkish.

### 4. Adding Your CV

Place your CV file at `public/cv/cv.pdf`. The "CV İndir" button links to it automatically.

### 5. Profile Photo

Add your photo to `public/images/profile.jpg` and update the `src` in `src/components/Hero.tsx`.

## Deployment on Vercel

1. Push your code to a GitHub repository.
2. Go to [vercel.com](https://vercel.com) and import your repository.
3. Vercel auto-detects Next.js — click **Deploy**.
4. Done! Your portfolio is live.

## License

MIT
