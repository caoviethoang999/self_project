# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
Primary: friends who open a shared link on a phone, often for the first time, and want an answer to "what shall we cook today?". They must understand the app at once. All copy is Vietnamese.

## Product Purpose
Spin a wheel to pick a dish, then cook it: photo, ingredients with amounts, steps and sources are on the result. Success: a first-time visitor spins within seconds and gets a dish they would really cook.

## Positioning
Every one of the 1159 dishes has its own photo, a full recipe and links to its sources; the wheel can be limited to what is already in the fridge.

## Operating Context
Used on a phone, in the hand, deciding a meal or cooking from the result. Installable, works offline (PWA). Dish links can be shared.

## Capabilities and Constraints
- Spin 12 dishes at a time; swap the set; see the 12 full names.
- Fridge picker with search, dish type, main ingredient, country, time, difficulty, history, share.
- Photos are hotlinked from the recipe sites, never copied into the repo; each needs its credit link. They can fail to load, and may be missing offline.
- Educational, non-commercial, static site on GitHub Pages.

## Brand Commitments
- Must keep: a round wheel that spins, the order of the sections (wheel, fridge, type, filters), a dark theme, every existing function.
- The visual identity is open.

## Evidence on Hand
1159 dish records in `src/data/dishes/`, each with photo URL and credit. No users, ratings or testimonials: do not invent any.

## Product Principles
1. Spinning is possible on the first screen, without setup.
2. Show the real dish, not a symbol of it.
3. Safety notes and source credits are never hidden.
4. A stranger understands it without instructions.

## Accessibility & Inclusion
Keyboard and screen-reader use, reduced motion, large text and touch targets already work and must keep working.
