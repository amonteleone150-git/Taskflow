# Taskflow Design System

## Overview

Taskflow uses a clean, readable interface focused on everyday task management and
calendar planning. The palette is blue-purple-gray, with blue reserved for
interactive elements and navigation, purple for secondary accents, and semantic
colors for states. Every token is defined in `src/app/globals.css` and supports
both light and dark themes.

---

## Colors

Light theme values (`:root` in `globals.css`):

- **Primary** (`#2563EB`): links, active navigation, primary CTAs
- **Primary hover** (`#1D4ED8`)
- **Primary soft** (`#EFF6FF`): active navigation background, subtle highlights
- **Secondary** (`#7C3AED`): non-interactive accents
- **Foreground** (`#18181B`): main text
- **Muted** (`#6B7280`): body copy and metadata
- **Muted strong** (`#52525B`): labels and secondary actions
- **Subtle** (`#71717A`): helper text and captions
- **Background** (`#FAFAFA`): page background
- **Surface** (`#FFFFFF`): cards, panels, inputs
- **Surface muted** (`#F4F4F5`): hovers, segmented controls
- **Border** (`#E4E4E7`) / **Border subtle** (`#F4F4F5`) / **Input hover** (`#D4D4D8`)
- **Success** (`#16A34A`) / **Success soft** (`#F0FDF4`)
- **Warning** (`#CA8A04`) / **Warning soft** (`#FFF7ED`)
- **Error** (`#DC2626`) / **Error strong** (`#B91C1C`) / **Error soft** (`#FEF2F2`)

Dark theme values are defined under `.dark` using the same token names, so
components only consume semantic tokens (for example `bg-surface`, `text-muted`,
`border-border`) and never hard-code colors.

---

## Typography

- **Display / UI headings**: Plus Jakarta Sans (`--font-display`)
- **Body**: Inter (`--font-sans`)
- **Code and numeric counters**: Fira Code (`--font-mono`)

Sizes in use:

- **Display**: 40px extra-bold, 1.15 line height, 0.02em tracking
- **Page headline**: 30px bold, 1.2 line height, 0.01em tracking
- **Subhead**: 22px semibold, 1.3 line height
- **Body large**: 18px regular, 1.7 line height
- **Body**: 16px regular, 1.7 line height
- **Body small**: 14px regular, 1.6 line height
- **Caption**: 12px medium, 1.4 line height
- **Overline**: 11px semibold, uppercase, 0.08em tracking

---

## Spacing and layout

- **Base unit**: 8px; scale `4 / 8 / 16 / 24 / 32 / 48 / 64 / 96px`
- **Content max-width**: `max-w-3xl` for task, dashboard and info pages;
  `max-w-5xl` for the calendar; `max-w-md` for auth pages
- **Card padding**: 24px (`p-6`), compact cards 16px (`p-4`)
- **Button padding**: medium `10px 20px`, small `8px 14px`, large `14px 28px`
- **Input height**: 42px, radius 8px

---

## Border radius

- **Small** (4px): badges, calendar events, inline controls
- **Medium** (8px): cards, buttons, inputs, panels
- **Large** (12px): popovers, modal containers
- **XL** (16px): hero/CTA cards
- **Full** (9999px): pills, avatars, color swatches, progress bars

---

## Elevation

- **Subtle**: `0 1px 2px rgb(0 0 0 / 0.04)` — cards at rest
- **Medium**: `0 4px 12px rgb(0 0 0 / 0.06)` — hovered cards, dropdowns
- **Large**: `0 12px 32px rgb(0 0 0 / 0.1)` — modals and popovers
- **Overlay**: `bg-black/35` in light theme, `dark:bg-black/60` in dark theme

---

## Components

### Buttons

Defined in `src/components/ui/button.tsx` with `buttonClass()` helper for links
styled as buttons.

- **Primary**: primary fill, white text, `hover:bg-primary-hover`
- **Secondary**: surface fill, primary border and text, `hover:bg-primary-soft`
- **Outline**: surface fill, border, muted text
- **Ghost**: transparent fill, muted text, `hover:bg-surface-muted`
- **Danger**: error fill, white text
- **Sizes**: `sm` (38px), `md` (42px), `lg` (46px), `responsive` (full width on
  mobile, 38px auto on `sm+`)
- **Disabled**: 40% opacity, not-allowed cursor
- All interactive elements use visible `focus-visible` outlines.

### Cards

Defined in `src/components/ui/card.tsx` via `Card` and the `cardSurface` class
(`rounded-lg border border-border-subtle bg-surface shadow-subtle`).
Hoverable cards add `transition-shadow hover:shadow-medium`.

### Inputs

Defined in `src/components/ui/text-field.tsx` (`TextField`, `Textarea`,
`inputClass`, `selectClass`).

- Default: 1px `border`, surface fill
- Hover: 1px `input-hover`
- Focus: primary border with a 1px primary ring
- Error: error border/ring and error helper text
- Disabled: subtle border, page background, subtle text
- Labels sit above the field with 6px gap; errors/helpers are linked via
  `aria-describedby` and `aria-invalid`.

### Badges and chips

- **Badge**: pill with primary-soft background, primary-15 border, uppercase
  11px semibold accent text.
- **Priority chips**: 4px radius, semantic soft background and strong text
  (`success`, `warning`, `error`).
- **Filter tabs**: segmented control on `surface-muted`; active item uses
  `bg-primary-soft text-accent`.
- **Event colors**: blue, green, yellow, red, purple, pink, orange, teal via
  `eventColorOptions`; each event color is shown in the picker.

### Lists and checkboxes

- Task rows use 1px `border-subtle` dividers, hover `surface-muted`, and
  compact inline actions that appear on hover/focus on desktop.
- Checkboxes are 16px with 4px radius and 1.5px `input-hover` border; checked
  state uses primary fill and white checkmark.
- Progress bar: 8px tall pill track with primary fill and accessible
  `role="progressbar"` values.

### Modal

Event create/edit modal uses a fixed overlay, surface panel with `shadow-large`,
`rounded-2xl`, and scrolls inside `max-h-[calc(100dvh-...)]` on small screens.
Primary action is on the right; cancel and delete use secondary/danger styles.

### Calendar

FullCalendar views are styled through `src/components/calendar/fullcalendar.css`
using the same semantic tokens: borders, surface backgrounds, today highlight,
event chips, list/agenda rows, popovers and weekday headers all follow light
and dark themes.

### Mobile

- Header: su schermi piccoli logo, tema e pulsante hamburger; il menu si apre
  sotto l'header con le voci di navigazione impilate e le azioni account, e si
  chiude al cambio pagina o con Escape. Su `sm+` torna la navigazione orizzontale.
- Touch target: controlli interattivi almeno 40–44px su mobile, input e
  selettori 44px (`h-11`) con testo 16px per evitare lo zoom automatico su iOS.
- Task: checkbox e azioni più grandi, chip priorità compatta, form con
  selettore e pulsante sulla stessa riga.
- Calendario: toolbar impilata con viste a griglia, celle e righe agenda più
  alte, popover limitato alla viewport.
- Modale eventi: bottom sheet su mobile con area contenuti scorrevole, azioni
  fisse in basso e chiusura con tap sullo sfondo o tasto Escape.
- Spaziature e tipografia dei titoli si riducono di un gradino su mobile
  (`p-5`, `text-2xl`) mantenendo invariate le proporzioni su `sm+`.

### Theme

The theme is applied before paint by an inline script in `src/app/layout.tsx`
using the `taskflow-theme` localStorage key. `ThemeToggle` updates the
`dark` class on `<html>` and saves the chosen theme.

---

## Do's and Don'ts

1. **Do** consume semantic tokens from `globals.css` instead of raw hex values
   in components.
2. **Do** reuse the primitives in `src/components/ui/` (`Button`, `IconButton`,
   `Card`, `Badge`, `TextField`, icons).
3. **Do** keep blue for interactive/navigation elements and purple for accents.
4. **Do** provide visible focus styles, labels and `aria-*` attributes for all
   controls.
5. **Do** keep body text at comfortable line heights (1.6–1.7).
6. **Don't** nest interactive elements (for example a button inside a link).
7. **Don't** hide essential actions behind hover-only states on touch devices.
8. **Don't** introduce colors or shadows outside the token scale without
   updating `globals.css` and this document.
