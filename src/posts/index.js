import * as blog1 from './blog-1.jsx'
import * as blog2 from './blog-2.jsx'

// Newest first. Add new posts here as they're written.
const modules = [blog2, blog1]

export const posts = modules.map(m => ({ ...m.meta, Body: m.Body }))

export function getPost(slug) {
  return posts.find(p => p.slug === slug)
}
