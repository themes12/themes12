import fs from 'node:fs'
import path from 'node:path'
import satori from 'satori'
import sharp from 'sharp'
import { SITE } from '@/consts'

const fontPath = (pkg: string, file: string) =>
  path.join(process.cwd(), 'node_modules', pkg, 'files', file)

let fontsPromise: Promise<
  Array<{
    name: string
    data: Buffer
    weight: 400 | 700
    style: 'normal'
  }>
> | null = null

function loadFonts() {
  if (!fontsPromise) {
    fontsPromise = Promise.resolve([
      {
        name: 'STIX Two Text',
        data: fs.readFileSync(
          fontPath(
            '@fontsource/stix-two-text',
            'stix-two-text-latin-400-normal.woff',
          ),
        ),
        weight: 400 as const,
        style: 'normal' as const,
      },
      {
        name: 'STIX Two Text',
        data: fs.readFileSync(
          fontPath(
            '@fontsource/stix-two-text',
            'stix-two-text-latin-700-normal.woff',
          ),
        ),
        weight: 700 as const,
        style: 'normal' as const,
      },
      {
        name: 'Inconsolata',
        data: fs.readFileSync(
          fontPath(
            '@fontsource/inconsolata',
            'inconsolata-latin-400-normal.woff',
          ),
        ),
        weight: 400 as const,
        style: 'normal' as const,
      },
    ])
  }
  return fontsPromise
}

export interface OgCardInput {
  title: string
  description: string
  meta: string
}

function clampText(text: string, maxChars: number): string {
  if (text.length <= maxChars) return text
  const cut = text.slice(0, maxChars - 1)
  const lastSpace = cut.lastIndexOf(' ')
  return `${(lastSpace > maxChars * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`
}

function titleFontSize(title: string): number {
  if (title.length <= 20) return 96
  if (title.length <= 30) return 76
  if (title.length <= 42) return 68
  return 60
}

export async function renderOgPng(input: OgCardInput): Promise<Buffer> {
  const fonts = await loadFonts()
  const title = clampText(input.title.trim(), 78)
  const description = clampText(input.description.trim(), 165)
  const h1Size = titleFontSize(title)

  const svg = await satori(
    {
      type: 'div',
      props: {
        style: {
          width: '1200px',
          height: '630px',
          backgroundColor: '#ffffff',
          color: '#161616',
          display: 'flex',
          fontFamily: 'STIX Two Text',
        },
        children: [
          {
            type: 'div',
            props: {
              style: {
                width: '1048px',
                height: '516px',
                marginTop: '62px',
                marginLeft: '76px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
              },
              children: [
                {
                  type: 'div',
                  props: {
                    style: {
                      display: 'flex',
                      flexDirection: 'column',
                      width: '100%',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            fontSize: `${h1Size}px`,
                            fontWeight: 700,
                            lineHeight: 1.06,
                            letterSpacing: '-0.02em',
                            color: '#161616',
                          },
                          children: title,
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            marginTop: '24px',
                            fontSize: '36px',
                            fontWeight: 400,
                            lineHeight: 1.44,
                            color: '#444444',
                            maxWidth: '960px',
                          },
                          children: description,
                        },
                      },
                    ],
                  },
                },
                {
                  type: 'div',
                  props: {
                    style: {
                      width: '100%',
                      borderTop: '4px solid #161616',
                      paddingTop: '24px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    },
                    children: [
                      {
                        type: 'div',
                        props: {
                          style: {
                            fontSize: '42px',
                            fontWeight: 700,
                            lineHeight: 1,
                            color: '#161616',
                          },
                          children: SITE.title,
                        },
                      },
                      {
                        type: 'div',
                        props: {
                          style: {
                            fontFamily: 'Inconsolata',
                            fontSize: '28px',
                            fontWeight: 400,
                            lineHeight: 1,
                            color: '#5b5b5b',
                          },
                          children: input.meta,
                        },
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
    } as Parameters<typeof satori>[0],
    {
      width: 1200,
      height: 630,
      fonts,
    },
  )

  return sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
}
