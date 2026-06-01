# 🍽️ Jod (جود) — Digital Menu Web Application

A high-performance, bilingual (Arabic/English) digital menu for **Jod Restaurant**, featuring a full Admin Panel for content management. Built with Next.js 15, TypeScript, Tailwind CSS, and Neon PostgreSQL.

## ✨ Features

### Public Menu (User-Facing)
- **Bilingual** — Arabic (RTL) & English (LTR) with smooth switching
- **Responsive** — Mobile-first design, works perfectly on all devices
- **Dynamic Categories** — Horizontal scrollable category nav with sticky behavior
- **Product Cards** — Image, name, "Starting from" price, description, calories badge
- **Variant Selector** — Modal with size/price selection (e.g., 100g = 10 SAR, 200g = 15 SAR)
- **Appetizing Design** — Cream/White background, gold/orange accents, clean typography
- **Social Icons Visible** — In header on desktop, floating bar on mobile (NOT hidden at bottom)
- **Performance-Optimized** — Next.js Image optimization, lazy loading, fast LCP

### Admin Panel
- **Secure Login** — Password-protected with JWT
- **Categories CRUD** — Add, edit, delete menu categories
- **Products CRUD** — Full product management with bilingual fields
- **Dynamic Variants** — Add multiple sizes/prices per product (unlimited variants)
- **Image Upload** — Server-side image upload for products and hero
- **Settings** — Update hero image, restaurant bio, and social media links
- **Lightweight** — Server actions, no heavy state libraries, fast form handling

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS 3 |
| Database | Neon (PostgreSQL) |
| ORM | Prisma |
| Auth | jose (JWT) + bcryptjs |
| Validation | zod (schema) |
| Icons | Custom SVG (no heavy icon library) |

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Cream | `#FEFCF7` | Background |
| Cream Dark | `#F5F0E8` | Subtle borders, hover states |
| Charcoal | `#2D2A26` | Primary text |
| Charcoal Light | `#4A4743` | Secondary text |
| Gold | `#C8923A` | Primary accent, buttons |
| Gold Light | `#E8C97A` | Subtle gold highlights |
| Burnt Orange | `#D4783B` | Secondary accent |

## 📁 Project Structure

```
jod-menu/
├── prisma/
│   ├── schema.prisma       # Database schema (Neon PostgreSQL)
│   └── seed.ts             # Seed script with sample data
├── public/
│   ├── images/
│   │   └── default-hero.svg # Default hero background
│   └── uploads/            # Admin-uploaded images
├── src/
│   ├── app/
│   │   ├── [lang]/           # Dynamic lang routing (ar/en)
│   │   │   ├── page.tsx      # Public menu homepage
│   │   │   ├── MenuClient.tsx # Client-side menu logic
│   │   │   ├── layout.tsx    # Public layout
│   │   │   └── admin/
│   │   │       ├── login/    # Admin login page
│   │   │       └── dashboard/
│   │   │           ├── layout.tsx      # Auth-protected layout
│   │   │           ├── Sidebar.tsx     # Admin navigation
│   │   │           ├── page.tsx        # Dashboard overview
│   │   │           ├── categories/     # Categories CRUD
│   │   │           ├── products/       # Products CRUD
│   │   │           └── settings/       # Settings page
│   │   ├── layout.tsx       # Root layout
│   │   ├── page.tsx         # Redirect to /ar
│   │   └── globals.css
│   ├── components/
│   │   └── ui/              # Reusable UI components
│   │       ├── Logo.tsx      # Jod SVG logo
│   │       ├── Header.tsx    # Hero section with social icons
│   │       ├── SocialBar.tsx # Social media icons
│   │       ├── CategoryNav.tsx # Sticky category navigation
│   │       ├── ProductCard.tsx # Product card component
│   │       ├── ProductModal.tsx # Product detail modal
│   │       └── Footer.tsx    # Footer with categories & social
│   ├── lib/
│   │   ├── prisma.ts        # Prisma client singleton
│   │   ├── auth.ts          # JWT auth utilities
│   │   ├── i18n.ts          # Internationalization helpers
│   │   ├── settings.ts      # Settings fetcher
│   │   ├── upload.ts        # Server action for image upload
│   │   └── actions/         # Server actions (CRUD)
│   ├── i18n/
│   │   ├── ar.ts            # Arabic translations
│   │   └── en.ts            # English translations
│   └── types/
│       └── index.ts          # TypeScript type definitions
├── tailwind.config.ts
├── tsconfig.json
├── next.config.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- **Node.js** 18+ 
- **Neon PostgreSQL** database ([neon.tech](https://neon.tech) — free tier works)
- **npm** or **pnpm**

### 1. Clone & Install

```bash
cd jod-menu
npm install
```

### 2. Set Up Neon Database

1. Go to [neon.tech](https://neon.tech) and create a free PostgreSQL database
2. Copy the connection string (looks like `postgresql://user:pass@ep-....aws.neon.tech/dbname?sslmode=require`)
3. Create a `.env` file:

```bash
cp .env.example .env
```

4. Edit `.env`:

```env
# Neon connection (pooled - for Prisma)
DATABASE_URL="postgresql://user:pass@ep-....aws.neon.tech/jod-menu?sslmode=require"

# Direct connection (for migrations, with PgBouncer disabled)
DIRECT_URL="postgresql://user:pass@ep-....aws.neon.tech/jod-menu?sslmode=require&pgbouncer=false"

# JWT secret for admin auth
JWT_SECRET="generate-a-random-secret-string-here"
```

> **⚠️ Important:** The `DIRECT_URL` must have `&pgbouncer=false` appended. Prisma migrations require a direct connection (not pooled).

### 3. Push Schema & Seed

```bash
# Generate Prisma client
npx prisma generate

# Push schema to Neon (creates all tables)
npx prisma db push

# Seed the database with sample data
npm run db:seed
```

This creates:
- Admin user: `admin` / `admin123`
- 6 categories (Chicken, Meat, Pizza, Drinks, Desserts, Appetizers)
- 15 products with size variants

### 4. Run Development Server

```bash
npm run dev
```

Visit:
- **Public Menu:** [http://localhost:3000/ar](http://localhost:3000/ar) (Arabic) or [http://localhost:3000/en](http://localhost:3000/en) (English)
- **Admin Panel:** [http://localhost:3000/ar/admin/login](http://localhost:3000/ar/admin/login)

### 5. Login to Admin

```
Username: admin
Password: admin123
```

⚠️ **Change the password immediately** after first login by updating the `admins` table or re-running a modified seed.

## 📊 Database Schema

```
categories
├── id (PK)
├── nameAr
├── nameEn
├── sortOrder
└── products → Product[]

products
├── id (PK)
├── categoryId (FK → categories)
├── nameAr / nameEn
├── descAr / descEn
├── calories
├── imageUrl
├── isFeatured
└── variants → ProductVariant[]

product_variants
├── id (PK)
├── productId (FK → products)
├── sizeName      # e.g., "100g", "Small", "Family"
└── price         # Decimal(10,2) in SAR

settings
├── id (PK)
├── key           # Unique setting key
└── value         # Setting value

admins
├── id (PK)
├── username      # Unique
└── password      # bcrypt hash
```

## 🔧 Customization

### Change Colors
Edit `tailwind.config.ts` — colors are under `theme.extend.colors`.

### Add Translations
Edit `src/i18n/ar.ts` and `src/i18n/en.ts` with new keys.

### Change Logo
Modify the SVG in `src/components/ui/Logo.tsx`.

## 📱 Deployment

### Deploy to Vercel

1. Push to GitHub
2. Import in Vercel
3. Add environment variables (`DATABASE_URL`, `DIRECT_URL`, `JWT_SECRET`)
4. Deploy

### Database
Keep using Neon. The free tier supports up to 0.5 GB storage and is perfect for a digital menu.

## 🎯 Key Design Decisions

| Issue | Solution |
|-------|----------|
| "Social media hidden at bottom" | Social icons in header (desktop) + floating bar (mobile) |
| "Colors & browsing heavy/slow" | Light cream + gold palette; lazy loading; optimized images; server components |
| "Need quantities for one item" | `ProductVariants` table with dynamic size/price selection in modal |
| "Admin panel heavy & slow" | Server actions (no API routes); minimal client JS; Prisma for efficient queries |
| "No cart/payment" | Display-only menu; clean, distraction-free experience |

## 📝 License

Created for **Jod Restaurant**. Private use.

---

Built with ❤️ using Next.js, Tailwind CSS, and Neon PostgreSQL.
