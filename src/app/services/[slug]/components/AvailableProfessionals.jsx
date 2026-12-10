

	export default function AvailableProfessionals({ professionals }) {
  if (!professionals?.length) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Our Professionals</h2>

      <ul className="mt-4 grid gap-3 sm:grid-cols-2">
        {professionals.map((professional) => (
          <li key={professional.id} className="rounded-lg border p-4">
            <h3 className="font-semibold">{professional.name}</h3>
            <p className="mt-1 text-sm">{professional.role}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}