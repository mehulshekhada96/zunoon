/**
 * Utility to automatically inject Cloudinary transformation parameters (f_auto, q_auto)
 * for automatic WebP/AVIF format selection and smart compression.
 * Zero UI/UX changes - maintains exact visual fidelity and aspect ratio.
 */
export function optimizeCloudinaryUrl(url?: string): string {
  if (!url || typeof url !== 'string') return url || '';
  if (
    url.includes('res.cloudinary.com') &&
    url.includes('/image/upload/') &&
    !url.includes('/image/upload/f_auto,q_auto/')
  ) {
    return url.replace('/image/upload/', '/image/upload/f_auto,q_auto/');
  }
  return url;
}
