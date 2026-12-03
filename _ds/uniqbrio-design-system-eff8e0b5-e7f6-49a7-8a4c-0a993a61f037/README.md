# UniqBrio Design System

> An AI-powered SaaS platform for arts & sports academies. This design system captures the visual language of the UniqBrio mobile PWA (the product currently in active development) plus marketing-site extensions of the same brand.

---

## Product context

**UniqBrio** is operated by **UniqBotz Infotech** and serves three audiences:

1. **Academy Administrators** — owners of sports/music/dance/coaching academies who manage courses, staff, students, payments, and branches.
2. **Staff (teachers/coaches)** — record attendance, add notes, communicate with parents.
3. **Parents / Guardians (18+)** — receive updates, pay tuition, view their child's attendance and progress.

Authentication is **OTP-only** (MSG91), India-first (`+91` default), with WhatsApp-based notifications for absences, payment reminders, and overdue fees. The platform is a single codebase that ships to **iOS, Android, and a web PWA** via Expo + React Native Web.

Tagline used in the login screen: **"Your AI-powered digital companion."** Footer lockup: **"Powered by UniqBrio."**

### Surfaces covered by this design system

- **Mobile App PWA** (`ui_kits/mobile-app/`) — the primary surface. Dark, OLED-first, floating blurred tab bar, avatar chips, gradient accents on CTAs. This is the product screenshots would match.
- **Marketing Website** (`ui_kits/website/`) — a same-brand public site for prospects to learn about UniqBrio, see features, and sign up. Uses the same dark palette with more generous scale and the brand gradient used expressively.

### Sources

- **Codebase (read-only mount):** `UniqBrio-Mobile-App/` — Expo 54 / React Native 0.81 / Expo Router. Key files surfaced while building this system:
  - `constants/theme.ts` — canonical brand tokens (already in the codebase, authored for a dark-mode redesign pass).
  - `styles/commonStyles.ts` — the `colors` object actually imported by live components.
  - `constants/Colors.ts` — `zincColors` scale + platform accents (Apple blue/red/green) used by primitives.
  - `app/login.tsx` — OTP flow, logo usage, legal modal.
  - `app/business-registration.tsx` — multi-field form with Google Places autocomplete & logo editor.
  - `app/(tabs)/(home)/home-dashboard.tsx` — the dashboard (Courses / Payments / Manage tabs).
  - `components/DashboardHeader.tsx` — academy header with branch dropdown + notification bell.
  - `components/FloatingTabBar.tsx` — the blurred pill nav at the bottom of every screen.
  - `components/DemoCard.tsx`, `components/IconSymbol.tsx`, `components/button.tsx` — primitives.
- **Uploaded logos:** `uploads/UniqBrio Logo Transparent.png`, `uploads/uniqbrio logo.png`, `uploads/UniqBrio_white_logo-transparent.png` — copied into `assets/`.
- **Brand notes** (provided with the request) — the OLED-dark palette with `#DE7D14` orange + `#6708C0` purple + a 135° brand gradient. These match `constants/theme.ts` exactly.

---

## Index — what's in this folder

| Path | What it is |
|------|------------|
| `README.md` | This document. |
| `SKILL.md` | Agent-skill entry point (works with Claude Code). |
| `colors_and_type.css` | Every token as CSS custom properties + semantic type classes (`.ub-h1`, `.ub-body`, …). Import this first in any new HTML file. |
| `fonts/` | Space Mono (shipped with the codebase). |
| `assets/` | Logo lockups (color, color-with-cap, white). |
| `preview/` | Small HTML cards that populate the Design System tab. |
| `ui_kits/mobile-app/` | Pixel-matching recreation of the PWA — login, dashboard, manage, schedules, settings. |
| `ui_kits/website/` | Companion marketing site — hero, features, pricing, footer. |

---

## Content fundamentals

**Tone.** Direct, warm, India-first, and practical. Sentences are short. Copy trusts the reader without being terse. Error messages explain and then suggest an action.

**Point of view.** Second person (**you**, **your academy**) for actions and instructions. First-person plural (**we**) for policy and service statements ("We strive for high uptime…"). Never "I".

**Casing.**
- UI labels: **Title Case** — e.g. "Get OTP", "Verify & Proceed", "Change Number", "Add Course".
- Buttons that describe an action on selected data: sentence-style — "Mark Present", "Confirm Payment".
- Tab labels: single capitalised word — "Courses", "Payments", "Manage", "Schedules", "Settings".
- Section headers in docs/modals: Title Case with numbered prefix ("1. About UniqBrio").

**Punctuation.** Oxford comma on. Currency as `₹` with no space (`₹1,200`). Dates as `dd-MMM-yy` (`18-Apr-26`) internally and as long form ("18 April 2026") in legal/marketing copy. Phone numbers include country code with a space: `+91 80563 29742`.

**Concrete examples pulled from the app:**
- Hero tagline: `Your AI-powered digital companion`
- Login heading: `Welcome` / `Enter your mobile number to continue`
- OTP screen: `Verify your number` / `Enter the 4-digit code sent to +91 9876543210`
- Success toast: `OTP sent successfully`
- Support prompt: `Having trouble logging in? Call us at +91-80563 29742 for assistance.`
- Empty-state microcopy avoids exclamation points. Errors don't blame the user ("Invalid OTP" → "Please enter the 4-digit OTP").

**Emoji.** Product UI does **not** use emoji for decoration. A large emoji palette exists in `constants/Colors.ts` but it's for a user-editable shopping/list feature — users pick their own. In marketing, decks, docs, or any design output: **no emoji.** The one exception is the `💙` in the repo's boilerplate README, which is not part of the product.

**Legal / formal copy** (Terms, Privacy) uses traditional numbered sections, bolded sub-labels (`Account Data:`), and plain informational sentences. Never marketing-flavored.

---

## Visual foundations

**Palette strategy.** Dark-first. The base is a warm-neutral near-black (`#09090B`, with `#0A0A0A` also appearing as a legacy alias). Surfaces layer up through `#111111` → `#18181B` → `#27272A`. Text sits on the `zinc` ramp (white → `#E4E4E7` → `#A1A1AA` → `#71717A`). Two brand colors — **orange `#DE7D14`** and **purple `#6708C0`** — carry all primary interactive weight. Never introduce a third brand color; use indigo/coral/gold accents only for illustrations, charts, or illustrative moments.

**Brand gradient.** `linear-gradient(135deg, #DE7D14 0%, #6708C0 100%)`. The logo itself embodies this — `Uniq` in purple, `Brio` in orange — so the gradient is literally *the brand*. Use it on:
- Primary CTAs in marketing surfaces.
- Hero badges and section dividers.
- Subtle background washes at 8–12% opacity.
- **Not** on body text, not on semantic icons, not on small UI chrome.

**Type.** Product UI uses the platform system stack in React Native; for anything HTML-rendered we substitute **Inter** (UI) + **Plus Jakarta Sans** (marketing display). Space Mono is shipped with the codebase and is reserved for monospaced numbers, IDs, and code. Headings use tight letter-spacing (−0.02em at h1, −0.03em at display). Body copy runs 1.5–1.55 line-height at 14–15px.

**Backgrounds.** Flat OLED near-black. No repeating patterns, no grain, no hand-drawn illustrations. Imagery (where it appears — academy photos, course thumbnails) is warm/golden-hour-ish from the code references but is purely user-supplied content, not a brand treatment. Marketing surfaces may use very soft radial gradients (`--ub-gradient-soft` at ~12% opacity) to add depth behind hero sections. No full-bleed photo heroes.

**Corners.** Radii ladder: `sm 8px`, `md 12px` (default for buttons, inputs, small cards), `lg 16px`, `xl 24px` (modals, large cards). The floating tab bar is `9999px` (fully rounded). Avatars are circles.

**Cards.** `background: #18181B` (or `#27272A` for elevated), `border: 1px solid rgba(255,255,255,0.08)`, `border-radius: 12–16px`, and a **tinted** shadow using the brand colors at low opacity — `0 4px 12px rgba(222,125,20,0.08)` for cards, `0 8px 20px rgba(103,8,192,0.12)` for elevated/modals. This tinted-glow effect on dark backgrounds is a defining UniqBrio motif.

**Borders.** Four tiers: `rgba(255,255,255,0.06)` (dividers, barely there), `0.08` (default card border), `0.12` (input borders), `0.20` (emphasized). Focus state swaps any input border for solid `--ub-orange` at full opacity.

**Shadows / elevation.** No stacked multi-layer shadows. One tinted shadow per element. For floating chrome (the tab bar) the shadow is replaced by `backdrop-filter: blur(10px)` on a `rgba(17,17,17,0.92)` pill.

**Transparency & blur.** Used intentionally for three things only: the floating tab bar (high-blur on a dark translucent pill), modal overlays (`backgroundColor: 'transparent'` with the underlying blurred by OS conventions), and the `--ub-orange-tint-15` highlight behind the active tab indicator. Everywhere else surfaces are fully opaque.

**Hover states** (web). Primary buttons: swap to `--ub-orange-hover` (lighter). Surfaces/cards: brighten border to `rgba(255,255,255,0.12)` and add `--ub-shadow-glow-orange` at reduced strength. Links: swap color to `--ub-orange-hover`, keep underline.

**Press/active states.** Buttons shrink `transform: scale(0.98)` and swap to `--ub-orange-pressed` (darker). On native, `Pressable` with `opacity: 0.5` when disabled. Do not use color inversion.

**Animations.** Uses `react-native-reanimated` with spring physics — `damping: 20, stiffness: 120, mass: 1` for the floating tab indicator. For HTML outputs: 120–280ms durations on `cubic-bezier(0.2, 0, 0, 1)` (standard) or spring-like `cubic-bezier(0.34, 1.3, 0.64, 1)`. Fades are common, directional slides are rare, no bounces on structural elements. Modals use `animationType="slide"` from the bottom.

**Layout rules.**
- Safe-area aware everywhere (`react-native-safe-area-context`).
- Floating tab bar is always at the bottom, centered, `width = screenWidth / 2.5`, `bottomMargin: 20`.
- Screen padding: `24px` on login-class screens, `20px` on dashboards.
- Header is `paddingVertical: 16, paddingHorizontal: 20` with a `1px` bottom border.
- Max content width on tablet/web: `800px`.

**Gradient vs capsule decision.** Use solid `--ub-orange` capsule buttons inside the *product* (matches the RN code). Use the *gradient* on marketing surfaces and for hero / upsell moments (the logo, the "Upgrade" state, success banners for big milestones). Never mix both on one screen.

**Imagery mood** (where applied, e.g. course photos). Warm, tungsten/golden-hour lighting is the apparent preference in sample assets — cool photography clashes with the orange brand. When we don't have real imagery: use solid surface color + IconSymbol + generous whitespace. Placeholder avatars use initials on solid `--ub-purple` circles.

---

## Iconography

**System.** The mobile app uses **`@expo/vector-icons` / MaterialIcons** on Android and the web PWA, with **SF Symbols** on iOS via a cross-platform `IconSymbol` wrapper (`components/IconSymbol.tsx` — Android & web just render MaterialIcons regardless of the iOS name passed in). In practice **MaterialIcons** is what ships to ~100% of users on the PWA.

**For HTML deliverables**, we standardize on **Material Symbols (Outlined)** loaded from CDN. Stroke-weight 400, 24px default size, using the same names as the codebase (`bell`, `chevron.down`, `plus`, `checkmark` → `notifications`, `arrow-drop-down`, `add`, `check`).

```html
<link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined" rel="stylesheet">
<span class="material-symbols-outlined">notifications</span>
```

**Color.** Icons inherit the text color of their container. Active/selected icons: `--ub-orange`. Muted icons: `--ub-fg-muted`. Destructive icons: `--ub-error`. Gradient-filled icons do not exist in the product.

**Sizes.** Tab-bar icons `24px`, header icons `24–28px`, inline icons `20px`, utility/caption icons `16px`, the floating-action `+` inside a `24px` circle.

**Emoji.** Not used in product chrome. The `emojies` export in `constants/Colors.ts` is a user-pickable palette for a list/catalog feature and is not a brand asset.

**Unicode as chrome.** The close button in modals uses `✕` (U+2715) rather than a MaterialIcon — a deliberate minor quirk carried over into the design system. Checkmarks in checkboxes use `✓`.

**Logos.**
- `assets/logo-color.png` — full color lockup with graduation-cap + gear mark. Primary for light-ish contexts and marketing.
- `assets/logo-color-transparent.png` — alternate wordmark, gear/star elements, transparent bg.
- `assets/logo-white.png` — **monochrome white** wordmark. This is what's used on the app's dark surfaces (login splash). Use on backgrounds `#18181B` or darker.

**Do not** recreate the logo in SVG. Always use the PNGs provided.

---

## How to use

When building a new UniqBrio deliverable (slide, mock, prototype, landing page):

1. Create your HTML file.
2. `<link rel="stylesheet" href="../../colors_and_type.css">` (adjust depth).
3. `<link href="https://fonts.googleapis.com/icon?family=Material+Symbols+Outlined" rel="stylesheet">` for icons.
4. Use `.ub-h1`, `.ub-body`, etc for text; or the raw `--ub-*` custom properties.
5. Primary CTA in-product → solid `--ub-orange`. Primary CTA in marketing → the gradient.
6. For cards: `background: var(--ub-surface); border: 1px solid var(--ub-border); border-radius: 12px; box-shadow: var(--ub-shadow-card);`.
7. If you need a component that exists in the UI kit, copy its JSX from `ui_kits/mobile-app/` or `ui_kits/website/` rather than rebuilding.

## Caveats & substitutions

- **Fonts.** The production app relies on the OS system stack (iOS: SF Pro, Android/web: Roboto/Segoe). For cross-platform HTML we substitute **Inter** + **Plus Jakarta Sans** from Google Fonts. If the team has preferred webfonts, drop the TTFs into `fonts/` and update `colors_and_type.css`.
- **Icons.** Product ships MaterialIcons; HTML outputs use Material Symbols (Outlined) from Google Fonts CDN. Visually equivalent but the Symbols variant has better weight control.
- **Logo variants.** We have three PNGs; no SVG was provided. If an SVG exists, replacing the PNGs will give crisper marketing output.
