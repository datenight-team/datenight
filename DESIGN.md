---
name: Date Night
description: A warm, lamplit watchlist for two people choosing tonight's film together.
colors:
  background: "oklch(97% 0.018 75)"
  foreground: "oklch(24% 0.02 50)"
  card: "oklch(99% 0.007 75)"
  primary: "oklch(58% 0.15 55)"
  primary-foreground: "oklch(100% 0 0)"
  accent: "oklch(95.5% 0.02 72)"
  muted: "oklch(94% 0.008 70)"
  muted-foreground: "oklch(46% 0.02 50)"
  border: "oklch(89% 0.02 68)"
  destructive: "oklch(60% 0.13 25)"
  rose: "oklch(60% 0.13 25)"
  rose-bg: "oklch(94% 0.04 25)"
  success: "oklch(54% 0.11 150)"
  success-bg: "oklch(93% 0.045 150)"
  queued: "oklch(50% 0.09 255)"
  queued-bg: "oklch(93% 0.03 255)"
  downloading: "oklch(52% 0.1 55)"
  downloading-bg: "oklch(94% 0.045 70)"
  violet: "oklch(56% 0.14 300)"
  violet-bg: "oklch(93% 0.035 300)"
  header: "oklch(24% 0.02 50)"
  background-dark: "oklch(22% 0.014 55)"
  foreground-dark: "oklch(93% 0.01 70)"
  card-dark: "oklch(27% 0.016 55)"
  primary-dark: "oklch(62% 0.15 55)"
  accent-dark: "oklch(32% 0.018 55)"
  muted-dark: "oklch(33% 0.012 55)"
  muted-foreground-dark: "oklch(65% 0.015 60)"
  border-dark: "oklch(37% 0.02 55)"
  destructive-dark: "oklch(58% 0.16 20)"
  rose-dark: "oklch(75% 0.13 25)"
  rose-bg-dark: "oklch(32% 0.06 25)"
  success-dark: "oklch(72% 0.11 150)"
  success-bg-dark: "oklch(30% 0.05 150)"
  queued-dark: "oklch(78% 0.08 255)"
  queued-bg-dark: "oklch(30% 0.04 255)"
  downloading-dark: "oklch(78% 0.09 55)"
  downloading-bg-dark: "oklch(32% 0.05 70)"
  violet-dark: "oklch(76% 0.12 300)"
  violet-bg-dark: "oklch(30% 0.05 300)"
  header-dark: "oklch(16% 0.014 55)"
typography:
  headline:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 700
    lineHeight: "32px"
    letterSpacing: "normal"
  dialog-title:
    fontFamily: "Bricolage Grotesque, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 600
    lineHeight: "18px"
    letterSpacing: "-0.45px"
  title:
    fontFamily: "Work Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: "20px"
    letterSpacing: "normal"
  body:
    fontFamily: "Work Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: "20px"
    letterSpacing: "normal"
  label:
    fontFamily: "Work Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 600
    lineHeight: "16px"
    letterSpacing: "normal"
rounded:
  base: "4px"
  sm: "10px"
  md: "12px"
  lg: "14px"
  xl: "12px"
  2xl: "16px"
  full: "9999px"
spacing:
  "0.5": "2px"
  "1.5": "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "6": "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  button-primary-sm:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  button-outline:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "0 12px"
    height: "36px"
  button-outline-hover:
    backgroundColor: "{colors.accent}"
  button-destructive:
    backgroundColor: "{colors.destructive}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.md}"
    padding: "8px 16px"
    height: "40px"
  filter-chip:
    backgroundColor: "{colors.card}"
    textColor: "{colors.muted-foreground}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  filter-chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  status-pill-ready:
    backgroundColor: "{colors.success-bg}"
    textColor: "{colors.success}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "2px 8px"
  movie-row:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.xl}"
    padding: "12px 16px"
  input:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.md}"
    padding: "8px 12px"
    height: "40px"
  nav-item-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
---

# Design System: Date Night

## Overview

**Creative North Star: "The Living Room Screening"**

Date Night should feel like the room where the film gets watched: lamplight, a couch and two people deciding together. Warm cream or deep brown surfaces sit quietly behind the posters, and one burnt-orange accent shows what to do next. Corners are soft, type is plain and friendly, and nothing on the page is louder than the film.

Light and dark are equal partners. Cream is the room with the lamps on, and brown is the same room once the film starts. Both are warm, and neither is a fallback for the other.

The system rejects three looks. It is not a streaming service, with black backgrounds, oversized hero art and endless carousels. It is not a media-server admin panel, with dense tables and technical chrome. It is not a Valentine's card, with pink gradients and scattered hearts.

**Key Characteristics:**

- Warm neutrals in both themes, with no pure black or cold gray surfaces.
- One burnt-orange accent for action and current location.
- Posters supply the strongest color on the page.
- Soft corners, thin warm borders and very light shadows.
- Compact, plain type that is easy to scan.
- Line icons from one family (Lucide), not emoji.

## Colors

A lamplit palette: warm cream and brown neutrals, one burnt-orange accent, and small tinted signals for status. Values below are light / dark.

### Primary

- **Lamplight Orange** (`oklch(58% 0.15 55)` / `oklch(62% 0.15 55)`): primary buttons, the current navigation item, the selected filter, list positions, inline links and focus rings.

### Neutral

- **Warm Cream / Dim Room** (`oklch(97% 0.018 75)` / `oklch(22% 0.014 55)`): the page background, dialogs, and the wells set inside cards.
- **Paper / Walnut** (`oklch(99% 0.007 75)` / `oklch(27% 0.016 55)`): cards, rows, the sidebar, the bottom bar and the search field.
- **Coffee Ink / Soft Linen** (`oklch(24% 0.02 50)` / `oklch(93% 0.01 70)`): headings, film titles and main text.
- **Faded Ink** (`oklch(46% 0.02 50)` / `oklch(65% 0.015 60)`): year, runtime, descriptions, hints and idle navigation.
- **Oat Hover** (`oklch(95.5% 0.02 72)` / `oklch(32% 0.018 55)`): hover backgrounds and the current Settings link.
- **Quiet Fill** (`oklch(94% 0.008 70)` / `oklch(33% 0.012 55)`): skeletons, poster placeholders, settings headers and neutral pills.
- **Seam** (`oklch(89% 0.02 68)` / `oklch(37% 0.02 55)`): borders, dividers and the off state of switches.
- **Header Brown** (`oklch(24% 0.02 50)` / `oklch(16% 0.014 55)`): the mobile header only.

### Status

Each status pairs a text color with a pale or deep tint of the same hue.

- **Go Green** (`success`): Ready, Streaming and thumbs up.
- **Amber** (`downloading`): Downloading, Checking, and information notices.
- **Waiting Blue** (`queued`): Queued.
- **Rose** (`rose`): thumbs down, errors and the "It's a match!" pill. `destructive` covers removal and delete actions.
- **Wild Violet** (`violet`): the Wild Card recommendation only.

### Named Rules

**The One Lamp Rule.** Orange means "do this" or "you are here". Do not use it for decoration or add a second accent.

**The Both Rooms Rule.** A screen is finished only when it has been checked in light and in dark. Every new color token needs a value in both themes.

**The Say It Twice Rule.** Status and verdicts always carry a word or an icon as well as a color.

**Contrast today.** Main and secondary text pass 4.5:1 on page and card surfaces in both themes. These small-text pairs do not, so do not copy them into new work:

| Pair | Light | Dark |
|---|---|---|
| White on Lamplight Orange (buttons, active chips and navigation) | 4.49 | 3.81 |
| Lamplight Orange on Paper / Walnut (links, positions) | 4.36 | 3.98 |
| Green text on its tint | 3.99 | 5.62 |
| Rose text on its tint | 3.44 | 5.51 |
| Violet text on its tint | 3.98 | 6.19 |
| White on Go Green (active Streamable filter) | 4.82 | 2.37 |

## Typography

**Display Font:** Bricolage Grotesque (with ui-sans-serif, system-ui, sans-serif)
**Body Font:** Work Sans (with ui-sans-serif, system-ui, sans-serif)

Bricolage Grotesque gives headings a little handmade character. Work Sans does everything else and stays out of the way. Both load from Google Fonts in `src/app/layout.tsx`.

### Hierarchy

- **Headline** (700, 24px, 32px line): one page title per screen, such as "Up Next".
- **Dialog title** (600, 18px, 18px line, -0.45px tracking): the film or question at the top of a dialog.
- **Title** (600, 14px, 20px line): film titles in rows. Titles on poster cards use 700.
- **Body** (400, 14px, 20px line): descriptions, dialog text and navigation (500).
- **Label** (500 or 600, 12px, 16px line): pills, filters, metadata, hints and small buttons. Settings field labels are uppercase with slight tracking.

Quotes are set in italic Work Sans with curly quotation marks.

### Named Rules

**The Title Card Rule.** Bricolage Grotesque is for the app name, page titles, dialog titles and list positions. Film titles in lists and cards stay in Work Sans.

**The Twelve Pixel Floor Rule.** 12px is the smallest text size. Text someone must read to choose or rate a film should be 14px or larger.

## Layout

- **Shell:** from 768px, a fixed 224px sidebar sits beside a scrolling content area. Below that, a brown header and a five-item bottom bar replace it, and secondary actions move into a bottom sheet.
- **Page padding:** 24px on every screen size.
- **Content width:** Watchlist 896px, Recommendations and Settings 672px, Add Movie 512px, Match Night 448px. Watched fills the width.
- **Watchlist:** one column of rows with 8px between them. Below 640px, actions drop under the film details and align right.
- **Watched:** a poster grid with 16px gaps, with two columns on phones, three from 640px and four from 768px.
- **Filters:** one horizontally scrolling line on phones, wrapping from 640px.
- **Rhythm:** 6px between pills, 8px between rows, 12px between a poster and its text, 16px inside cards and 24px around sections.
- **Safe area:** the bottom bar and the content above it account for the phone's bottom inset.

## Elevation & Depth

Depth comes mainly from tone: Paper on Warm Cream in light, Walnut on Dim Room in dark. A 1px Seam border defines each surface, and shadows only support it.

### Shadow Vocabulary

- **Resting** (`0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)`): film rows and cards.
- **Lifted** (`0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)`): dialogs and bottom sheets, over an 80% black overlay.

### Named Rules

**The Lie Flat Rule.** Cards and rows do not lift on hover. Only dialogs and sheets float above the page.

## Shapes

Everything is softly rounded, and nothing is sharp or bubbly.

- **Pills** (fully round): status, filters, counts and switches.
- **Navigation and search** (14px): also the wells inside cards and the medium poster.
- **Cards, rows, buttons and fields** (12px): the default shape.
- **Bottom sheet** (16px, top corners only).
- **Small posters and the Watch link** (4px).

Posters keep a 2:3 shape on cards. The row thumbnail is 36 by 56px.

The names do not follow size order. `--radius` is 14px and drives `rounded-lg`, while `rounded-xl` keeps Tailwind's 12px default, so `rounded-lg` is the rounder of the two. Choose by the pixel value.

## Components

### Buttons

Plain, friendly and easy to spot.

- **Primary:** orange with white text, 12px corners. 40px tall by default, 36px with 12px text in rows.
- **Outline:** page background with a Seam border, for the secondary choice beside a primary button.
- **Destructive:** red with white text, used after someone has chosen to remove something.
- **Ghost:** no fill until hover, used for Delete Review.
- **States:** hover softens the fill to 90% or shows Oat Hover. Focus shows a 2px orange ring with a 2px gap. Disabled drops to 50% opacity. Color changes take 150ms.
- **Large outline pair (44px):** the two Match Night votes, rose for down and green for up.

### Filter Chips

Small round toggles under the search field. Idle chips are Paper with a Seam border, and the selected chip is orange. Streamable turns green because it combines with the other filters. Chips are 26px tall, which is small for a thumb.

### Status Pills

Quiet labels, never buttons. Tinted background, matching text, 12px semibold and fully round. Wording is fixed: Not Requested, Queued, Downloading, Ready, Deleted, Streaming, Checking…, It's a match!

### Film Row

The watchlist's main component. From left to right: orange position, small poster, title with its Seerr link, year and runtime, pills, then actions. There is at most one primary button per row, and removal asks for confirmation in place.

### Poster Card

The Watched grid's component. A full-width poster sits above the title, the year, an agreement icon and one well per person.

### Verdict Reveal

The signature component. Each person has an equal well with their name, thumb and italic quote. Before both have rated, a submitted review shows only a check mark. Afterwards, a handshake marks agreement and crossed swords mark disagreement.

### Thumb Rating

Two large icon buttons. The chosen thumb gains its tint, a 2px ring and a slight growth to 110%. The unchosen thumb fades to 40% opacity.

### Inputs

- **Form fields:** page background inside a card, Seam border, 12px corners, 40px tall. Text is 16px on phones, which stops iOS zooming in, and 14px from 768px.
- **Search:** Paper background, 14px corners and a leading search icon.
- **Focus:** a 2px orange ring.
- **Errors:** a short sentence in red below the field.

### Navigation

- **Sidebar:** icon and label, with the current page filled in orange. Utility actions sit at the bottom in 12px text.
- **Bottom bar:** icon above a 12px label. The current tab has an orange pill behind its icon, a bold label and a short bar beneath.

### Dialogs and Sheets

Centered dialogs hold one decision each, at 384px or 512px wide. The More sheet rises from the bottom edge on phones. Both have a close button at the top right.

Two behaviors are accidental, so do not treat them as style. Dialogs use a bare `border` class, which draws the outline in the text color, near white in dark. Open and close animation classes are present, but `tw-animate-css` is never imported, so dialogs and sheets appear instantly.

### Loading and Empty States

Loading uses pulsing Quiet Fill shapes or a short line of text. Empty states show one 40px line icon, a plain statement and a suggestion for what to do next.

## Do's and Don'ts

### Do:

- **Do** use the existing color tokens, and check every screen in both themes.
- **Do** keep orange for the main action, the current location and inline links.
- **Do** let posters be the most colorful thing on the page.
- **Do** give both people's names, verdicts and quotes the same size and weight.
- **Do** pair every status color with a word or an icon.
- **Do** make new touch controls at least 44px tall, since phones are the main device.
- **Do** use Lucide line icons, and label any button that has only an icon.
- **Do** respect reduced-motion settings in any new animation.

### Don't:

- **Don't** imitate a streaming service with black backgrounds, hero art or carousels.
- **Don't** let the app look like a media-server admin panel with dense tables or technical chrome.
- **Don't** use romance clichés such as pink gradients or scattered hearts. The single heart icon for Match Night is enough.
- **Don't** show any hint of a verdict, including its color, before both people have rated.
- **Don't** hard-code colors or use Tailwind's default palette in place of the tokens.
- **Don't** use emoji as interface icons.
- **Don't** set text smaller than 12px.
