# 3Tier Fitness Investment Pitch Deck

## Overview

This is an interactive, scroll-driven investor pitch deck for 3Tier Fitness India Pvt Ltd. Built as a single-page React application, it delivers a premium, Silicon Valley-style presentation experience with smooth animations and visual storytelling. The application presents the company's investment opportunity through 10 immersive sections featuring animated metrics, interactive cards, progress indicators, and scroll-based transitions powered by Framer Motion.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack**
- React 18 with TypeScript for type-safe component development
- Vite as the build tool and development server for fast hot-module replacement
- Wouter for lightweight client-side routing
- TanStack React Query for server state management
- Framer Motion for scroll-driven animations and transitions

**UI Component System**
- Radix UI primitives for accessible, unstyled base components
- shadcn/ui component library (New York style variant) for pre-built, customizable components
- Tailwind CSS for utility-first styling with custom design tokens
- Component aliases configured via TypeScript paths (`@/components`, `@/lib`, `@/hooks`)

**Design System**
- Custom color palette: Blue (trust/primary), Indigo (innovation), Orange (energy/growth)
- Typography: Inter (body) and Poppins (headlines) font families
- Spacing follows Tailwind's scale (4, 6, 8, 12, 16, 20, 24, 32)
- Full viewport sections (min-h-screen) with centered max-w-7xl containers
- Gradient backgrounds and animated visual elements throughout

**Animation Strategy**
- Scroll-based viewport animations using Framer Motion's `whileInView` and `useInView`
- Staggered animations with configurable delays for sequential reveals
- Animated counters with easing functions (ease-out-quart)
- Parallax effects and gradient position animations
- Interactive hover states on flip cards and KPI cards

**Key Custom Components**
- `GradientSection`: Full-screen sections with animated gradient backgrounds
- `AnimatedCounter`: Numbers that count up when scrolled into view
- `FlipCard`: Hover-triggered 3D card flips for interactive content
- `KPICard`: Metric display cards with icons and gradient text
- `TimelineItem`: Progress timeline elements with icons
- `ProgressBar`: Animated horizontal progress indicators
- `ScrollProgress`: Fixed progress bar tracking scroll position

### Backend Architecture

**Server Framework**
- Express.js server with TypeScript
- ESM module system throughout the codebase
- Development mode uses Vite middleware for HMR and instant updates
- Production builds serve static assets from dist/public

**Development Setup**
- Vite dev server proxied through Express in development
- Runtime error overlay for better debugging experience
- Request logging middleware tracking API response times
- CORS and JSON body parsing configured

**Storage Layer**
- In-memory storage implementation (MemStorage class)
- Interface-based storage abstraction (IStorage) for potential backend swapping
- User schema defined with Drizzle ORM types
- Ready for database integration via Drizzle with PostgreSQL

### External Dependencies

**Database (Configured, Not Yet Active)**
- Drizzle ORM v0.39.1 for type-safe database queries
- Drizzle Zod for schema validation
- Neon Database serverless driver (@neondatabase/serverless)
- Connection configured via DATABASE_URL environment variable
- Migration system ready (drizzle-kit) with schema at `shared/schema.ts`

**Build & Development Tools**
- esbuild for server-side bundling in production
- PostCSS with Tailwind CSS and Autoprefixer
- TypeScript with strict mode and ESNext target
- tsx for running TypeScript in development

**UI & Animation Libraries**
- 20+ Radix UI component primitives for accessibility
- Framer Motion for animations and gestures
- Lucide React for consistent iconography
- embla-carousel-react for carousel functionality
- cmdk for command palette patterns
- date-fns for date formatting

**Replit-Specific Integrations**
- @replit/vite-plugin-runtime-error-modal for error overlays
- @replit/vite-plugin-cartographer for code mapping
- @replit/vite-plugin-dev-banner for development indicators
- Conditional loading only in development within Replit environment

**Form & Validation**
- React Hook Form with @hookform/resolvers
- Zod for schema validation
- class-variance-authority for component variant management
- clsx and tailwind-merge for className utilities

**Session Management (Ready)**
- connect-pg-simple for PostgreSQL session storage
- Configured but not yet implemented in routes