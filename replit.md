# AIK Marketplace - Replit Configuration

## Overview

AIK Marketplace is a marketing website and AI agent marketplace platform built with Next.js. The platform features a modern, responsive design with dark/light mode support and Manus AI integration for task management.

## User Preferences

Preferred communication style: Simple, everyday language.

## Recent Changes (October 2025)

### BaseHub CMS Removal (Latest - October 17, 2025)
- **Complete BaseHub Removal**: Removed all BaseHub CMS dependencies and integration
- **Removed Components**: 
  - Blog and Changelog pages (were BaseHub-dependent)
  - All _sections components (were BaseHub-dependent)
  - Rich text and code snippet components
  - Search, avatar, and dark-light-image components
  - BaseHub theme provider and context
- **Simplified Homepage**: Created new static homepage with gradient hero section
- **Package Cleanup**: Uninstalled `basehub` package (removed 152 packages)
- **Files Deleted**:
  - `app/blog/*` - Blog pages and routes
  - `app/changelog/*` - Changelog pages and routes
  - `app/_sections/*` - All section components
  - `lib/basehub/*` - BaseHub fragments and utilities
  - `context/basehub-theme-provider.tsx`
  - `common/search/*`, `common/avatar.tsx`, `common/avatars-group.tsx`, `common/dark-light-image.tsx`
  - `components/rich-text/*`, `components/code-snippet/*`, `components/page-view/*`
- **Updated Files**:
  - `app/page.tsx` - New static hero section without BaseHub
  - `app/providers.tsx` - Removed BaseHub theme provider
  - `common/button.tsx` - Removed BaseHub Icon component
- **Current State**: App now runs without CMS, focusing on core Manus AI agent functionality

### Manus AI Integration (October 9, 2025)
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
- React hooks for state management
- Client-side state for Manus AI task history
- Form state management with controlled components

**Theming System**
- next-themes for dark/light mode switching
- CSS custom properties with semantic color mapping
- Tailwind CSS for styling with dark mode support

### Backend Architecture

**API Integration**
- **Manus AI API** integration for task creation and management
- Next.js API routes for server-side operations
- Environment-based API key management

**Data Layer**
- Server-side API calls in Next.js route handlers
- Client-side state management for task history
- Static site generation for marketing pages

### External Dependencies

**Third-Party Services**
- **Manus AI** - AI task management API (Required: `MANUS_API_KEY` environment variable)
- **Vercel Analytics** - Web analytics and performance monitoring

**Key NPM Packages**
- **next-themes** - Theme switching utility
- **@radix-ui** - Accessible UI component primitives (accordion, dialog, dropdown, navigation, select, etc.)
- **react-hook-form** & **@hookform/resolvers** - Form handling and validation
- **lucide-react** - Icon library
- **sonner** - Toast notifications
- **zod** - Schema validation

**Development Configuration**
- TypeScript with strict mode enabled
- Custom path aliases (`@/*`) for cleaner imports
- PostCSS with Tailwind CSS and Autoprefixer
- Development server runs on port 5000 with 0.0.0.0 binding for container compatibility