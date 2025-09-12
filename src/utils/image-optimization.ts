/**
 * Image optimization utilities for WebP thumbnails and lazy loading
 */

export interface ImageConfig {
  src: string;
  thumbnail?: string;
  alt: string;
  width?: number;
  height?: number;
}

/**
 * Generate WebP thumbnail path from original image path
 * @param originalPath - Original image path
 * @param size - Thumbnail size (default: 'thumb')
 * @returns WebP thumbnail path
 */
export function getWebPThumbnail(originalPath: string, size: 'thumb' | 'medium' | 'large' = 'thumb'): string {
  const pathWithoutExtension = originalPath.replace(/\.[^/.]+$/, '');
  const sizeMap = {
    thumb: '_thumb',
    medium: '_medium', 
    large: '_large'
  };
  return `${pathWithoutExtension}${sizeMap[size]}.webp`;
}

/**
 * Check if WebP is supported by the browser
 * @returns Promise<boolean>
 */
export function supportsWebP(): Promise<boolean> {
  return new Promise((resolve) => {
    const webP = new Image();
    webP.onload = webP.onerror = () => {
      resolve(webP.height === 2);
    };
    webP.src = 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA';
  });
}

/**
 * Get optimized image source based on browser support
 * @param originalPath - Original image path
 * @param useWebP - Whether to use WebP (default: auto-detect)
 * @returns Optimized image path
 */
export async function getOptimizedImageSrc(originalPath: string, useWebP?: boolean): Promise<string> {
  const shouldUseWebP = useWebP ?? await supportsWebP();
  
  if (shouldUseWebP) {
    return getWebPThumbnail(originalPath);
  }
  
  return originalPath;
}

/**
 * Preload image for better performance
 * @param src - Image source
 * @returns Promise that resolves when image is loaded
 */
export function preloadImage(src: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = reject;
    img.src = src;
  });
}

/**
 * Lazy loading intersection observer options
 */
export const lazyLoadOptions: IntersectionObserverInit = {
  root: null,
  rootMargin: '50px',
  threshold: 0.1
};

/**
 * Create intersection observer for lazy loading
 * @param callback - Callback function when element intersects
 * @returns IntersectionObserver instance
 */
export function createLazyLoadObserver(callback: (entries: IntersectionObserverEntry[]) => void): IntersectionObserver {
  return new IntersectionObserver(callback, lazyLoadOptions);
}