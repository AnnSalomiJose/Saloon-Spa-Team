export default function TreatmentProcess({ steps }) {
  if (!steps?.length) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Treatment Process</h2>

      <ol className="mt-3 list-decimal space-y-2 pl-6">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </section>
  )
}