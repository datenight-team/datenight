---
name: Date Night
description: A hand-painted film poster for two, wrapped around a quick, plain watchlist.
colors:
  shell: "#141d58"
  shell-foreground: "#f3f1ff"
  shell-muted: "#c9cdf5"
  stage: "#f4b61f"
  stage-soft: "#ffd970"
  stage-ink: "#161f5c"
  person-one: "#e8482f"
  person-two: "#7fd1ae"
  plum: "#8f2f6b"
  background: "#dfe3ff"
  foreground: "#161f5c"
  card: "#ffffff"
  popover: "#ffffff"
  primary: "#1d2a7a"
  primary-foreground: "#ffffff"
  secondary: "#cdd4ff"
  muted: "#eceeff"
  muted-foreground: "#46508f"
  border: "#b4bdf3"
  input: "#7d88cf"
  ring: "#1d2a7a"
  destructive: "#b32a17"
  rose: "#a3230f"
  rose-bg: "#ffd9d0"
  success: "#0a5f41"
  success-bg: "#c4eedb"
  queued: "#26368f"
  queued-bg: "#d3d9ff"
  downloading: "#6b4300"
  downloading-bg: "#ffe2a1"
  violet: "#75205a"
  violet-bg: "#f7d5ea"
  background-dark: "#1d2a7a"
  foreground-dark: "#f3f1ff"
  card-dark: "#283690"
  popover-dark: "#202d80"
  primary-dark: "#f4b61f"
  primary-foreground-dark: "#161f5c"
  secondary-dark: "#3545a8"
  muted-dark: "#23308a"
  muted-foreground-dark: "#cdd2fa"
  border-dark: "#4757bb"
  input-dark: "#8290e6"
  ring-dark: "#ffd970"
  destructive-dark: "#ff9a86"
  rose-dark: "#ffc0b2"
  rose-bg-dark: "#7a2230"
  success-dark: "#a4ebcd"
  success-bg-dark: "#14533f"
  queued-dark: "#dfe3ff"
  queued-bg-dark: "#3f50ba"
  downloading-dark: "#ffdd85"
  downloading-bg-dark: "#5c4510"
  violet-dark: "#ffcdec"
  violet-bg-dark: "#6b2454"
typography:
  display:
    fontFamily: "Bagel Fat One, ui-rounded, system-ui, sans-serif"
    fontSize: "48px"
    fontWeight: 400
    lineHeight: "48px"
    letterSpacing: "normal"
  headline:
    fontFamily: "Bagel Fat One, ui-rounded, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 400
    lineHeight: "40px"
    letterSpacing: "normal"
  dialog-title:
    fontFamily: "Bagel Fat One, ui-rounded, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 400
    lineHeight: "30px"
    letterSpacing: "normal"
  title:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "18px"
    fontWeight: 700
    lineHeight: "28px"
    letterSpacing: "normal"
  body:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: "24px"
    letterSpacing: "normal"
  label:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 700
    lineHeight: "20px"
    letterSpacing: "normal"
  nav-label:
    fontFamily: "Familjen Grotesk, ui-sans-serif, system-ui, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: "16px"
    letterSpacing: "normal"
rounded:
  lg: "10px"
  xl: "14px"
  full: "9999px"
spacing:
  "1": "4px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "8": "32px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
    height: "44px"
  button-large:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
    rounded: "{rounded.lg}"
    padding: "0 32px"
    height: "56px"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "8px 16px"
    height: "44px"
  stage-button:
    backgroundColor: "{colors.stage-ink}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    height: "56px"
  stage-button-second:
    backgroundColor: "{colors.stage-soft}"
    textColor: "{colors.stage-ink}"
    rounded: "{rounded.lg}"
    height: "56px"
  filter-chip:
    backgroundColor: "transparent"
    textColor: "{colors.foreground}"
    rounded: "{rounded.full}"
    padding: "0 16px"
    height: "44px"
  filter-chip-active:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.primary-foreground}"
  input:
    backgroundColor: "{colors.card}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: "8px 12px"
    height: "44px"
  nav-item-active:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.stage-ink}"
    rounded: "{rounded.lg}"
    height: "44px"
  tonight-field:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.stage-ink}"
---

# Design System: Date Night

## Overview

**Creative North Star: "Two Faces, One Film"**

Date Night looks like a hand-painted film poster: flat gouache color, one big marigold shape, and two cut-paper faces turned toward the same film. The faces are the two people who use it. They keep their eyes closed while either verdict is missing and open them together when both are in.

The poster lives in a few places. Everywhere else is a plain, quick tool: one column, standard controls, large targets, and real film posters carrying the pictures. Light and dark are equal. The sidebar, top bar and bottom bar stay deep ink in both, so the app keeps its shape when the theme changes.

**Key Characteristics:**

- One marigold field per screen at most, and it belongs to the film or the verdict.
- Two people, always the same two colors, always the same size.
- Poster lettering for page names and film titles only.
- Rows and rules in place of boxes inside boxes.

## Colors

Tokens live in `src/app/globals.css`. The painted colors (`shell`, `stage`, `person-one`, `person-two`, `plum`) are the same in both themes. The rest change with the theme.

- **Ultramarine** is the room: the page in dark, the main action and ink in light.
- **Pale sky** is the page in light.
- **Marigold** (`stage`) is the field behind tonight's film and the faces.
- **Tomato and mint** are the two people. **Plum** is the second person's hair.
- **Status colors** are text on a page or text on their own tint: `success` for ready and agreed, `downloading` for on the way, `rose` for disagreed and errors. Secondary text is blue-tinted, never gray.

**The One Field Rule.** Marigold fills one large area per screen: tonight's film or the two faces. Beyond that it marks only the current page and, in dark, the main action.

**The Two People Rule.** Tomato is the first person and mint is the second. Neither color is used for anything else, and neither face is ever larger.

**The Never Color Alone Rule.** Agreement and disagreement also show in words, thumbs, mouths and the tilt of the faces.

## Typography

Both typefaces are self-hosted from `public/fonts`. Bagel Fat One has one weight. Familjen Grotesk runs from 400 to 700.

Film titles on the field are 36px on phones and 48px on desktop. Page names are 30px and 36px. Windows use 24px. Reading text is 16px, supporting text 14px, and only the phone tab labels are 12px. Critics' quotes are italic.

**The Poster Lettering Rule.** Bagel Fat One sets page names, film titles and the reveal. Buttons, labels, section headings and data are Familjen Grotesk.

## Layout

Every screen uses `Page`: up to 1024px wide, 20px side margins on phones and 32px from the `md` breakpoint (768px). Forms and recommendations stop at 576px to 768px so lines stay readable.

Phones get a top bar and a five-item bottom bar: Tonight, List, Match, Watched, Add. Recommendations sits in the More menu and on Tonight. From `md` a 224px sidebar holds everything. Tonight becomes two columns at `lg` (1024px).

Match Night's buttons stick to the bottom of the screen, so a long description never hides them.

## Elevation & Depth

**The Flat Paint Rule.** Color separates things first. Shadows appear only under posters, windows and messages.

## Shapes

The marigold field is cut slightly off-true at the top and bottom (`.cut-field`). It is the only irregular shape. Controls have 10px corners, posters and windows 14px, and filters are fully round.

## Components

- **Faces** (`faces.tsx`): two facing profiles with an optional film poster between them. Pass both verdicts to open the eyes. If they differ, the faces tilt apart. They are decorative, so the words beside them carry the meaning.
- **Tonight's field** (`tonight/page.tsx`): faces, poster, title, where to watch, then one main and one second action.
- **Film row** (`movie-row.tsx`): the whole row is one button with one status. Everything else is in the film's window.
- **Film window** (`film-sheet.tsx`): mark watched, watch, download, move and remove.
- **Verdicts** (`verdicts.tsx`): both people side by side at equal weight, sealed until both exist.
- **Verdict fields** (`verdict-fields.tsx`): two large thumbs and a labelled, required quote.
- **Notice** (`notice.tsx`): one message at a time, with Undo or Try again.
- **Buttons**: 44px normally and 56px for the main step. Focus is a 3px outline in `ring`, or ink on marigold.

Motion is short: 150ms to 300ms for controls and windows. The eyes open once over 700ms at the reveal. With reduced motion, everything appears in place.

## Do's and Don'ts

### Do:

- Do lead with what can be watched now.
- Do keep a lone verdict sealed everywhere, including in what the server sends.
- Do say what failed and offer to try again.
- Do make every control at least 44px high.
- Do say where a film is in plain words: Ready on Plex, Downloading, Not downloaded.
- Do finish light and dark together.

### Don't:

- Don't put the faces on ordinary working screens. They belong to Tonight, Match Night's opening and the verdicts.
- Don't lay film titles over posters or recolor them.
- Don't use hearts, reds and pinks as romance decoration. A heart marks a mutual pick and nothing more.
- Don't copy a streaming service's carousels or a media server's status tables.
- Don't delete a film's file without a separate, confirmed choice.
- Don't close the reveal for people.
