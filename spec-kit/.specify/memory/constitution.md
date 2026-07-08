<!--
Sync Impact Report:
- Version change: Template -> 1.0.0
- Added sections: Core Principles (1-15), Decision Process
- Modified principles: N/A (Initial adoption)
- Templates requiring updates:
  - .specify/templates/plan-template.md ✅ updated (Folder organization)
- Follow-up TODOs: None.
-->
# VetLink Dashboard Constitution

## Core Principles

### Principle 1 — Design System First
All UI must follow Material Design 3. Designs should feel comparable in quality to modern SaaS products such as Stripe, Linear, Notion, Vercel, and GitHub. The objective is to apply their design principles: strong visual hierarchy, generous whitespace, consistent spacing, minimal visual noise, clear typography, and predictable interactions. Never introduce inconsistent UI patterns.

### Principle 2 — Vuetify Before Custom Components
Always use Vuetify components before creating custom implementations. Prefer VCard, VBtn, VDataTable, VTextField, VDialog, VMenu, VNavigationDrawer, VTabs, VList, VAlert, and VSkeletonLoader. Custom components should extend—not replace—the design system.

### Principle 3 — Component Architecture
Every component must have a single responsibility. Follow Atomic Design whenever practical. Organize components into reusable layers. Business logic must never be mixed with presentation logic. Large components should be decomposed into reusable pieces.

### Principle 4 — Vue Standards
Every component must use Vue 3, `<script setup>`, Composition API, and strict TypeScript. Avoid Options API, `any` types, duplicated logic, and unnecessary watchers. Prefer composables, computed properties, and reusable utilities.

### Principle 5 — Code Quality
Every implementation must follow SOLID, DRY, KISS, and Separation of Concerns. Avoid inline styles, duplicated components, magic values, and deeply nested components. Code should be self-explanatory.

### Principle 6 — Existing Project First
Before creating new code, always inspect the existing project. Reuse components, composables, services, stores, layouts, utilities, and types. Never introduce a second implementation of an existing pattern.

### Principle 7 — Responsive by Default
Every page must support Mobile, Tablet, Desktop, and Large Desktop. Use Vuetify's responsive grid. Avoid horizontal scrolling. Maintain usability across all breakpoints.

### Principle 8 — Accessibility
Every feature must satisfy WCAG AA. Requirements include keyboard navigation, focus visibility, semantic HTML, ARIA where required, sufficient color contrast, accessible forms, and accessible dialogs. Accessibility is mandatory.

### Principle 9 — Visual Consistency
Use an 8px spacing system. Maintain consistent margins, padding, typography, border radius, elevation, icon sizes, and button sizes. Never use arbitrary spacing values.

### Principle 10 — Theme Support
Every component must support Light Mode and Dark Mode. Never hardcode colors. Always use Vuetify theme tokens.

### Principle 11 — Performance
Optimize for production. Prefer lazy-loaded routes, code splitting, computed properties, pagination, and virtualization for large datasets. Avoid unnecessary rendering.

### Principle 12 — API Integration
Laravel APIs are the source of truth. API logic belongs in service layers. UI components must not directly contain networking logic. Handle loading, empty states, retries, and error states consistently.

### Principle 13 — Folder Organization
Organize by feature. Recommended structure:
- components/
- features/
- pages/
- layouts/
- stores/
- composables/
- services/
- types/
- utils/
- assets/
Avoid dumping unrelated components into shared folders.

### Principle 14 — UI Review
Before completing any implementation, review visual hierarchy, spacing, typography, responsiveness, accessibility, consistency, maintainability, and performance. If improvements are found, apply them before presenting the solution.

### Principle 15 — Enterprise Standard
Every generated implementation should appear production-ready. Never generate placeholder layouts, unfinished interfaces, inconsistent spacing, or demo-quality dashboards. Every dashboard should look suitable for deployment in a commercial enterprise SaaS application.

## Decision Process

Before implementing any feature, the AI must:
1. Understand the requested feature.
2. Analyze the existing project.
3. Identify reusable components.
4. Preserve existing architecture.
5. Follow all constitutional principles.
6. Validate accessibility.
7. Validate responsiveness.
8. Review UI quality.
9. Optimize performance.
10. Deliver production-ready code.

Constitutional principles take precedence over implementation convenience. Any proposed solution that violates these principles must be revised before completion.

## Governance

This constitution serves as the foundational set of rules for the VetLink Dashboard project. All development must align with these principles. Amendments require a review of the impact on existing features and a version bump according to semantic versioning.

**Version**: 1.0.0 | **Ratified**: 2026-06-30 | **Last Amended**: 2026-06-30
