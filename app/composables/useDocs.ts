import type { DocItem } from '~~/utils/docs'
import { collectTags, filterPublishedDocs, groupDocsByCategory, normalizeDoc, sortDocsByUpdated } from '~~/utils/docs'

async function fetchAllDocs() {
  const docs = await queryCollection('docs').all()
  return sortDocsByUpdated(filterPublishedDocs((docs as DocItem[]).map(normalizeDoc)))
}

export async function useAllDocs() {
  return useAsyncData('docs-all', fetchAllDocs)
}

export async function useLatestDocs(limit = 5) {
  return useAsyncData(`docs-latest-${limit}`, async () => {
    const docs = await fetchAllDocs()
    return docs.slice(0, limit)
  })
}

export async function useDocCategories() {
  return useAsyncData('docs-categories', async () => {
    const docs = await fetchAllDocs()
    const grouped = groupDocsByCategory(docs)
    return Object.entries(grouped).map(([slug, items]) => ({
      slug,
      count: items.length,
      items
    }))
  })
}

export async function useDocsByCategory(category: string) {
  return useAsyncData(`docs-category-${category}`, async () => {
    const docs = await fetchAllDocs()
    return docs.filter(doc => doc.category === category)
  })
}

export async function useDocsByTag(tag: string) {
  return useAsyncData(`docs-tag-${tag}`, async () => {
    const docs = await fetchAllDocs()
    return docs.filter(doc => doc.tags.includes(tag))
  })
}

export async function useDocByPath(path: string) {
  return useAsyncData(`doc-path-${path}`, async () => {
    const docs = await queryCollection('docs').all()
    return (docs as DocItem[]).map(normalizeDoc).find(doc => doc.path === path)
  })
}

export async function useDocTags() {
  return useAsyncData('docs-tags', async () => {
    const docs = await fetchAllDocs()
    return collectTags(docs)
  })
}
