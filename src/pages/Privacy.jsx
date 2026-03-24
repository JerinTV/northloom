import StaticPage from './StaticPage'

export default function Privacy() {
  return (
    <StaticPage title="Privacy policy" description="How we handle customer data.">
      <p>
        This demo store does not process real payments and does not store real customer
        details beyond what you enter locally in the form.
      </p>
      <p>
        A production policy would explain what data is collected, how it’s used, and how
        customers can request deletion.
      </p>
    </StaticPage>
  )
}

