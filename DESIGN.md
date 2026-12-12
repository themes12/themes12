---
name: t3m.dev
description: A personal research blog set like a quiet preprint, with a scientific serif, booktabs rules and one link ink.
world: "seed:22b521a0d49b49a0"
colors:
  paper: "#ffffff"
  ink: "#161616"
  link-ink: "#1a3a8a"
  muted-ink: "#5b5b5b"
  hairline: "#d6d6d3"
  muted-paper: "#f2f2f0"
  selection: "#d9e1f7"
  caution-ink: "#7a4b00"
  danger-ink: "#9b1c1c"
  dark-paper: "#17181a"
  dark-ink: "#e6e4df"
  dark-link-ink: "#a9bdf5"
  dark-muted-ink: "#a6a39d"
  dark-hairline: "#3a3b3f"
  dark-muted-paper: "#222326"
  dark-selection: "#2f3b5c"
  dark-caution-ink: "#e3b860"
  dark-danger-ink: "#f09a8f"
typography:
  display:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Talom', Georgia, 'Times New Roman', serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.12
  headline:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Talom', Georgia, 'Times New Roman', serif"
    fontSize: "2.25rem"
    fontWeight: 600
    lineHeight: 1.15
  title:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Talom', Georgia, 'Times New Roman', serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.3
  body:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Talom', Georgia, 'Times New Roman', serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.65
    fontFeature: "'kern' 1, 'liga' 1, 'onum' 1, 'pnum' 1"
  label:
    fontFamily: "'STIX Two Text Variable', 'STIX Two Text', 'Talom', Georgia, 'Times New Roman', serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    letterSpacing: "0.08em"
  meta:
    fontFamily: "'Inconsolata Variable', Inconsolata, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
    fontFeature: "'tnum' 1"
rounded:
  none: "0"
  code: "2px"
spacing:
  gutter: "1.25rem"
  row: "1.25rem"
  date-column: "7rem"
  measure: "38rem"
  column: "47.5rem"
components:
  link-ink:
    textColor: "{colors.link-ink}"
  link-quiet:
    textColor: "{colors.ink}"
  nav-link:
    textColor: "{colors.ink}"
    typography: "{typography.body}"
  section-label:
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
  entry-row-title:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
  entry-row-date:
    textColor: "{colors.muted-ink}"
    width: "{spacing.date-column}"
  meta-line:
    textColor: "{colors.muted-ink}"
    typography: "{typography.meta}"
  tag:
    textColor: "{colors.muted-ink}"
    typography: "{typography.meta}"
    rounded: "0"
    padding: "0.0625rem 0.4375rem 0.125rem"
  fact-label:
    textColor: "{colors.muted-ink}"
    typography: "{typography.label}"
  inline-code:
    backgroundColor: "{colors.muted-paper}"
    rounded: "{rounded.code}"
    padding: "0.08em 0.3em"
  back-to-top:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.muted-ink}"
    rounded: "{rounded.none}"
    size: "40px"
---

# Design System: t3m.dev

## Overview

**Creative North Star: "The Quiet Preprint"**

Every page is set like a research paper a careful author typeset for themselves: white paper, near-black ink, a scientific serif, and horizontal rules in two weights as in LaTeX booktabs. Navigation is plain text, state is a mark on the page, and the only colour that is not ink is the navy of a link. The system was chosen after a louder "Preprint" rendition read as too much, so restraint is the standing preference: no margin stamps, no document numbers, no running head.

Density is that of a paper, not a dashboard. One centred column (47.5rem) carries every page; running text holds a ~70-character measure inside it while tables, figures and code take the full column. Hierarchy comes from size, weight and rules, never from boxes. Lanna appears only as content: Tai Tham text is set in Talom inside the serif stack, never used as ornament.

The system refuses the template look it replaced: rounded bordered cards, hash badges, pills, icon breadcrumbs, tinted callout boxes, shadows and gradients.

**Key Characteristics:**
- One serif (STIX Two Text) for all reading and headings; mono (Inconsolata) only for metadata and code.
- Two rule weights: heavy 1.5px for structure (header, table top and bottom, reference list, post navigation), light 0.75px for subdivision (rows, table heads, callouts).
- One link ink, navy in light and pale blue in dark, used only for links.
- State is shown by marks: underline, weight, a rule. Never by colour alone.
- One motion moment: the contents marker sliding to the current section.

## Colors

Paper and ink with grey hairlines and a single navy link ink; everything else is a tint of ink.

### Primary
- **Link Navy** (link-ink; dark: dark-link-ink): links only. Body links carry a 0.06em underline at 35% of the ink that goes solid on hover. Also the focus ring and the input caret. Never fills, never bars, never state.

### Neutral
- **Paper** (paper; dark: dark-paper, a charcoal): page ground. The only surface.
- **Ink** (ink; dark: dark-ink, a pale warm grey): body text, headings, and every rule (`--rule` equals ink). Figure bars are ink at 80%.
- **Muted Ink** (muted-ink; dark: dark-muted-ink): dates, metadata, section labels, list markers, reference counters, captions, inactive contents entries.
- **Hairline** (hairline; dark: dark-hairline): the light grey that separates index rows, the contents rail track, and the back-to-top square's border.
- **Muted Paper** (muted-paper; dark: dark-muted-paper): the faint ground under inline and block code. Nowhere else.
- **Selection** (selection; dark: dark-selection): text selection only.

### Tertiary (callout label inks)
- **Caution Ink** (caution-ink) and **Danger Ink** (danger-ink): only the run-in label of warning, important and danger callouts. The label text always names the kind, so the colour is never the only signal.

### Named Rules
**The One Link Ink Rule.** Navy means "this is a link" and nothing else. Data, current state, emphasis and decoration are set in ink.

**The Marks Not Colour Rule.** Current, best and selected are shown by underline, weight or a rule: the current nav item gets a 1.5px ink underline, the best score is bold and the second underlined, the current contents entry gets the heavy ink marker.

## Typography

**Display Font:** STIX Two Text Variable (with Georgia, Times New Roman)
**Body Font:** STIX Two Text Variable, with Talom scoped to Tai Tham (U+1A20-1AAF, size-adjust 118%)
**Label/Mono Font:** Inconsolata Variable (with ui-monospace, Menlo, Consolas)

**Character:** A single scientific serif does all the speaking, from post titles to footnotes; the mono is a quiet instrument readout for dates-adjacent metadata and code. No sans-serif exists in the system.

### Hierarchy
- **Display** (600, 2.125rem mobile to 2.75rem, 1.12): post titles only, followed by an italic deck at 1.1875 to 1.3125rem in ink at 75%.
- **Headline** (600, 2rem to 2.25rem, 1.15): page titles (home name, Lanna Eval, About, Writing).
- **Title** (600, 1.3125rem to 1.375rem, 1.3): index entry titles; post-navigation titles at 1.125rem.
- **Body** (400, 1.125rem mobile, 1.1875rem from 40rem, 1.65): running text with old-style proportional figures, capped at a 38rem measure. In-prose headings are 650 weight with lining figures at 1.5em (h2), 1.3em (h3), 1.1em (h4); h6 is italic.
- **Label** (600, 0.8125rem, 0.08em tracking, uppercase, muted ink): names a list or a navigation slot ("Latest writing", "Contents", "Older", "Newer"). It labels a region; it never sits above a page or post title.
- **Meta** (Inconsolata 400, 0.875rem, 1.45, tabular figures, muted ink): project dates and other short machine-like values. Never join items with a middle dot or any other glyph separator.

**The No Separator Glyph Rule (owner decision, 2026-12-12).** The site does not use "·", "|" or "/" between items. A run of items is given structure instead: tags become square labels, front matter becomes labelled facts, a reading time or kind moves under the date, a venue follows an author list as a citation does, and anything else takes a comma or its own line. Separating items with extra space alone was tried and rejected as looking odd.

### Named Rules
**The Mono Is Metadata Rule.** Inconsolata appears only in metadata lines and code. Headings, navigation, captions and tables are serif.

**The Tai Tham Is Content Rule.** Lanna script is set where the text is Lanna, in Talom through the serif stack. It is never a background, divider, logo flourish or texture.

## Layout

One centred column, 47.5rem wide with 1.25rem side padding, holds header, page and footer on every route. Running text inside `.prose` caps at 38rem (about 70 characters); tables, figures, code blocks and the side-by-side comparison use the full column.

The header is the site name in bold serif on the left and Writing, Lanna Eval, Pappim, About and the theme toggle on the right, over a heavy rule. Lanna Eval and Pappim are the two featured works; Pappim opens the app at pappim-lanna.t3m.dev in the same tab. The footer is a light rule with the copyright line and plain text social links.

The writing index is a list of rows: a 7rem date column (month and year, or month and day inside a year group, with the reading time or the kind, "Paper", "Leaderboard" or "Project", on a smaller second line) and a content column with title, one-line description in ink at 78% (max 60ch) and, for posts, a row of tag labels. Rows are separated by light hairlines with 1.25rem vertical padding; below 640px the date stacks above the title. Home shows the latest six, with an "All writing" link at the right of the "Latest writing" label only when there are more entries than it shows; nothing follows the list. /blog shows the full shared index.

Post pages widen to a three-track grid from 1280px: the contents rail in the left side column (sticky, up to 15rem), the article in the centre column, and an empty right track. Below 1280px the rail becomes a sticky contents bar under the header with the current section name and a 2px progress line. A back-to-top square appears at 640px and up.

## Elevation & Depth

The system is flat. There are no shadows, no tonal layers and no gradients; Expressive Code's frame shadow is explicitly set to none. Depth and grouping come only from rules: heavy 1.5px ink rules bound a structure, light 0.75px rules subdivide it, hairline grey separates repeated rows.

### Named Rules
**The Rules Not Boxes Rule.** Group with horizontal rules, not containers. If a grouping seems to need a box, it needs a heavy rule above and below instead.

## Shapes

Corners are square. Code blocks and their tabs have zero radius and zero border; the back-to-top control is a square with a light border. The single exception is inline code, which takes a 2px radius on its muted-paper ground (and keyboard keys, 3px, with a 2px bottom border as the keycap convention). Vertical rules appear only as the contents rail track, the blockquote's light left rule, and the column split in side-by-side and post navigation.

## Components

### Links
- **Ink link:** link navy, 0.06em underline at 35% opacity of the ink, offset 0.2em; underline goes solid on hover over 160ms ease-out. Used in prose and for page-level links.
- **Quiet link:** inherits ink, underline transparent until hover. Used for entry titles, the site name, footer links, tag links and post-navigation titles, where the context already says "link".
- **Focus:** 2px link-navy outline, 3px offset, on every focusable element.

### Navigation
- **Header nav:** serif 1.0625rem in ink. Hover shows a grey 1.5px underline at 0.32em offset; the current section carries a 1.5px ink underline. No icons, no pills.
- **Theme toggle:** a muted 18px moon or sun line icon in a 32px hit area, ink on hover. The only icon in the header.
- **Post navigation:** a two-cell grid between heavy rules, split by a light vertical rule; each cell is a section label ("Older", "Newer", or "Previous part", "Next part", "Part of") over a semibold quiet-link title. An empty end says so in a muted sentence.

### Index Row (signature)
Date in muted serif with tabular figures and a small second line beneath it (reading time, or the kind), then a semibold title, a one-line description, and for posts a row of tag labels. Papers show their author list with the site author in bold, as on a CV, followed by the venue in italics, and are dated by month only. The site author is credited as both "T. Phuttaamart" and "T. Phutaarmart"; both are set in bold.

### Tag label
Each tag is a square label: Inconsolata 0.8125rem in muted ink inside a 0.75px border (ink at 22% over paper), no fill, no radius, 0.375rem apart. Post tags link to their tag page and darken border and text to ink on hover; project tech tags are plain. On coarse pointers the padding grows. This is the one boxed element on the site, an owner decision (2026-12-12); it does not license cards, pills or rounded badges.

### Fact list
Labelled facts set the way a paper sets its front matter: a small uppercase label (0.75rem, weight 600, 0.08em tracking, muted) above each value, items in a wrapping row 2rem apart. Used for the post byline (Author, Published, Reading time, plus With all parts and Parts for series) and the leaderboard header (Models, Questions, Categories, Top accuracy, Scored), where values are set in Inconsolata. Posts, papers, the leaderboard and featured projects (a project with `featured: true` and a start date, such as Pappim) share the one list, newest first. Papers and projects are dated by month only.

### Contents Rail (signature)
A light vertical hairline track with muted 0.9375rem entries, indented by heading depth relative to the shallowest heading. The current section turns ink, and a 2px ink marker slides along the track to it over 420ms with cubic-bezier(0.16, 1, 0.3, 1); under reduced motion it jumps. This is the system's one motion moment.

### Booktabs Table
Heavy ink rules top and bottom, a light ink rule under the head, no vertical rules and no zebra striping. Head cells 650 weight, bottom-aligned; numbers lining and tabular, right-aligned in data tables. On Lanna Eval the best value per column is bold and the second underlined. Captions read "Table n." in semibold ink followed by muted text, set above tables; "Figure n." captions sit below figures. Below 640px the leaderboard folds Method and Correct into the model cell.

### Figure Bars
Horizontal bars 9px tall: ink at 80% on a hairline track at 55%, with a rank number, model name and right-aligned value. Bars are never navy.

### Callout
Set like an amsthm environment: a bold run-in label ("Note.", "Theorem (Name).", "Proof.") between light hairline rules, no tinted box. Theorem-like kinds set the body italic; proofs end with a right-aligned ∎. The label takes note, caution or danger ink by kind; the body is always ink. A muted chevron at the right toggles it open.

### Side by Side
A two-column passage comparison between heavy rules, split by a light rule, each column headed by a section label and a muted text "Copy" control with a small copy line icon; the label reads "Copied" for 1.6s after use. Stacks to one column below 768px.

### References
Footnotes render as the paper's reference list: a heavy rule, a visible "References" heading, and entries numbered "[n]" in muted lining figures. In-text references are bracketed superscripts without underline; the backreference ↩ is a muted text glyph, link navy on hover.

### Code
Expressive Code with GitHub light and dark themes, Inconsolata at 0.875rem and 1.6 line height, muted-paper ground at 60%, no border, no radius, no frame shadow, transparent tab bar. Inline code uses the 2px-radius muted-paper chip at 0.88em.

## Do's and Don'ts

### Do:
- **Do** set every page in the 47.5rem column and keep running text at the 38rem measure.
- **Do** use the heavy 1.5px rule for structure and the light 0.75px rule for subdivision; use hairline grey between repeated rows.
- **Do** reserve link navy for links; set data, bars and state in ink.
- **Do** show state with marks: underline for current, bold for best, underline for second, the ink marker for the current section.
- **Do** caption tables and figures as "Table n." and "Figure n.".
- **Do** set Tai Tham in Talom wherever the content is Lanna.
- **Do** keep motion to colour transitions on underlines (160ms ease-out) and the contents marker; turn the marker off under reduced motion.

### Don't:
- **Don't** use cards, pills, rounded boxes, tinted callout boxes, shadows, gradients or icon breadcrumbs. Square hairline tag labels are the single exception.
- **Don't** join items with "·", "|" or "/"; see The No Separator Glyph Rule.
- **Don't** use colour as the only signal of state, rank or category.
- **Don't** use Inconsolata for headings, navigation, captions or tables.
- **Don't** use Lanna script or motifs as decoration.
- **Don't** put an uppercase label above a page or post title; section labels name lists and navigation slots only.
- **Don't** add icons except on controls that need them (theme toggle, back to top, copy, disclosure chevron).
- **Don't** load Geist or Google Sans; the files left in public/fonts are unused leftovers, not part of the system.
