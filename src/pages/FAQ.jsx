import StaticPage from './StaticPage'

export default function FAQ() {
  return (
    <StaticPage title="FAQ" description="Quick answers about orders, sizing, and shipping.">
      <h3>How do I choose a size?</h3>
      <p>
        For a relaxed fit, select your usual size. For a closer fit, size down when
        available.
      </p>
      <h3>Can I return an item?</h3>
      <p>Yes—returns are accepted within 30 days of delivery in this demo policy.</p>
      <h3>Do you ship internationally?</h3>
      <p>In a real store, yes. This demo checkout simulates shipping and totals.</p>
    </StaticPage>
  )
}

