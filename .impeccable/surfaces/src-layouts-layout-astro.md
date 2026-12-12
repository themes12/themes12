---
version: 1
slug: "src-layouts-layout-astro"
primary_target: "src/layouts/Layout.astro"
related_targets: ["src/pages/index.astro","src/pages/blog/[...id].astro","src/pages/blog/[...page].astro","src/pages/about.astro","src/pages/leaderboard.astro","src/styles/typography.css"]
---

# t3m.dev — whole site (home, writing, posts, tags, about, Lanna Eval, 404)

Mode: Read. Every route is reading or reference; code-led build.

Audience and job: researchers, people curious about Lanna and low-resource NLP, and general readers. They read a long technical post comfortably, then learn who wrote it. Home opens with the latest writing.

Constraints from the user: no template look, no corporate or sales feel, Lanna is a topic and never a theme, nothing hard to read and no effect-heavy motion. English-only copy. The user liked the first "Preprint" direction but found it "too much"; this is its quiet rendition (no margin stamp, no document numbers, no running head).

## Direction contract

THESIS: Every page is set like a quiet research paper: scientific serif, booktabs rules, captioned tables, plain text navigation. It refuses the incumbent card-badge-icon template (rounded bordered cards, hash badges, icon breadcrumbs).

OWN-WORLD: White paper and near-black ink; dark theme is charcoal paper and pale ink. One link ink (navy #1a3a8a, pale blue in dark). Gray hairlines. STIX Two Text sets all reading and headings; Inconsolata sets code and small metadata only. Rules come in two weights, 1.5px heavy and 0.6px light, as in booktabs. No cards, badges, pills, rounded boxes, or icon breadcrumbs.

STORY: The reader sees the latest writing and who writes it. They open a post, read it comfortably with tables, Tai Tham and references set in the paper style, then reach the leaderboard, the papers, or About.

FIRST VIEWPORT: Home is a centered column about 760px wide. The header has `t3m.dev` in bold serif on the left and Writing, Lanna Eval, About and the theme toggle on the right, over a heavy rule. Below it: the name as H1 (about 34px), a two-line intro, a light rule, the "Latest writing" heading, then rows with a 120px date column, a 22px semibold title, a one-line description and mono metadata. The primary action is the first title.

FORM: Quiet Preprint, from the safer-register lineup (grounded card 1, the user's steer from "The Preprint", #3 on the ranked list); seed:22b521a0d49b49a0. Signature interaction: on posts, the contents rail flags the current section with a heavy ink rule that slides to the active item (exponential ease-out, off under reduced motion). The only other motion is the color change on link underlines. Kept raises: one index lists posts, papers and the leaderboard together; state is shown by marks (bold best, underlined second, ruled current item), never by color alone.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions
- `public/static/logo.svg` stays unused.
- Geist and Google Sans font files remain in `public/fonts` but are no longer loaded.
