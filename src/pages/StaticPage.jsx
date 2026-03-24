import { Section } from '../components/Section'

export default function StaticPage({ title, description, children }) {
  return (
    <Section title={title} description={description}>
      <div className="prose">{children}</div>
    </Section>
  )
}

