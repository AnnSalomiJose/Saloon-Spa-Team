import Link from "next/link"
import { getService } from "../../lib/services/get-service"
import AvailabilityCheck from "./AvailabilityCheck"

export default async function BookingPage({ searchParams }) {
  const { service: identifier } = await searchParams
  const service = typeof identifier === "string" ? getService(identifier) : undefined

  return (
    <main className="mx-auto max-w-3xl px-6 py-12">
      {service && (
        <Link
          href={`/services/${service.id ?? service.slug}`}
          className="mb-6 inline-flex text-sm font-semibold text-purple-800 hover:underline"
        >
          ← Back to {service.name}
        </Link>
      )}

      <h1 className="text-3xl font-bold">Book an Appointment</h1>

      {service ? (
        <>
          <p className="mt-4">
            Selected service: <strong>{service.name}</strong>
            {" · "}
            {service.durationMinutes} minutes
          </p>

          <AvailabilityCheck key={service.slug} serviceId={service.slug} />
        </>
      ) : (
        <p className="mt-4">
          Open a service page and choose Book This Service.
        </p>
      )}
    </main>
  )
}