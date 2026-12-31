export type ArticleDoc = {
  title: string
  summary: string
  body: string
}

export function parseArticleMarkdown(markdown: string): ArticleDoc {
  const normalized = markdown.replace(/\r\n/g, '\n').trim()
  const lines = normalized.split('\n')
  const titleLine = lines.find((line) => line.startsWith('# '))
  if (!titleLine) {
    throw new Error('Article markdown is missing a title heading')
  }

  const title = titleLine.slice(2).trim()
  const bodyStart = lines.findIndex((line) => line.startsWith('# ')) + 1
  const bodyLines = lines.slice(bodyStart)
  while (bodyLines[0] === '') bodyLines.shift()
  const body = bodyLines.join('\n').trim()
  const summary = firstParagraph(body)

  return { title, summary, body }
}

function firstParagraph(body: string): string {
  const lines = body.split('\n')
  const paragraph: string[] = []
  for (const line of lines) {
    if (line.trim() === '') {
      if (paragraph.length > 0) break
      continue
    }
    if (line.startsWith('#') || line.startsWith('|') || line.startsWith('- ') || /^\d+\.\s/.test(line)) {
      if (paragraph.length > 0) break
      continue
    }
    paragraph.push(line.trim())
  }
  return paragraph.join(' ')
}
