export default function ImageWithFallback({ src, alt, className = '' }) {
  return (
    <img
      className={className}
      src={src}
      alt={alt}
      onError={(event) => {
        event.currentTarget.onerror = null
        event.currentTarget.src = '/images/placeholder.svg'
      }}
    />
  )
}
