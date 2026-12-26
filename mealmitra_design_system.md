---
name: "MealMitra — Warm Minimal Community Design System"
description: "An accessible, light-only warm pastel design system for MealMitra, connecting Food Heroes with NGOs to share surplus food."
---

## Overview

MealMitra is a community-first food-sharing and food-rescue platform. Its design language is **Warm Minimal** with balanced information density: welcoming, calm, trustworthy, and effortless for first-time and elderly users. Functionality takes priority over decoration. Real food photography is used selectively to help NGOs identify available meals, while decorative illustrations, gradients, and dark mode are strictly avoided.

## Colors

MealMitra uses a light-only warm pastel palette anchored by Cream White (`#FFFBF3`), Soft Beige (`#F5EBDD`), Dark Sage (`#4F7554`), and Dusty Pink (`#E9B8BC`).

- **Primary (`#4F7554` Dark Sage):** Used for primary actions, main buttons with white text, and NGO-focused action states.
- **Secondary / Food Hero (`#E9B8BC` Dusty Pink & `#A9545E` Dark Dusty Pink):** Used for Food Hero accents, role badges, and Food Hero directory highlights.
- **Background & Surfaces (`#FFFBF3` Cream White & `#F5EBDD` Soft Beige):** Cream White is the dominant page background; Soft Beige is used for cards and grouped sections.
- **Supporting Pastels:** Sage Green (`#A9C1A4`) for soft accents, Powder Blue (`#CFE3EE`) for secondary information, Butter Yellow (`#F8E8A6`) for highlights and notices ("Hurry" status), Muted Lilac (`#D6CBE6`) for optional accents, and Latte Brown (`#8B6B5A`) for subtle borders and secondary accents.
- **Text (`#4A372E` Deep Brown & `#6B5547` Soft Brown):** High-contrast warm browns for comfortable reading (minimum 4.5:1 contrast ratio). Never use pale pastels for important text.

```yaml
colors:
  cream-white: "#FFFBF3"
  soft-beige: "#F5EBDD"
  dusty-pink: "#E9B8BC"
  dark-dusty-pink: "#A9545E"
  sage-green: "#A9C1A4"
  dark-sage: "#4F7554"
  powder-blue: "#CFE3EE"
  butter-yellow: "#F8E8A6"
  muted-lilac: "#D6CBE6"
  latte-brown: "#8B6B5A"
  deep-brown: "#4A372E"
  soft-brown: "#6B5547"
  light:
    background: "#FFFBF3"
    on-background: "#4A372E"
    surface: "#FFFBF3"
    on-surface: "#4A372E"
    surface-variant: "#F5EBDD"
    on-surface-variant: "#6B5547"
    surface-container: "#F5EBDD"
    on-surface-container: "#4A372E"
    surface-container-high: "#EDE0CE"
    on-surface-container-high: "#4A372E"
    primary: "#4F7554"
    on-primary: "#FFFFFF"
    primary-container: "#A9C1A4"
    on-primary-container: "#12371C"
    secondary: "#E9B8BC"
    on-secondary: "#4A372E"
    secondary-strong: "#A9545E"
    on-secondary-strong: "#FFFFFF"
    info: "#CFE3EE"
    on-info: "#2C3E4A"
    warning: "#F8E8A6"
    on-warning: "#4A372E"
    accent-lilac: "#D6CBE6"
    on-accent-lilac: "#3A304A"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#410002"
    outline: "#8B6B5A"
    outline-variant: "#DDD0BE"
```

## Typography

**Nunito** is used throughout the entire application for its rounded, friendly letterforms and generous x-height, making all text comfortable to read for elderly users. Body copy defaults to 18px with generous line height (1.5–1.6). Secondary labels never drop below 16px where practical, and uppercase text is avoided.

```yaml
typography:
  display-lg:
    fontFamily: "Nunito"
    fontSize: 44px
    fontWeight: 800
    lineHeight: 52px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 32px
    fontWeight: 800
    lineHeight: 40px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Nunito"
    fontSize: 36px
    fontWeight: 800
    lineHeight: 44px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 800
    lineHeight: 36px
    letterSpacing: 0px
  headline-md:
    fontFamily: "Nunito"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 36px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Nunito"
    fontSize: 22px
    fontWeight: 700
    lineHeight: 30px
    letterSpacing: 0px
  title-md:
    fontFamily: "Nunito"
    fontSize: 20px
    fontWeight: 700
    lineHeight: 28px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Nunito"
    fontSize: 18px
    fontWeight: 700
    lineHeight: 24px
    letterSpacing: 0px
  label-md:
    fontFamily: "Nunito"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Nunito"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0px
```

## Layout & Spacing

MealMitra uses a **Fixed-Max-Width Grid** on desktop (`max-w-7xl`, 1280px) with generous page margins (`24px`–`32px`) and a clean **Fluid Grid** on mobile (`360px`+) that collapses multi-column card grids into single-column layouts with no horizontal overflow. All interactive targets (buttons, inputs, nav links) maintain a minimum `48px`–`56px` height for effortless tapping.

```yaml
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
```

## Elevation & Depth

Visual hierarchy relies on **tonal surface layering** (`#FFFBF3` Cream White ground → `#F5EBDD` Soft Beige cards) paired with thin, low-contrast warm borders (`#DDD0BE`) and subtle, soft ambient shadows. Heavy drop shadows, neon glows, and backdrop-blur glassmorphism are avoided.

## Shapes

Moderate, friendly rounded corners echo the warmth of the MealMitra bowl logo. Cards use `16px` (`lg`), buttons and inputs use `12px` (`md`), and status pills use `9999px` (`full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is calm, natural, and accessible—especially for elderly users. All transitions stay between `150ms` and `250ms`, using `transform`, `opacity`, `box-shadow`, and color only. Continuous bouncing, flashing, or distracting animations are forbidden, and `prefers-reduced-motion: reduce` disables motion cleanly.

- **Page transitions:** Gentle fade and short vertical slide (`6px` over `220ms`) on main content entry.
- **Buttons:** Subtle hover color shift, keyboard focus ring, and gentle pressed scale (`scale-[0.98]` over `150ms`).
- **Food & directory cards:** Very slight elevation and lift (`-2px` translate + soft shadow increase over `200ms`) on hover.
- **Dropdowns & notifications:** Smooth `200ms` fade and vertical slide expand/collapse; notifications slide in calmly.
- **Modals & confirmation feedback:** Gentle fade and scale (`0.97` → `1` over `220ms`) for dialogs and inline confirmation banners.
- **Loading states:** Calm, static or gently pulsing skeleton placeholders (`bg-light-surface-container-high`) with no jarring spinners.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  card-hover:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 150ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Warm, plain-spoken, encouraging, and community-oriented. Avoid corporate jargon or food-delivery marketplace phrasing.
- **Terminology:** Always use **Food Hero** (never "Donor") for people and organisations sharing surplus food, and **NGO** for partner organisations collecting and distributing meals.
- **Clarity for elderly users:** Use direct, action-oriented labels ("Find an NGO", "Share Surplus Food", "View Details", "Connect"). Always pair status colours with clear text labels and icons (e.g., "Fresh", "Available Soon", "Hurry – Best Before Approaching", "Expired").
- **Do's and Don'ts:**
  - Do keep Cream White (`#FFFBF3`) as the dominant background and Soft Beige (`#F5EBDD`) for cards.
  - Do use Dark Sage (`#4F7554`) with white text for primary buttons, and Dusty Pink (`#E9B8BC`) / Dark Dusty Pink (`#A9545E`) for Food Hero accents.
  - Do maintain accessible 4.5:1+ text contrast and visible keyboard focus rings on every interactive element.
  - Don't create a dark mode, use neon colours, add large cartoon illustrations, or use gradients.
  - Don't make the interface look like a food delivery or restaurant ordering website.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
