# Parasol — design system

> **Working name.** The brand is unnamed in the brief ("[BRAND NAME]"). Everything here uses
> **Parasol** as a placeholder wordmark. It appears in four places — `thumbnail.html`, `NavBar`
> (`brand` prop), `SiteFooter`, and the hero `<h1>`. Renaming is a find-and-replace on the string
> "Parasol"; no token or component depends on it.
> **There is no logo.** No mark was supplied, and none was drawn. Wherever a logo would go, the
> name is set in the display grotesk as plain type.

## The company

A social media management, web design and branding studio in California's Central Valley
(Modesto / Stockton / Turlock / Ripon / Tracy), serving clients regionally and remotely.

It sells three services à la carte — **branding, web design, social media management** — to
businesses that sell leisure: salons and spas, restaurants and bars, wedding venues and planners,
boutique studios and gyms, small consumer brands. Mostly owner-operators and marketing leads,
women 28–55, design-literate and Instagram-fluent.

The studio's own concept, and the line the site is built around: **"we run your front of house
online."** Restaurants and salons already use "front of house" for the part of the business the
guest experiences. Branding, website and social are three surfaces of one room.

The homepage has one job: convince a discerning owner that this studio has better taste than
their current option, and get an inquiry. Its second job is to filter — the studio takes four
clients at a time and says so.

### Hard content constraint (non-compete — do not break)

The studio may **not** name med spas, medical aesthetics, injectables, or any specific
medical-aesthetic treatment or service category, and must not use imagery that reads as a
treatment room. Describe the space only in broad experience-industry terms: "beauty and
wellness", "businesses whose clients book appointments", "places people go to feel better".
Every list of client types in this repo obeys that rule; keep it that way.

### Sources

- **The written brief pasted into chat** (Aug 2026): thesis, palette hexes, page structure,
  motion spec, copy voice, quality floor.
- **Review notes** (Aug 2026): the first build read cold, formal and unfinished. Three decisions
  were reversed and are recorded below under "What changed in review" — read that section before
  re-adding anything it removed.
- **Moodboards** were described in the brief (striped parasols, cabana awnings, blue gingham,
  tracked-caps foundry credits) but the image files were **not attached**. Nothing is traced.
- **No codebase, Figma file, deck or photography was provided.** No component inventory existed,
  so the primitives are a standard set sized to this brand's needs.
- **Reference named by the client:** sipsocial.agency, as a competitor they admire. Its *warmth
  and approachability* informed the voice and the temperature of the palette application. Nothing
  of its layout, wordmark or distinctive treatments is reproduced.

## What changed in review

The first two builds followed the brief literally and came out cold, then generic. Five reversals.
**Read this before re-adding anything it removes** — each one was a specific diagnosis, not taste.

| Brief said | Now | Why |
|---|---|---|
| Hero on a full-bleed `--vista` field | Hero on `--espresso`; vista is **one block, mid-page** | A large saturated blue field read as tech/SaaS, not hospitality. |
| Display in Adobe Caslon Pro Italic (high-contrast garalde) | **Bricolage Grotesque** sentence case, plus **Instrument Serif Italic** for one warm phrase per screen | The garalde read formal and editorial — a law firm, not a studio you would have coffee with. |
| A scalloped striped awning on up to three surfaces | **Removed.** The stripe survives as a thin band; no scallop anywhere | It read as spikes rather than a valance, and dated the page. |
| Tracked caps as a texture, used for "eyebrows, captions, nav, form labels, footer" | Kept for captions, nav, form labels, prices, fine print and the footer — **removed from every section opener** | All nine sections opened with a tracked-caps kicker ("WHAT WE DO", "PROCESS", "PRICING"). That is the single most saturated AI tell there is, and it made nine sections share one identical armature. |
| Services and pricing as separate sections; `--paper` as the content surface | **One menu section** with leader dots; `--paper` re-cut as a true off-white | Two three-column card grids were doing the same job twice. And a near-white at chroma 0.022 / hue 92 is beige — the default AI background of the moment, and something the brief itself warned against ("**Not** the whole site"). |

The seven palette tokens are unchanged in intent; `--paper` was re-cut from #FBF6E6 to a true
off-white, at the client's direction, to kill the beige.

## The signature device — the menu

Every one of these clients prints a menu: salons, restaurants, venues, studios. So the studio sets
its own services the way its clients set theirs — **name, leader dots, price** — in one section
that answers "what do you do" and "what does it cost" at the same time.

It earns its place three ways: it borrows the client's own artefact rather than agency vocabulary,
it collapses two identical card grids into one typographic spread, and it is deliberately
**type-only**, which gives the page a rest between the hero photographs and the work grid.

Rules: **never number the rows** (a menu does not number its dishes, and these services are à la
carte), the fine print is the only tracked-caps text in the row, and there is no separate pricing
section — a second answer to the same question is what created the duplication in the first place.

## Section cadence — no eyebrows

Sections are identified by their headings, not by labels above them. The heading changes size and
shape by section; some carry a lead alongside, some stand alone, one is a menu, one is a plain
paragraph. **If every section on a page starts with the same three-part armature, the page has one
idea in it used N times** — which is what "vibe coded" looks like from the outside.

Numbered markers appear in **exactly one place**: the process, where the order is real information
the reader needs. Services are explicitly à la carte, so numbering them would be decoration.

## Content fundamentals

**Person.** First person plural, always. "We take four clients at a time." Never "I", never third
person ("Parasol believes…").

**Register.** Warm and personal, but not cute: plain, specific, a little dry. Confident without
hype. Concrete nouns, short sentences, active voice. Sentence case everywhere except tracked-caps
utility text. Never lowercase-whisper branding.

**Warmth comes from specificity, not adjectives.** "It starts with coffee." "One salon and one
restaurant on the same block." "Photography we take ourselves." Not "we're passionate about
storytelling."

**Punctuation.** No exclamation points. No emoji, ever. Em dashes are fine; ampersands are fine
in client names. Numerals stay plain ("$1,800 / month", "12 posts and 8 stories").

**Buttons and states.** A button names its outcome and keeps that name through the flow:
"Send inquiry" → success state "Inquiry sent". Errors say what happened and what to do:
"Add a business name", not "Invalid input". Empty states get direction, not mood.

**Banned:** elevate, unlock, in today's digital landscape, we're passionate about, let's create
magic together, level up, seamless, best-in-class, "full-service agency".

**Examples in the house voice** (all live in the UI kit):

- "We run the front of house for places people love going."
- "We make salons, restaurants and venues look as good online as they do in person."
- "Your brand, your site and your feed are one room."
- "We take four clients at a time, so we say no often."
- "Not for you if you want volume posting, the cheapest quote, or twelve rounds of revisions."
- "Coffee first, contracts later."
- "Every project is quoted after the coffee. These are floors, not averages."

## Visual foundations

**The one-sentence direction.** A warm, sunlit hospitality studio: the printed collateral of a
good neighbourhood restaurant. Warm-dark and confident, not cream and precious.

**Colour.** Seven tokens, no eighth. `--espresso` #43302E ink and the opening field · `--vista`
#78A2D2 one mid-page block · `--powder` #C1DBE8 soft field · `--buttermilk` #FFF1B5 one thin band
and small marks · `--paper` a true off-white, `oklch(97.8% 0.002 65)` · `--mocha` #6E534B borders
and muted text · `--ember` #B4442E micro-accent only. Authored in OKLCH in `tokens/colors.css` with
every contrast pair measured in a comment.

**The off-white took three attempts, and the failures are worth knowing.** Chroma 0.022 at hue 92
(the brief's #FBF6E6) reads as **beige**. Dropping to chroma 0.005 at espresso's own hue 25 reads
as **pink** at that lightness. What works is near-zero chroma at a neutral-warm hue — 0.002 at 65:
imperceptibly warm, unmistakably white. Warmth is carried by the accents, the type and the
photography, never by the body surface.

**Field order is the decision that matters.** The page opens **warm-dark** on espresso, drops to
off-white for the body, and alternates paper / `--paper-warm` to keep the scroll moving. Vista
appears exactly once, mid-page, and buttermilk exactly once, as a thin client band — both read as
deliberate events rather than the site's temperature. Body copy is espresso on paper (11.4:1) or paper on espresso (11.4:1). Buttermilk on
espresso (10.9:1) is the display pairing; buttermilk on vista (2.3:1) is **never** text. Ember is
never a button fill and never more than ~2% of a screen. There is deliberately **no green token**;
mint lives in photography only.

**Type.** Three families, two registers, no more. **Bricolage Grotesque** carries display —
sentence case, weight 500, tracking −0.03em, line-height 1.04 (a grotesk at display size wants
compression, not air). **Instrument Serif Italic** is the warm, personal register, opt-in via
`.accent` or the `Accent` component, for exactly **one phrase per screen** — never body, labels or
buttons. **Instrument Sans** carries body (16–18px, line-height 1.55, measure 62ch) and every
tracked-caps label (11px, uppercase, 0.14em). `text-wrap: balance` on h1–h3, `pretty` on prose.

**Spacing and layout.** The stripe width is still the rhythm unit: `--stripe-w: 48px`. Gutters
(48), section padding (96 / 72), radii and gaps all derive from it. Container 1200px, narrow
816px. Grid and flex with `gap` only; nothing positioned by margin stacking. The nav is the only
fixed element.

**Composition — the rule that keeps restraint from becoming emptiness.** A section opener sets its
heading and its lead **side by side** and closes on a hairline the content hangs from
(`SectionHeader`'s `split`, on by default; collapses to one column under 900px). Stacking a huge
heading over a narrow lead in the left third of the page, with 2u of dead cream above it, is the
failure mode this system is most prone to — it reads unfinished, not editorial. Every section
either fills its width or is deliberately narrow. Sections carry their own image, tag row or
number band so nothing floats in space. A hotel's printed menu is dense; restraint is about how
few *kinds* of element there are, not how much air surrounds them.

**Backgrounds.** Flat colour fields, full-bleed, one per section — never gradients, never blurred
blobs, never texture behind text. Two patterns: the **stripe** (48px, 1:1, buttermilk + paper,
vertical — a thin section band, the button hover fill, and the page transition) and **gingham**
(powder on warm paper at 9px and 15% — the inquiry field only, one place per page, never beside
the stripe). Imagery is warm and sunlit: buttermilk light, mid-afternoon shade, real rooms and
details. No cool-grey stock, no treatment-room imagery, no b&w, no grain.

**Photography is a drop target, not a placeholder.** Every frame in the kit has a `slotId` —
drag a photo on and it fills and persists. Empty frames show a warm field and a caps label naming
what belongs there ("The room", "A detail", "Something printed"). Never stock photos, and never a
bare blank rectangle: an unlabelled empty frame reads as a broken image, which is the fastest way
to make a page look cheap.

**Corners and edges.** Radius is almost zero: 0 for fields and bands, 2px for inputs and image
frames, 4px for buttons, pill **only** for chips and tags. Borders are hairlines: 1px `--mocha` at
34% (18% soft); the ember accent rule is 2px and short. Rules and bands replace boxes.

**Cards and depth.** Flat. `PaperCard` is a warm panel with a hairline edge, 2px radius, **no
shadow**. The system defines one shadow (`--shadow-dialog`) and one bar rule (`--shadow-bar`), for
dialogs and the condensed nav; nothing else casts. No hover lift, no glassmorphism, no frosted
panels. Transparency is used only for hairlines and tints (`color-mix` at 12–34%) — never blur.

**Animation.** GSAP timelines + ScrollTrigger, Lenis smooth scroll at lerp 0.09. Defaults
`duration: 0.6, ease: "power3.out"`. Eases are power2–power4 and expo only — no bounce, elastic or
back overshoot. Transform and opacity only. Named durations: 220ms links, 260ms buttons, 300ms nav
condense, 400ms images, 500ms heading reveals, 500/400ms for the wipe. The signature transition is
the **stripe wipe**: striped columns sweep in from the left and clear right. Stripes animate
nowhere else.

**Every reveal is a `fromTo` with `immediateRender: false`**, so the start state applies only when
the tween begins — content is painted from the first frame, and a throttled ticker (background tab,
headless render, print) can never leave the page blank. A watchdog plants the final state if the
ticker has not advanced 400ms after mount. **`gsap.from` is banned** for anything touching
`autoAlpha`: it applies its start state immediately, which is exactly the "ships blank" failure the
brief forbids. `gsap.matchMedia()` with `isDesktop` / `isMobile` / `reduceMotion`; under reduced
motion durations are 0 — content arrives, it just doesn't travel.

**Interaction states.** Links: a 2px ember underline draws left to right in 220ms and retracts the
same way (the only moving ember). Buttons: the house stripe wipes in from the left in 260ms and the
label crossfades to espresso; press darkens with `brightness(0.94)` — no shrink, no lift. Images:
`scale(1.02)` plus a warm buttermilk tint over 400ms. Nav: condenses after 80px and gains a paper
bar with a hairline; it never hides on scroll-up. Fields: the label reads as a placeholder at rest
and floats above the box as tracked caps on focus, 2px vista focus ring, validation on blur only.
Focus is visible on everything (2px, 3px offset; buttermilk on deep fields). **No custom cursor.**

**Z-index.** Semantic scale: base 0, raised 10, sticky 100, nav 200, overlay 300, dialog 400,
transition 500.

**Transition interaction states; never transition a state derived from scroll or mount.** A CSS
transition only advances while the renderer is producing animation frames. In a headless render, a
background tab, a print pass or a throttled preview it never runs, and the property **freezes at its
initial value**. The nav learned this the expensive way: its condensed paper bar was a transitioned
background, its initial value was transparent, and so the whole nav rendered invisible over the
off-white page while still intercepting clicks across the top 66px.

The rule that follows: hover and focus may be transitioned, because they can only be entered in a
live browser that is already producing frames. Anything driven by scroll position or by mount must
land instantly. This is the same principle as the GSAP reveals above — never gate a visible state on
an animation — and it applies to plain CSS just as much.

It took three passes to clear because the same bug had four sites, and each fix revealed the next:
the bar's background, the nav links' colour, the wordmark's colour, and `Button`'s colour (the nav
flips the button's `tone` and `variant` from scroll position, so the button inherits the problem from
its consumer). **When auditing for this, search for every transitioned property on any element whose
value depends on scroll state — not just the one that looks broken.** `Button` therefore transitions
`filter` alone, and the wordmark transitions `font-size` alone.

## Iconography

**There is no icon set, and that is the direction.** Tracked caps do the work icons usually do. No
icon font, no sprite sheet, no SVG icon library was supplied, and none was drawn or substituted.

Where UI needs a mark it is drawn in CSS from the palette: the `Select` caret is a 9×6px
`clip-path` triangle; the `Checkbox` tick is two 2px borders rotated −45°; the `NavBar` mobile
toggle is three 1px rules; the `Marquee` separator is a 5px ember square. **No emoji, anywhere.**
No unicode symbols standing in for icons (the middle dot in "Modesto · Stockton" is punctuation).

If a future surface needs icons (a dashboard, a booking flow), use **Lucide** from CDN at 1.5px
stroke, 20px, `--espresso` — closest to this system's hairline weight — and flag it as an addition.

## Components

All in `components/`, exported on `window.ParasolDesignSystem_5a4a11`. Each has a `.d.ts` props
contract and a `.prompt.md` with usage.

**core/** — `Button` (stripe-wipe hover; primary / secondary / ghost, ink / paper tones) ·
`TextLink` (ember underline draw) · `Eyebrow` (the tracked-caps workhorse) · `Rule` (hairline or
the short ember mark) · `SectionHeader` (eyebrow + display heading + lead alongside) · `PaperCard`
(flat hairline panel) · `Notice` (inline form / empty state).

**forms/** — `Input` · `Textarea` · `Select` (native, CSS caret) · `Checkbox` · `ChoiceGroup` (chip
multi-select). Placeholder-style labels that float to caps on focus, vista focus ring, blur
validation.

**brand/** — `MenuRow` (**the signature device**: name, leader dots, price) · `StripeBand` (the
locked stripe as a thin band) · `GinghamField` (the quiet pattern) ·
`Marquee` (client names, constant linear speed) · `Frame` (photo drop slot or labelled warm field,
hover scale + tint) · `Accent` (one phrase in the italic serif) · `StripeWipe` (the page
transition).

**navigation/** — `NavBar` (transparent over the hero, condenses to a paper bar after 80px, mobile
panel in espresso).

### Intentional additions

No source defined a component inventory, so this is a from-scratch set. Two entries are
brand-specific rather than generic: `MenuRow` is the house device, `StripeWipe` exists so the
transition is never re-drawn ad hoc, and `Accent` exists to keep "one warm phrase per screen"
enforceable in code. Standard
primitives the brand has no use for (Tabs, Dialog, Toast, Tooltip, Switch, Avatar, Badge) were
deliberately **not** built.

### Removed in review

`Awning`, `AwningWipe` and `Swash` were deleted along with the scallop CSS and the Cormorant
display face. `StripeWipe` replaces `AwningWipe`; `Accent` replaces `Swash`. The kit's `Services`
and `Pricing` sections were replaced by the single `Menu` section. Do not re-add any of them.

`Eyebrow` and `SectionHeader` both survive, but read their `.prompt.md` files before using them:
`Eyebrow` is restricted to captions, nav, form labels, prices, fine print and the footer, and
`SectionHeader`'s `eyebrow` prop should be left unset.

## UI kits

`ui_kits/marketing_site/` — the studio's only product surface. `index.html` (homepage, 1440×900),
`case-study.html`, `mobile.html` (390×844). Interactive: nav condense, Lenis in-page scrolling,
the stripe wipe between views, and an inquiry form that validates on blur and lands on "Inquiry
sent". See that folder's README for the section breakdown.

## Fonts

All three faces are Google Fonts, loaded from `tokens/fonts.css` with `font-display: swap`. The
brief's Adobe pairing (Adobe Caslon Pro Italic + Neue Haas Grotesk Text) was **replaced, not
substituted** — see "What changed in review". If you want to revisit the Adobe faces, note that
Caslon is what made the first build read formal; a warmer Adobe alternative would be closer to the
brief's intent than Caslon itself.

## Index

| Path | What it is |
|---|---|
| `styles.css` | The entry point consumers link. `@import` lines only. |
| `tokens/fonts.css` | Webfont loading and the type-direction note. |
| `tokens/colors.css` | Palette, tints, semantic aliases, measured contrast, field order. |
| `tokens/typography.css` | Three families, sizes, weights, tracking, measure. |
| `tokens/spacing.css` | The 48px rhythm unit and everything derived from it, radii, z-index. |
| `tokens/motion.css` | Durations, the permitted eases, staggers. |
| `tokens/elevation.css` | Hairlines, the two shadows, focus ring. |
| `tokens/patterns.css` | The locked stripe, gingham, `.accent`, marquee keyframes. |
| `tokens/base.css` | Element defaults, link states, focus, reduced motion. |
| `components/core` · `forms` · `brand` · `navigation` | 19 primitives, each with `.d.ts` + `.prompt.md` + a card. |
| `guidelines/*.card.html` | Foundation specimen cards (Colors, Type, Spacing, Brand, Motion). |
| `ui_kits/marketing_site/` | Homepage, case study, mobile — plus its own README. |
| `thumbnail.html` | The system's tile. |
| `assets/` | Empty on purpose — see `assets/README.md`. |
| `SKILL.md` | Agent Skills entry point. |
