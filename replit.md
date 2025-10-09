# AIK Marketplace - Replit Configuration

## Overview

AIK Marketplace is a marketing website and AI agent marketplace platform built with Next.js. The platform enables users to discover, browse, and interact with AI agents across various categories. It features a modern, responsive design with dark/light mode support, search functionality, and content management through BaseHub CMS.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (October 2025)

### Manus AI Integration (Latest - October 9, 2025)
- **New /agent Page**: Created dedicated page for Manus AI task management
- **API Integration**: Full integration with Manus AI API (https://api.manus.ai)
  - Create AI tasks with custom prompts
  - Mode selection: Speed (fast execution) or Quality (high-quality results)
  - Real-time task creation and management
- **Implementation Files**:
  - `lib/manus.ts` - Manus API helper with comprehensive error handling
  - `app/api/manus/create-task/route.ts` - Next.js API route for task creation
  - `app/agent/page.tsx` - UI page with form, task history, and state management
- **Features**:
  - Response validation (task_id, task_title, task_url required)
  - Error normalization for consistent client-side handling
  - Race condition prevention with functional state updates
  - Conditional URL rendering to prevent broken links
  - Toast notifications for success/error feedback
  - Task history with delete functionality
- **Security**: API key managed via environment variable `MANUS_API_KEY`

### Header Critical UI/UX Improvements
- **Simplified Navigation**: Merged "Duyệt Agents" and "Hệ sinh thái" into single "Khám phá" dropdown for clearer information hierarchy
- **Button Styling System**: Established clear primary/secondary/tertiary hierarchy - Đăng ký (gradient primary), Đăng nhập (outline secondary), nav links (tertiary ghost)
- **Responsive Optimization**: Reduced search bar width, improved spacing, header now has better breathing room
- **Visual Consistency**: Simple navigation links (Bảng giá, Doanh nghiệp) now have clean styling without complex effects

### Header Responsive Design Improvements
- **Mobile UX**: Added search box to mobile menu for better mobile user experience
- **Responsive Layout**: Desktop search and language/theme controls now hidden on small screens (visible from lg breakpoint)
- **Mobile Menu**: Reorganized with search at top, settings section for language/theme controls, improved spacing and typography
- **Accessibility**: Added ARIA labels to search inputs, role="search" to search containers, aria-hidden to decorative icons, skip link for keyboard navigation
- **Touch Targets**: Mobile menu button uses proper icon size, all links have adequate tap targets (44x44px minimum)
- **Language Switcher**: Changed from flag emojis to text codes (VI/EN) for better accessibility

### BaseHub Integration Files
- Created `lib/basehub/fragments.ts` defining TypeScript interfaces for BaseHub content types (AuthorFragment, AvatarFragment)
- Created `lib/basehub/utils.ts` with helper functions for processing BaseHub content paths (getArticleSlugFromSlugPath)

## System Architecture

### Frontend Architecture

**Framework & Rendering Strategy**
- **Next.js 14+** with App Router and React Server Components (RSC)
- Static generation (`force-static`) with revalidation for optimal performance
- Client-side interactivity through selective 'use client' directives

**UI Component System**
- **shadcn/ui** component library built on Radix UI primitives
- **Tailwind CSS** for styling with custom design tokens and CSS variables
- Component variance authority (CVA) for type-safe component variants
- Custom font system using Geist and Geist Mono fonts

**State Management & Data Fetching**
- Custom React hooks for data fetching (`useAgents`, `useCategories`)
- Context API for theme management (BaseHubThemeProvider, SearchHitsProvider)
- Debounced search with client-side filtering and pagination

**Theming System**
- next-themes for dark/light mode switching
- Custom BaseHub theme provider with dynamic color generation
- CSS custom properties with semantic color mapping
- Support for accent colors and grayscale variations with opacity levels

### Backend Architecture

**Content Management**
- **BaseHub CMS** as the headless CMS for all content
- GraphQL-based data fetching with typed fragments
- Content types: pages, blog posts, changelog entries, AI agents
- Search functionality powered by BaseHub search API

**Data Layer**
- Fragment-based GraphQL queries for type safety
- Server-side data fetching in RSC components
- Static site generation with 30-minute revalidation
- Sitemap generation from BaseHub content

**Analytics & Tracking**
- Vercel Analytics integration
- Custom event tracking through BaseHub events API
- Page view tracking components

### External Dependencies

**Third-Party Services**
- **BaseHub** - Headless CMS and content management (Required: `BASEHUB_TOKEN` environment variable)
- **Vercel Analytics** - Web analytics and performance monitoring
- **Neon Database** - PostgreSQL database (package included but not actively used in visible code)

**Key NPM Packages**
- **basehub** - CMS SDK for content fetching, search, rich text rendering, and code blocks
- **next-themes** - Theme switching utility
- **@radix-ui** - Accessible UI component primitives (accordion, dialog, dropdown, navigation, etc.)
- **react-hook-form** & **@hookform/resolvers** - Form handling and validation
- **cmdk** - Command menu/search interface
- **culori** - Color manipulation for theme generation
- **embla-carousel** - Carousel/slider functionality
- **lucide-react** - Icon library
- **date-fns** - Date formatting utilities

**Development Configuration**
- TypeScript with strict mode enabled
- Custom path aliases (`@/*`) for cleaner imports
- PostCSS with Tailwind CSS and Autoprefixer
- Development server runs on port 5000 with 0.0.0.0 binding for container compatibility