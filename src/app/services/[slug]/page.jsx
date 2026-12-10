import { notFound } from "next/navigation"
import { getService } from "../../../lib/services/get-service"
import AvailableProfessionals from "./components/AvailableProfessionals"
import BookThisService from "./components/BookThisService"
import RelatedServices from "./components/RelatedServices"
import ServiceBenefits from "./components/ServiceBenefits"
import ServiceFAQs from "./components/ServiceFAQs"
import ServiceGallery from "./components/ServiceGallery"
import ServicePrice from "./components/ServicePrice"
import ServiceReviews from "./components/ServiceReviews"
import TreatmentProcess from "./components/TreatmentProcess"
import styles from "./service-details.module.css"

const relatedServiceIds = {
  1: [2, 12],
  2: [1, 12],
  3: [7, 9],
  4: [5, 3],
  5: [4, 7],
  6: [5, 7],
  7: [3, 5],
  8: [11, 9],
  9: [10, 13],
  10: [13, 9],
  11: [8],
  12: [1, 2],
  13: [10, 9],
  14: [6],      
15: [7, 8],   
16: [1, 12],  
}

export default async function ServicePage({ params }) {
  const { slug } = await params
  const service = getService(slug)

  if (!service) {
    notFound()
  }

  const relatedIdentifiers = service.relatedSlugs?.length
    ? service.relatedSlugs
    : (service.id !== undefined ? (relatedServiceIds[service.id] ?? []) : [])

  const relatedServices = relatedIdentifiers.flatMap((identifier) => {
    const relatedService = getService(String(identifier))
    return relatedService ? [relatedService] : []
  })

  return (
    <main className={styles.page}>
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 lg:py-16">
        <h1 className={styles.title}>{service.name}</h1>

        <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="min-w-0">
            <p className={`${styles.description} max-w-2xl text-lg`}>
              {service.description}
            </p>
            <ServiceGallery images={service.images} />
          </div>

          <aside className={styles.bookingCard} aria-labelledby="booking-heading">
            <h2 id="booking-heading" className="text-lg font-semibold">
              Your appointment
            </h2>
            <ServicePrice
              price={service.price}
              durationMinutes={service.durationMinutes}
            />
            <BookThisService slug={service.slug} />
          </aside>
        </div>

        <div className={`${styles.sections} mt-8 grid gap-5`}>
          <ServiceBenefits benefits={service.benefits} />
          <TreatmentProcess steps={service.process} />
          <AvailableProfessionals professionals={service.professionals} />
          <RelatedServices services={relatedServices} />
          <ServiceFAQs faqs={service.faqs} />
          <ServiceReviews reviews={service.reviews} />
        </div>
      </div>
    </main>
  )
}