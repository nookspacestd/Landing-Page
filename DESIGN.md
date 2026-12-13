# Design Direction: Nookspace Portfolio (`www.nookspace.my.id`)

Concept: **Royal Editorial Minimalism** (Swiss-Editorial structure + Obsidian Black, Royal Blue, and Crisp White palette), dials **ENERGY 3 / RHYTHM 3 / MOTION 2**.

## 1. Visual Identity & Dials

- **Identity Motif:** Bold geometric sans-serif (`Plus Jakarta Sans`) paired with strict hairline dividers, numbered editorial indices (`#01`, `01`), and a high-contrast dark-to-light cadence anchored by **Royal Blue (`#1D4ED8`)**.
- **Dial ENERGY = 3 (Bold):** Full-width dark-to-crisp-white section transitions, large clamped display typography, monochrome studio imagery framed by targeted Royal Blue radial lighting.
- **Dial RHYTHM = 3 (Varied):** Asymmetric hero split with bottom pillar strip, horizontal marquee ticker, 3D fanned stacked project carousel, searchable Work catalog + interactive 3x3 social phone showcase, full-width Swiss hairline service rows, asymmetric About showcase, and 2-column Contact + single-row footer.
- **Dial MOTION = 2 (Balanced):** Smooth `cubic-bezier(0.22, 1, 0.36, 1)` transitions (`300ms-450ms`) on stacked carousel cards, hover shifts on service rows, brief `200ms` modal entrance transitions, pauseable marquee ticker, and full `prefers-reduced-motion: reduce` fallback.

## 2. Color Tokens (WCAG AA/AAA & Glow Dose Cap Compliant)

| Token | Value (Dark Default) | Value (`[data-theme="light"]`) | Role & Contrast |
|---|---|---|---|
| `--section-dark-bg` | `#07080B` | `#F8FAFC` | Primary editorial canvas (`Hero`, `Work`, `Services`, `About`, `Contact`, `Footer`) |
| `--section-dark-surface` | `#0F1219` | `#FFFFFF` | Cards, form inputs, modals on primary canvas |
| `--section-dark-elevated` | `#161B26` | `#F1F5F9` | Hover surfaces & secondary panels |
| `--section-dark-text` | `#F8FAFC` | `#090B10` | Primary headlines & copy (~19:1 on canvas, AAA) |
| `--section-dark-muted` | `#94A3B8` | `#475569` | Descriptions & metadata (~7.2:1 on surface, AA/AAA) |
| `--band-contrast-bg` | `#F8FAFC` | `#EEF2F7` | Contrast band (`Navbar`, `Marquee`, `Selected Projects`) |
| `--royal-primary` | `#1D4ED8` | `#1D4ED8` | Brand accent: pill buttons, arrow circles, active filter pills (`#FFFFFF` on `#1D4ED8` ~6.7:1, AA) |
| `--royal-deep` | `#1E3A8A` | `#1E3A8A` | Radial glow outer depth |
| `--royal-luminous` | `#60A5FA` | `#1D4ED8` | Readable blue text accent & index numerals (~7.6:1 on Obsidian, ~6.3:1 on Crisp White, AAA/AA) |
| `--border-hairline` | `rgba(255,255,255,0.12)` | `rgba(9,11,16,0.12)` | Swiss hairline structural dividers |

- **Glow Dose Cap (R-13):** Radial Royal Blue glow appears on strictly 2 hero/editorial focal frames only (`HeroSection` monochrome portrait and `AboutSection` studio artwork corner). All cards, buttons, and inputs stay matte.
- **Glassmorphism (R-10):** Minimal accent only (`Navbar` subtle surface tint), zero stacked blur layers across cards or modals.

## 3. R-31 Decision Log (One-Line Reasons)

- **Obsidian + Royal Blue + Crisp White Alternation:** High-contrast canvas transitions separate chapters sharply while letting colorful client work (Athena gold, Moodcha green, Maki-Maki coral, Trackr olive) stay color-accurate inside neutral frames.
- **Plus Jakarta Sans Tight Display Scale:** Geometric stroke geometry matches modern brand design systems while staying legible across small index tags (`0.75rem`) and clamped hero headlines (`5.25rem`).
- **3D Stacked Carousel + Full Work Catalog:** Selected Projects highlights 6 flagship case studies through tactile card inspection, while the Work catalog preserves instant search, category filtering, and dedicated 3x3 + MP4 social media previews without losing existing portfolio depth.
- **Zero-Crop Artwork Framing (`object-contain` for 3:4 Social & Vertical Posters):** Keeps custom typography and margins on 1080x1440 feeds and portrait posters completely intact at every viewport width.
- **Verified Content Only:** Uses Mustofa Affani's real assets, verified experience, real contact channels, and honest empty states with zero fabricated metrics, testimonials, or placeholder prompts.
