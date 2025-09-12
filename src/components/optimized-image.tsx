'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import { getOptimizedImageSrc, preloadImage, getWebPThumbnail } from '../utils/image-optimization'

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
  enableHoverPreload?: boolean;
  sizes?: string;
  onLoad?: () => void;
  onError?: () => void;
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  width,
  height,
  priority = false,
  enableHoverPreload = false,
  sizes = '(max-width: 768px) 90vw, 30vw',
  onLoad,
  onError
}: OptimizedImageProps) {
  const [imageSrc, setImageSrc] = useState<string>('');
  const [srcSet, setSrcSet] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState(false);
  const [isInView, setIsInView] = useState(priority || false);
  const [hasError, setHasError] = useState(false);
  const [fullImagePreloaded, setFullImagePreloaded] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  // Enhanced Intersection Observer for performance
  const handleIntersection = useCallback((entries: IntersectionObserverEntry[]) => {
    const [entry] = entries;
    if (entry.isIntersecting) {
      setIsInView(true);
      observerRef.current?.disconnect();
    }
  }, []);

  useEffect(() => {
    if (priority) {
      setIsInView(true);
      return;
    }

    // Create observer with optimized settings
    const observer = new IntersectionObserver(handleIntersection, {
      threshold: 0.1,
      rootMargin: '100px', // Increased for better UX
    });

    if (imgRef.current) {
      observer.observe(imgRef.current);
    }

    observerRef.current = observer;

    return () => {
      observer.disconnect();
    };
  }, [priority, handleIntersection]);

  // Load optimized image when in view
  useEffect(() => {
    if (!isInView) return;

    const loadImage = async () => {
      try {
        const optimizedSrc = await getOptimizedImageSrc(src);
        
        // Generate srcset for responsive images
        const thumbSrc = getWebPThumbnail(src, 'thumb');
        const mediumSrc = getWebPThumbnail(src, 'medium');
        const largeSrc = getWebPThumbnail(src, 'large');
        
        const generatedSrcSet = `${thumbSrc} 600w, ${mediumSrc} 1200w, ${largeSrc} 1800w`;
        
        // Preload the primary image
        await preloadImage(optimizedSrc);
        
        setImageSrc(optimizedSrc);
        setSrcSet(generatedSrcSet);
        setIsLoaded(true);
        onLoad?.();
      } catch (error) {
        console.warn(`Failed to load optimized image: ${src}, falling back to original`);
        try {
          await preloadImage(src);
          setImageSrc(src);
          setSrcSet('');
          setIsLoaded(true);
          onLoad?.();
        } catch (fallbackError) {
          setHasError(true);
          onError?.();
        }
      }
    };

    loadImage();
  }, [isInView, src, onLoad, onError]);

  // Preload full-size image on hover
  const handleMouseEnter = async () => {
    if (!enableHoverPreload || fullImagePreloaded) return;
    
    try {
      await preloadImage(src); // Preload original full-size image
      setFullImagePreloaded(true);
    } catch (error) {
      console.warn(`Failed to preload full image: ${src}`);
    }
  };

  if (hasError) {
    return (
      <div 
        className={`bg-gray-800 flex items-center justify-center ${className}`}
        style={{ width, height }}
      >
        <span className="text-gray-400 text-sm">Image unavailable</span>
      </div>
    );
  }

  return (
    <div 
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
    >
      {/* Placeholder while loading */}
      {!isLoaded && (
        <div 
          className="absolute inset-0 bg-gray-800 animate-pulse flex items-center justify-center"
          style={{ width, height }}
        >
          <div className="w-8 h-8 border-2 border-gray-600 border-t-purple-500 rounded-full animate-spin" />
        </div>
      )}
      
      {/* Actual image */}
      <img
        ref={imgRef}
        src={imageSrc || undefined}
        srcSet={srcSet || undefined}
        sizes={sizes}
        alt={alt}
        className={`transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
        style={{ width, height }}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => {
          setIsLoaded(true);
          onLoad?.();
        }}
        onError={() => {
          setHasError(true);
          onError?.();
        }}
      />
    </div>
  );
}