
export default function ServiceBenefits({ benefits }) {
  if (!benefits?.length) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Benefits</h2>

      <ul className="mt-3 list-disc space-y-2 pl-6">
        {benefits.map((benefit) => (
          <li key={benefit}>{benefit}</li>
        ))}
      </ul>
    </section>
  )
}