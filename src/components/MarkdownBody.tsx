import { Link } from 'react-router-dom'
import type { ReactNode } from 'react'

type MarkdownBodyProps = {
  markdown: string
}

export function MarkdownBody({ markdown }: MarkdownBodyProps) {
  return <>{renderBlocks(markdown.replace(/\r\n/g, '\n').trim().split('\n'))}</>
}

function renderBlocks(lines: string[]): ReactNode[] {
  const nodes: ReactNode[] = []
  let index = 0

  while (index < lines.length) {
    const line = lines[index]
    if (line.trim() === '') {
      index += 1
      continue
    }

    if (line.startsWith('## ')) {
      nodes.push(<h2 key={`h2-${index}`}>{renderInline(line.slice(3).trim())}</h2>)
      index += 1
      continue
    }

    if (isTableRow(line)) {
      const tableLines: string[] = []
      while (index < lines.length && isTableRow(lines[index])) {
        tableLines.push(lines[index])
        index += 1
      }
      nodes.push(renderTable(tableLines, `table-${index}`))
      continue
    }

    if (line.startsWith('- ')) {
      const items: string[] = []
      while (index < lines.length && lines[index].startsWith('- ')) {
        items.push(lines[index].slice(2))
        index += 1
      }
      nodes.push(
        <ul key={`ul-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ul>,
      )
      continue
    }

    if (/^\d+\.\s/.test(line)) {
      const items: string[] = []
      while (index < lines.length && /^\d+\.\s/.test(lines[index])) {
        items.push(lines[index].replace(/^\d+\.\s/, ''))
        index += 1
      }
      nodes.push(
        <ol key={`ol-${index}`}>
          {items.map((item, itemIndex) => (
            <li key={itemIndex}>{renderInline(item)}</li>
          ))}
        </ol>,
      )
      continue
    }

    const paragraph: string[] = []
    while (
      index < lines.length &&
      lines[index].trim() !== '' &&
      !lines[index].startsWith('## ') &&
      !isTableRow(lines[index]) &&
      !lines[index].startsWith('- ') &&
      !/^\d+\.\s/.test(lines[index])
    ) {
      paragraph.push(lines[index].trim())
      index += 1
    }
    nodes.push(<p key={`p-${index}`}>{renderInline(paragraph.join(' '))}</p>)
  }

  return nodes
}

function isTableRow(line: string) {
  return line.trim().startsWith('|') && line.trim().endsWith('|')
}

function splitTableRow(line: string) {
  return line
    .trim()
    .slice(1, -1)
    .split('|')
    .map((cell) => cell.trim())
}

function isDividerRow(cells: string[]) {
  return cells.every((cell) => /^:?-{3,}:?$/.test(cell))
}

function renderTable(tableLines: string[], key: string) {
  const rows = tableLines.map(splitTableRow).filter((cells) => !isDividerRow(cells))
  const [header, ...body] = rows
  if (!header) return null

  return (
    <div className="table-wrap" key={key}>
      <table>
        <thead>
          <tr>
            {header.map((cell, cellIndex) => (
              <th key={cellIndex}>{renderInline(cell)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {body.map((cells, rowIndex) => (
            <tr key={rowIndex}>
              {cells.map((cell, cellIndex) => (
                <td key={cellIndex}>{renderInline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function renderInline(text: string): ReactNode[] {
  const nodes: ReactNode[] = []
  const pattern = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index))
    }

    if (match[1] !== undefined && match[2] !== undefined) {
      const href = match[2]
      const label = match[1]
      if (href.startsWith('/')) {
        nodes.push(
          <Link key={`a-${key}`} to={href}>
            {label}
          </Link>,
        )
      } else {
        nodes.push(
          <a key={`a-${key}`} href={href}>
            {label}
          </a>,
        )
      }
    } else if (match[3] !== undefined) {
      nodes.push(<strong key={`s-${key}`}>{match[3]}</strong>)
    }

    key += 1
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex))
  }

  return nodes
}
