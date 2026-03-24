import { useId, useMemo } from 'react'

export default function InfiniteCarousel({
  items,
  renderItem,
  ariaLabel = 'Carousel',
  speedSeconds = 38,
  pauseOnHover = true,
  className = '',
}) {
  const id = useId()
  const safeItems = useMemo(() => (Array.isArray(items) ? items.filter(Boolean) : []), [items])
  if (!safeItems.length) return null

  return (
    <div
      className={`carousel ${pauseOnHover ? 'pause-on-hover' : ''} ${className}`.trim()}
      aria-label={ariaLabel}
      role="region"
      style={{ '--duration': `${speedSeconds}s` }}
    >
      <div className="carousel-track" aria-labelledby={id}>
        <div className="sr-only" id={id}>
          {ariaLabel}
        </div>
        <div className="carousel-row" aria-hidden="true">
          {safeItems.map((item, idx) => (
            <div key={`a-${idx}`} className="carousel-item">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
        <div className="carousel-row" aria-hidden="true">
          {safeItems.map((item, idx) => (
            <div key={`b-${idx}`} className="carousel-item">
              {renderItem(item, idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

