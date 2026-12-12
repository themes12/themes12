import type { APIRoute, GetStaticPaths } from 'astro'
import { SITE } from '@/consts'
import { categories, evalSnapshot, leaderboard } from '@/data/lanna-eval'
import {
  getAllPostsAndSubposts,
  getCombinedReadingTime,
  getPostReadingTime,
  isSubpost,
} from '@/lib/data-utils'
import { renderOgPng, type OgCardInput } from '@/lib/og'
import { formatDate } from '@/lib/utils'

export const getStaticPaths: GetStaticPaths = async () => {
  const posts = await getAllPostsAndSubposts()
  const topAccuracy = Math.max(...leaderboard.map((entry) => entry.accuracy))

  const staticPages: Array<{ slug: string; card: OgCardInput }> = [
    {
      slug: 'default',
      card: {
        title: SITE.author,
        description:
          'Full-stack developer and NLP researcher at JAIST working on large language models, low-resource languages, and Tai Tham NLP.',
        meta: 'Ishikawa, Japan',
      },
    },
    {
      slug: 'about',
      card: {
        title: `About ${SITE.author}`,
        description:
          'Education at JAIST and Chiang Mai University, NLP and knowledge graph publications (ISWC, IJCKG), projects including Pappim, and skills.',
        meta: 'JAIST, Ishikawa, Japan',
      },
    },
    {
      slug: 'blog',
      card: {
        title: 'Writing',
        description:
          'Research notes, academic papers, the Lanna LLM Eval leaderboard, and featured projects on NLP, LLMs, and low-resource languages.',
        meta: SITE.author,
      },
    },
    {
      slug: 'leaderboard',
      card: {
        title: 'Lanna LLM Eval Leaderboard',
        description: `${leaderboard.length} models ranked across ${evalSnapshot.questions} Lanna-translated questions from ${evalSnapshot.dataset} in ${categories.length} categories.`,
        meta: `Top accuracy ${topAccuracy.toFixed(2)}%`,
      },
    },
  ]

  const postPages = await Promise.all(
    posts.map(async (post) => {
      const readTime = isSubpost(post.id)
        ? await getPostReadingTime(post.id)
        : await getCombinedReadingTime(post.id)
      return {
        slug: `blog/${post.id}`,
        card: {
          title: post.data.title,
          description: post.data.description,
          meta: `${formatDate(post.data.date)}, ${readTime}`,
        } satisfies OgCardInput,
      }
    }),
  )

  return [...staticPages, ...postPages].map(({ slug, card }) => ({
    params: { slug },
    props: { card },
  }))
}

export const GET: APIRoute = async ({ props }) => {
  const { card } = props as { card: OgCardInput }
  const png = await renderOgPng(card)

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  })
}
