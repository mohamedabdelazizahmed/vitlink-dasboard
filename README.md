# 🏥 VetLink Dashboard

A premium, enterprise-grade administration dashboard built with Vue 3 and Vuetify 3. This project is the frontend companion to the VetLink Laravel API.

## 🚀 Tech Stack

- **Framework:** Vue 3 (Composition API)
- **Build Tool:** Vite
- **UI Library:** Vuetify 3 (Material Design 3)
- **State Management:** Pinia
- **Routing:** Vue Router
- **HTTP Client:** Axios
- **Containerization:** Docker (Node 22 LTS)

## 🛠️ Installation & Setup

### Using Docker (Recommended)

1. **Clone the repository**
2. **Configure environment:**
   ```bash
   cp .env.example .env
   ```
   Update `VITE_API_BASE_URL` in `.env` to point to your Laravel API.

3. **Start the application:**
   ```bash
   docker compose up -d
   ```

4. **Install dependencies:**
   ```bash
   docker compose exec app npm install
   ```

5. **Run development server:**
   ```bash
   docker compose exec app npm run dev
   ```

The application will be available at: `http://localhost:3000`

### Manual Setup (Local)

1. `npm install`
2. `npm run dev`

## 📂 Project Structure

```text
src/
├── api/          # Centralized Axios client & API modules (.mjs)
├── assets/       # Static assets (images, styles)
├── components/   # Reusable UI components
│   ├── common/   # Atomic components (BaseButton, BaseCard, etc.)
│   ├── forms/    # Form-specific components
│   └── layout/   # Layout components (Sidebar, Topbar)
├── composables/  # Shared business logic
├── layouts/      # Page wrappers (AuthLayout, DashboardLayout)
├── modules/      # Feature-based modules (auth, companies, etc.)
├── plugins/      # Vuetify, Router, Pinia configurations
├── router/       # Route definitions & Navigation guards
├── services/     # External service integrations
├── stores/       # Pinia state stores
├── themes/       # Vuetify theme configurations
└── views/        # Page components (Auth, Dashboard)
```

## 🔐 Authentication Flow

1. **Login:** Users authenticate via `/api/v1/auth/login`.
2. **Session:** Tokens are persisted in `localStorage`.
3. **Guard:** `router.beforeEach` validates the token and ensures the user has the `Admin` role.
4. **Auto-Logout:** Non-admin users or expired sessions are automatically redirected to `/login`.

## 🎨 Design System

- **Primary Palette:** Blue (#2563EB) and Baby Blue (#60A5FA).
- **Corners:** 12px-16px border radius for a modern, soft aesthetic.
- **Effects:** Subtle shadows and glassmorphism accents.
- **Themes:** Full Light/Dark mode support persisted in `localStorage`.
