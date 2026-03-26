export interface DocItem {
  id: string
  path: string
  title: string
  description: string
  date: string
  updated: string
  category: string
  tags: string[]
  draft?: boolean
  stem?: string
  body?: {
    toc?: {
      links?: Array<{
        id: string
        depth: number
        text: string
      }>
    }
  }
}

type RawDocItem = Partial<DocItem> & {
  path?: string
  stem?: string
}

const FALLBACK_DATE = '1970-01-01'

function normalizeText(value?: string) {
  return value?.trim() || ''
}

function splitPath(path = '') {
  return path.split('/').filter(Boolean)
}

function getStemFromPath(path = '') {
  const segments = splitPath(path)
  return segments[segments.length - 1] || 'untitled'
}

function decodeStem(stem: string) {
  return decodeURIComponent(stem)
    .replace(/[-_]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function deriveCategoryFromPath(path = '') {
  const segments = splitPath(path)
  return segments[1] || 'notes'
}

export function deriveTags(raw: RawDocItem, category: string) {
  if (raw.tags?.length) {
    return Array.from(new Set(raw.tags.filter(Boolean)))
  }

  const stem = raw.stem || getStemFromPath(raw.path)
  const asciiTokens = decodeStem(stem)
    .split(/[\s.]+/)
    .map(token => token.trim().toLowerCase())
    .filter(token => /^[a-z0-9-]+$/.test(token))

  return Array.from(new Set([category, ...asciiTokens].filter(Boolean)))
}

export function normalizeDoc(raw: RawDocItem): DocItem {
  const path = raw.path || ''
  const stem = raw.stem || getStemFromPath(path)
  const category = normalizeText(raw.category) || deriveCategoryFromPath(path)
  const title = normalizeText(raw.title) || decodeStem(stem)
  const description = normalizeText(raw.description) || `${title} 的文档内容已自动纳入站点，后续可按需补充摘要信息。`
  const date = normalizeText(raw.date) || normalizeText(raw.updated) || FALLBACK_DATE
  const updated = normalizeText(raw.updated) || normalizeText(raw.date) || FALLBACK_DATE

  return {
    id: raw.id || path || stem,
    path,
    stem,
    title,
    description,
    date,
    updated,
    category,
    tags: deriveTags(raw, category),
    draft: Boolean(raw.draft),
    body: raw.body
  }
}

export function filterPublishedDocs<T extends { draft?: boolean }>(docs: T[]) {
  return docs.filter(doc => !doc.draft)
}

export function sortDocsByUpdated<T extends { updated: string }>(docs: T[]) {
  return [...docs].sort((a, b) => b.updated.localeCompare(a.updated))
}

export function groupDocsByCategory<T extends { category: string }>(docs: T[]) {
  return docs.reduce<Record<string, T[]>>((groups, doc) => {
    const key = doc.category
    groups[key] ||= []
    groups[key].push(doc)
    return groups
  }, {})
}

export function collectTags<T extends { tags: string[] }>(docs: T[]) {
  return Array.from(
    docs.reduce((acc, doc) => {
      doc.tags.forEach(tag => acc.add(tag))
      return acc
    }, new Set<string>())
  ).sort((a, b) => a.localeCompare(b))
}

export function toCategoryLabel(category: string) {
  const labels: Record<string, string> = {
    frontend: '前端工程',
    backend: '后端开发',
    ai: 'AI 笔记',
    database: '数据库',
    devops: 'DevOps',
    notes: '杂项沉淀',
    linux: 'Linux',
    Linux: 'Linux'
  }

  return labels[category] || category
}
