import { useState } from 'react'

export default function Picture({ src, alt, className = '', imgClassName = '', priority = false }) {
  const [failed, setFailed] = useState(false)
  return (
    <div className={`relative overflow-hidden bg-forest ${className}`}>
      {failed ? (
        <div role="img" aria-label={alt} className="image-fallback absolute inset-0" />
      ) : (
        <img
          src={src}
          alt={alt}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${imgClassName}`}
        />
      )}
    </div>
  )
}
