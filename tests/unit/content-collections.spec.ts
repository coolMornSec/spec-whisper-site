import { describe, expect, it } from 'vitest'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'

const sampleDocs = [
  'content/docs/frontend/nuxt-content-basics.md',
  'content/docs/ai/prompt-notes.md',
  'content/docs/notes/personal-workbench.md'
]

describe('content collections', () => {
  it('keeps required metadata keys in all seeded docs', () => {
    const required = ['title:', 'description:', 'date:', 'updated:', 'category:', 'tags:', 'draft:']

    for (const relativePath of sampleDocs) {
      const content = readFileSync(resolve(relativePath), 'utf8')

      for (const key of required) {
        expect(content).toContain(key)
      }
    }
  })
})
