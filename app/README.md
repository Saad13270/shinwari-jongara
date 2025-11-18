# Shinwari Jongara Web Experience

React + Tailwind front-end scaffold that implements the structure described in `PRD.md` for the Shinwari Jongara restaurant platform.

## Tech
- React 18 with Vite
- Tailwind CSS (brand colors Red `#D30000`, Black `#000000`, White `#FFFFFF`)
- InstantDB client stubs (`@instantdb/react`)
- React Router 6 for multipage flows

## Structure
- `src/components` – modular UI blocks for home, menu, cart, reservations, gallery, contact, admin, and kitchen flows.
- `src/pages` – route-level pages for customer, admin, and kitchen experiences.
- `src/hooks` – shared providers (`useCart`, `useTheme`, `useInstantClient`).
- `src/db` – InstantDB client, schema, and sample seeds.
- `src/styles` – CSS variables & animations that enforce the brand theme.
- `src/routes/router.jsx` – React Router tree with all navigable screens.

## Getting Started
```bash
cd app
npm install
npm run dev
```

Configure an `.env` with `VITE_INSTANTDB_APP_ID` before wiring the live InstantDB backend.
