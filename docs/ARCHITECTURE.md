# Architecture

## 1. Architectural Overview

The portfolio follows a component-based frontend architecture built with React and TypeScript.

The application separates layout components, reusable UI components, page sections, route handling, and global styling.

The current architecture is frontend-only. No backend services or API integrations are required by the portfolio's current functionality.

## 2. Technology

- React 19 — component rendering and UI composition.
- TypeScript — static typing.
- Vite 8 — development server and production bundler.
- CSS3 — component-level and global styling.
- Lucide React — interface icons.

## 3. Application Structure

The primary application source is located in `frontend/src/`.

```text
src/
├── components/
│   ├── layout/
│   │   ├── SiteHeader.tsx
│   │   ├── SiteHeader.css
│   │   ├── SiteFooter.tsx
│   │   └── SiteFooter.css
│   └── ui/
│       ├── ActionButton.tsx
│       └── ActionButton.css
│
├── sections/
│   ├── Hero/
│   ├── Projects/
│   ├── Skills/
│   └── Contact/
│
├── routes/
│   ├── pages/
│   │   └── SentinelCaseStudy/
│   └── sections/
│
├── styles/
│   ├── tokens.css
│   ├── typography.css
│   ├── global.css
│   └── utilities.css
│
├── App.tsx
├── main.tsx
└── routeConfig.ts
```

## 4. Application Entry Point

`main.tsx` is responsible for:

- Importing global stylesheets.
- Locating the application root element.
- Initializing the React root.
- Rendering the application inside React Strict Mode.

`App.tsx` composes the shared layout and route content.

## 5. Routing

Routing is handled through a lightweight custom route resolver in `routeConfig.ts`.

Supported routes:

| Route | Purpose |
|---|---|
| `/` | Main portfolio |
| `/projects/sentinel` | Sentinel case study |
| Other paths | Not-found page |

The application uses browser pathname resolution rather than a dedicated routing library.

Vercel rewrite configuration supports client-side route fallback.

## 6. Component Architecture

### Layout Components

- `SiteHeader` — primary navigation and responsive navigation menu.
- `SiteFooter` — footer and return-to-home navigation.

### Reusable UI Components

- `ActionButton` — reusable link-based action component with visual variants.

### Page Sections

- `Hero` — introduction and resume access.
- `Projects` — completed and upcoming project presentations.
- `Skills` — categorized technical skills.
- `Contact` — professional contact links.

### Case Study

- `SentinelCaseStudy` — dedicated project case-study page.

## 7. Styling Architecture

Styling is separated into global design foundations and component-specific stylesheets.

| Stylesheet | Responsibility |
|---|---|
| `tokens.css` | Colour palette, spacing, borders, shadows and layout tokens |
| `typography.css` | Font families and typography foundations |
| `global.css` | Global resets, accessibility and document-level styling |
| `utilities.css` | Shared layout utilities |

Individual components and sections maintain their own CSS files.

## 8. State Management

The application uses React's built-in state and effect mechanisms where required.

Project expansion and responsive navigation interactions are managed locally within their respective components.

No external state-management library is currently necessary.

## 9. Responsive Design and Accessibility

The interface adapts to desktop and mobile screen sizes.

Accessibility considerations include:

- Semantic HTML structure.
- Accessible navigation labels.
- Keyboard-visible focus indicators.
- Appropriate alternative text for meaningful images.
- Reduced-motion support.
- Accessible interactive project expansion controls.

## 10. Architectural Decisions

- Component-based architecture for separation of concerns.
- Lightweight route resolution instead of a routing dependency.
- CSS design tokens for consistent styling.
- Local component state instead of unnecessary global state.
- Frontend-only architecture until a project-specific backend requirement emerges.

## 11. Future Extension

A backend may be introduced later if specific portfolio projects require server-side functionality or API integration.

Any future backend should be designed around those actual requirements rather than maintaining unnecessary services.