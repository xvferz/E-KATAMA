# DESIGN.md — E-KATAMA (E-Katalog Arsip Majapahit)

## Design Read
> Reading this as: Digital museum archive & cultural catalog homepage for researchers, students, and visitors of Museum Trowulan Majapahit, in an archival-heritage editorial style, dial `ENERGY 2 / RHYTHM 2 / MOTION 1`.

## Three Dials
- **ENERGY 2 (Balanced)**: Authoritative museum presence with a full-bleed heritage hero (*Gapura Wringin Lawang*) and calm, legible archival content below the fold.
- **RHYTHM 2 (Consistent with breaks)**: Alternates between full-bleed hero, 2-column split (carousel + sidebar), full-width editorial block (*Tentang Museum*), 3-column article cards, and 3-zone footer.
- **MOTION 1 (Hover & focused transitions)**: Functional transitions on hover/focus, carousel slide translation, and modal open/close; no decorative loops.

## Color System (Light & Dark Modes)
- **Primary Core**: Trowulan Moss Green (`#3d541e` light / `#8bb153` dark accent) — honors the original `E-KATAMA.pdf` identity.
- **Accent**: Majapahit Terracotta (`#a64b2a` light / `#e07a55` dark) — derived from Trowulan red-brick monuments (*Wringin Lawang*, *Bajang Ratu*).
- **Grounds**: Warm Archival Paper (`#f6f4ee` light) / Deep Obsidian Slate (`#141711` dark).
- **Hero Scrim Hierarchy (R-01)**: `.hero-scrim` uses a vertical neutral-moss gradient (`rgba(24, 32, 14, 0.74)` to `rgba(20, 26, 12, 0.84)`) solely to guarantee WCAG AA/AAA text legibility (`>= 4.5:1`) across the varied sky and brick tones of the hero photograph.

## Typography
- **Family**: `Plus Jakarta Sans` (single cohesive geometric-humanist sans-serif supporting Indonesian readability).
- **Card Hierarchy (Good Typography Spec)**:
  - Headline: `24px` (`1.5rem`), weight `700`
  - Subheadline: `16px` (`1rem`), weight `500`
  - Body: `14px` (`0.875rem`), weight `400`
  - Buttons: `16px` (`1rem`), weight `500`

## Interactive Hero CTA Experiment (2026-12-19)
- User-requested trial: transparent **liquid glass** buttons on `#openVirtualBtn` (*Jelajahi Virtual Museum*, primary tinted glass) and `#openServiceBtn` (*Informasi Layanan & Tiket*, secondary clear glass) over the hero image.
