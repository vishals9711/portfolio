---
name: "Studio & Worlds"
description: "Dual-temperature obsidian studio system shifting cleanly into warm daylight monograph paper, built for Vishal Ramanand Sharma's personal portfolio (Astro 6 Static + Tailwind CSS v4)."
---

## Overview

**Studio & Worlds** pairs engineering precision with tactile, analog restraint. The system opens in a dual-temperature obsidian atmosphere—warm amber-apricot light on the left meeting deep indigo on the right over fine procedural film grain—shifts into a dark slate architectural showcase for systems work and "Beyond the Terminal" visual specimens (cinema analysis, Nikon Z5 photography, mechanical craft, and Brooklyn living systems), pivots into warm daylight monograph paper (`#F5F3EE`) for long-form essays, and closes in matte obsidian.

Designed for **Astro 6 Static + Tailwind CSS v4** (`@theme` tokens map directly from the YAML blocks below). Target audience: engineering leaders, founders, technical peers, and curious readers.

## Colors

Surface polarity is intentional per chapter: obsidian (`#0A0A0C`) for the hero and colophon footer, dark slate (`#0F1219` / `#151923`) for systems and worlds showcases, and warm daylight paper (`#F5F3EE`) for the Writing monograph. Never use pure `#000000` or `#FFFFFF` for body text or primary backgrounds.

```yaml
colors:
  surface: "#0A0A0C"
  on-surface: "#EFECE6"
  on-surface-variant: "#9BA1B0"
  surface-slate: "#0F1219"
  surface-card: "#151923"
  surface-elevated: "#1C212E"
  surface-paper: "#F5F3EE"
  surface-paper-high: "#EAE6DD"
  on-paper: "#181714"
  on-paper-variant: "#5A564E"
  primary: "#E2A45E"
  on-primary: "#1A1106"
  apricot: "#D98A5F"
  indigo-deep: "#1C264F"
  indigo-accent: "#7E95D6"
  sage: "#6CA689"
  outline: "#292F3D"
  outline-variant: "#1C212B"
  outline-paper: "#D8D3C8"
```

## Typography

A sharp three-voice pairing: **Radio Canada Big** (neo-grotesk display and section headings), **Red Hat Text** (clean geometric body prose), and **Spline Sans Mono** (tabular timestamps, orbital coordinates, section indices, and technical metadata).

```yaml
typography:
  display-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 64px
    fontWeight: 500
    lineHeight: 67px
    letterSpacing: -1.9px
  display-lg-mobile:
    fontFamily: "Radio Canada Big"
    fontSize: 32px
    fontWeight: 500
    lineHeight: 36px
    letterSpacing: -0.8px
  headline-lg:
    fontFamily: "Radio Canada Big"
    fontSize: 36px
    fontWeight: 500
    lineHeight: 42px
    letterSpacing: -0.9px
  headline-lg-mobile:
    fontFamily: "Radio Canada Big"
    fontSize: 28px
    fontWeight: 500
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-md:
    fontFamily: "Radio Canada Big"
    fontSize: 24px
    fontWeight: 500
    lineHeight: 30px
    letterSpacing: -0.4px
  title-md:
    fontFamily: "Radio Canada Big"
    fontSize: 18px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: -0.2px
  body-lg:
    fontFamily: "Red Hat Text"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 29px
    letterSpacing: 0px
  body-md:
    fontFamily: "Red Hat Text"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Spline Sans Mono"
    fontSize: 13px
    fontWeight: 500
    lineHeight: 18px
    letterSpacing: 0.3px
  label-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 17px
    letterSpacing: 1.0px
```

## Layout & Spacing

Desktop layouts anchor to a `1360px` max-width 12-column grid within a `1440px` canvas, using generous vertical chapter padding (`96px`) and a strict `8px` base rhythm (`4px` micro-step). Body prose is bounded by `max-w-prose` (45–75ch).

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  2xl: 64px
  3xl: 96px
```

## Elevation & Depth

Hierarchy relies on tonal surface stepping (`surface` → `surface-slate` → `surface-card` → `surface-elevated`), 1px hairline borders (`outline-variant` and `outline`), and subtle dual-temperature atmospheric radial light—never heavy drop shadows or glassmorphic blur over content.

## Shapes

Sharp architectural corners (`4px`–`16px`) for specimen plates and UI previews, paired with `9999px` pill geometry reserved strictly for the floating top-center capsule navbar and primary action buttons.

```yaml
rounded:
  none: 0px
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is kinetic yet unhurried. The hero marquee glides continuously at a calm reading pace (`38s` linear loop, pausing on hover and honoring `prefers-reduced-motion`). Interactive transitions animate only `transform`, `opacity`, and `color`.

```yaml
motion:
  state-change:
    duration: 140ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  marquee-drift:
    duration: 38000ms
    delay: 0ms
    timingFunction: linear
```

## Voice & Content Strategy

Direct, plain-spoken, and unhurried. Technical claims are concrete (latencies, Git commits, layer names) rather than promotional. Indices (`01`–`04`) and timestamps (`NEW YORK · 21:00 EST`) always render with `tabular-nums`.
