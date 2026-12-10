import Link from "next/link"
	export default function RelatedServices({ services }) {
  if (services.length === 0) return null

  return (
    <section className="mt-8">
      <h2 className="text-2xl font-semibold">Related Services</h2>

      <ul className="mt-4 space-y-3">
        {services.map((service) => (
          <li key={service.slug}>
            <Link
              href={`/services/${service.slug}`}
              className="block rounded-lg border p-4 hover:underline"
            >
              {service.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}