# Harvestly - India's Farmer Marketplace

A production-ready Next.js application for Harvestly, a farmer marketplace platform connecting verified farmers directly with consumers, restaurants, and retailers.

## 🚀 Features

- **Next.js 15** with App Router
- **TypeScript** for type safety
- **Tailwind CSS v4** for styling
- **Next.js Font Optimization** (Lora & Manrope fonts)
- **SEO Optimized** with metadata and Open Graph tags
- **Production Ready** with optimized builds

## 📋 Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

## 🛠️ Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 🏗️ Project Structure

```
├── src/
│   ├── app/              # Next.js App Router
│   │   ├── layout.tsx     # Root layout with fonts & providers
│   │   ├── page.tsx       # Home page
│   │   └── providers.tsx  # Theme provider
│   ├── components/        # React components
│   │   ├── ui/           # UI component library
│   │   └── ...           # Feature components
│   ├── styles/           # Global styles
│   └── types/            # TypeScript types
├── next.config.ts        # Next.js configuration
├── tailwind.config.ts    # Tailwind configuration
└── tsconfig.json         # TypeScript configuration
```

## 🎨 Styling

The project uses:
- **Tailwind CSS v4** for utility-first styling
- **CSS Variables** for theming
- **next/font** for optimized font loading (Lora & Manrope)

## 🔧 Configuration

### Fonts
Fonts are loaded via `next/font` in `src/app/layout.tsx`:
- Lora (serif) - for headings
- Manrope (sans-serif) - for body text

### Theme
Theme configuration is handled by `next-themes` and can be found in `src/app/providers.tsx`.

## 📦 Key Dependencies

- **next** - React framework
- **react** & **react-dom** - UI library
- **tailwindcss** - CSS framework
- **next-themes** - Theme management
- **lucide-react** - Icons
- **sonner** - Toast notifications
- **@radix-ui** - UI primitives

## 🚢 Deployment

The app is ready for deployment on platforms like:
- **Vercel** (recommended for Next.js)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

Build the production bundle:
```bash
npm run build
```

## 📝 Notes

- All client components are marked with `"use client"` directive
- Images use Next.js `Image` component for optimization
- All imports have been cleaned (version tags removed)
- ESLint is configured but set to ignore during builds

## 🤝 Contributing

This is a production-ready Next.js conversion of the original React app. All components have been migrated to work with Next.js App Router.
