export function Section({ title, description, children, className = '', id }) {
  return (
    <section className={`section reveal ${className}`.trim()} id={id} data-reveal>
      <div className="container">
        {title ? (
          <div className="section-head">
            <h2>{title}</h2>
            {description ? <p>{description}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
