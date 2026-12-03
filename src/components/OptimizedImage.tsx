import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  width?: number;
  height?: number;
  className?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
  style?: React.CSSProperties;
}

const OptimizedImage = ({
  src,
  fallbackSrc,
  alt,
  width,
  height,
  className = '',
  loading = 'lazy',
  fetchPriority = 'auto',
  style,
}: OptimizedImageProps) => {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const activeSrc = failedSrc === src && fallbackSrc ? fallbackSrc : src;

  return (
    <img
      src={activeSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      fetchPriority={fetchPriority}
      style={style}
      className={className}
      onError={() => {
        if (fallbackSrc && activeSrc !== fallbackSrc) {
          setFailedSrc(src);
        }
      }}
    />
  );
};

export default OptimizedImage;
