# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

A broad readership, with no single audience ranked above the others (confirmed 2026-12-12):

- **Researchers** in NLP and LLMs who come for publications, research notes, and the Lanna LLM Eval leaderboard.
- **Interested readers** following low-resource language work, Kam Mueang, and the Lanna (Tai Tham) script, including people from the Northern Thai community.
- **General readers** who arrive at a post from search or a share link and may know nothing about the author.

Everyone shares one job: read something worth reading, then understand who wrote it.

## Product Purpose

t3m.dev is the personal website and blog of Thiti Phutaarmart, a full-stack developer and NLP researcher from Thailand who now lives in Ishikawa, Japan (M.S. Information Science at JAIST, expected 2027). It publishes long-form research writing, records publications and projects, and hosts the Lanna LLM Eval leaderboard. Success is a reader who finishes a post, follows a citation or the leaderboard, and knows who did the work.

## Positioning

The author is a native Kam Mueang speaker who researches LLMs for low-resource languages and also ships production systems. The Lanna posts and leaderboard are first-hand work on the author's own language, which a generic AI/NLP blog cannot claim. Lanna is **one prominent topic** of the site, not its whole identity; the site's main identity is NLP researcher plus developer (confirmed 2026-12-12).

## Operating Context

- Posts are MDX with math (KaTeX), code blocks (Expressive Code, line numbers, collapsible sections), footnotes rendered as "References", GFM tables, emoji, and custom components: `Callout` (note/tip/warning plus academic variants such as theorem, lemma, proof, definition) and `SideBySide` (Lanna original next to its translation, with copy buttons).
- Posts can carry subposts and series (grouped posts), tags, authors, reading time, a table of contents, and previous/next navigation.
- Posts contain long runs of Tai Tham script, which needs the bundled `Talom` font to render.
- Readers switch between light and dark themes; the choice persists.

## Capabilities and Constraints

- Stack: Astro 5, Tailwind CSS 4, MDX, React islands (shadcn-style `ui/` components), astro-icon with Lucide. Static output deployed to GitHub Pages at https://t3m.dev through `.github/workflows/deploy.yml`.
- Routes in scope for the redesign: `/` home, `/blog` (paginated, grouped by year), `/blog/[id]` posts and subposts, `/tags` and `/tags/[tag]`, `/about` (bio, education, skills, publications, projects), `/leaderboard` (Lanna LLM Eval), and 404.
- Content collections: `blog`, `authors`, `projects` (with images), `publications`. The content schema and the URLs stay as they are.
- Site copy is English (`en-US`). Thai and Tai Tham appear inside post content.
- Dev server: `npm run dev` on port 1234.

## Brand Commitments

- Site name `t3m.dev`; GitHub handle `themes12`.
- `public/static/logo.svg` exists (a geometric bar mark) but is currently unused; its status is undecided.
- Restraint is a standing preference (confirmed 2026-12-12): in the redesign round the user liked the scholarly, paper-like direction but asked for it to be plainer ("too much"), and chose the quiet rendition. Future work should lean familiar and calm over ornamental.
- No other binding visual commitments.

## Evidence on Hand

- Publications: DREAM-LLMs (ISWC 2025) and Prompt-Tuning-Based LLMs for Term Typing (ISWC 2024), in `src/content/publications/`.
- Projects: iTechGrad and Run In CMU, with screenshots in `public/static/`.
- Production work named in existing copy: LKS Wallet (3,000+ daily users, 220,000+ USD/month) and a RAG chatbot for industrial documentation at Fufong Labs.
- Writing: one long post, "Lanna Script and NLP/LLM" (2026-02-20), with an image and Tai Tham excerpts.
- Leaderboard: 17 models, 31 Lanna-translated Global MMLU Lite questions, six categories, scored 15 August 2026.
- Absent: testimonials, client logos, a portrait photo, and a large post archive. Do not invent any of them.

## Product Principles

1. Reading comes first. Every page is judged by how well a long, technical, multi-script post reads.
2. Show the work. Research claims link to their papers, data, and leaderboard; nothing is asserted without a source.
3. One person, plainly. The site speaks as one researcher-developer, not as a company or a personal brand campaign.
4. Lanna is given its due. Tai Tham text renders correctly and gets room to be read, without turning the site into a heritage theme.

## Accessibility & Inclusion

- Tai Tham, Thai, and Latin text must render correctly side by side, with sizes and line heights that suit each script.
- WCAG 2.1 AA contrast in both themes. Keyboard access and visible focus on all navigation, TOC, theme toggle, and copy buttons.
