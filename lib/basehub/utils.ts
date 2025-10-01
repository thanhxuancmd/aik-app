export function getArticleSlugFromSlugPath(slugPath: string): string {
  if (!slugPath) return '/blog'
  
  const segments = slugPath.split('/').filter(Boolean)
  
  if (segments.length === 0) return '/blog'
  
  return `/blog/${segments[segments.length - 1]}`
}
