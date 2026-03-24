import StaticPage from './StaticPage'

export default function Contact() {
  return (
    <StaticPage
      title="Contact"
      description="We typically respond within 24 hours on business days."
    >
      <p>
        Email: <b>support@northloom.example</b>
      </p>
      <p>
        Hours: <b>Mon–Sat</b>, 10:00–18:00
      </p>
      <p>
        For sizing help, include the product name and your preferred fit (relaxed or
        true-to-size).
      </p>
    </StaticPage>
  )
}

