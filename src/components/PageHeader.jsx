import { Link } from 'react-router-dom'

export default function PageHeader({ eyebrow, title, description, actions, image, imageAlt = '' }) {
  return (
    <section className="page-hero" data-reveal>
      <div className="container page-hero-inner">
        <div className="page-hero-copy">
          {eyebrow ? <p className="page-hero-eyebrow">{eyebrow}</p> : null}
          <h1 className="page-hero-title">{title}</h1>
          {description ? <p className="page-hero-desc">{description}</p> : null}
          <div className="page-hero-actions">
            {actions?.map((a) =>
              a.to ? (
                <Link key={a.label} className={`btn ${a.variant || 'btn-ghost'}`} to={a.to}>
                  {a.label}
                </Link>
              ) : (
                <a
                  key={a.label}
                  className={`btn ${a.variant || 'btn-ghost'}`}
                  href={a.href || '#'}
                >
                  {a.label}
                </a>
              ),
            )}
          </div>
        </div>
        {image ? (
          <div className="page-hero-media" aria-hidden={imageAlt ? undefined : true}>
            <img src={image} alt={imageAlt} loading="eager" decoding="async" />
            <div className="page-hero-media-overlay" />
          </div>
        ) : (
          <div className="page-hero-art" aria-hidden="true">
            <div className="page-hero-card" />
            <div className="page-hero-card two" />
          </div>
        )}
      </div>
    </section>
  )
}
