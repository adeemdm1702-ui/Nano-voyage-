import { ImgHTMLAttributes, useState } from 'react';

interface ResponsivePictureProps {
  /** Base JPEG path inside /assets/images/<name>.jpg */
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
  pictureClassName?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  width?: number;
  height?: number;
  isLogo?: boolean;
  imgRef?: React.Ref<HTMLImageElement>;
  fallbackTitle?: string;
  style?: ImgHTMLAttributes<HTMLImageElement>['style'];
}

/**
 * Renders responsive WebP <picture> (640w mobile / 1080w desktop) with JPEG fallback,
 * explicit dimensions to prevent layout shifts, and safe zero-broken-image fallback.
 */
export function ResponsivePicture({
  src,
  alt,
  sizes = '(max-width: 767px) 100vw, (max-width: 1279px) 80vw, 1080px',
  className = '',
  pictureClassName = 'block h-full w-full',
  loading = 'lazy',
  decoding = 'async',
  fetchPriority = 'auto',
  width,
  height,
  isLogo = false,
  imgRef,
  fallbackTitle,
  style,
}: ResponsivePictureProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#2D3E98] to-[#085FAF] p-4 text-white">
        {fallbackTitle && (
          <span className="text-sm font-semibold text-center">{fallbackTitle}</span>
        )}
      </div>
    );
  }

  const base = src.replace(/\.jpg$/i, '');

  return (
    <picture className={pictureClassName}>
      {isLogo ? (
        <source type="image/webp" srcSet={`${base}-256.webp`} />
      ) : (
        <source
          type="image/webp"
          srcSet={`${base}-640.webp 640w, ${base}-1080.webp 1080w`}
          sizes={sizes}
        />
      )}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        decoding={decoding}
        fetchPriority={fetchPriority}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={style}
        className={className}
      />
    </picture>
  );
}
