export function getOptimizedImageUrl(url, width = 800) {
  if (!url) return ''

  // Leave non-Cloudinary URLs unchanged.
  if (!url.includes('/image/upload/')) {
    return url
  }

  return url.replace(
    '/image/upload/',
    `/image/upload/c_limit,w_${width}/f_auto/q_auto/`
  )
}