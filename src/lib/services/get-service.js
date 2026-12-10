import { services } from "./sample-data"

export function getService(identifier) {
  const value = String(identifier)

  return services.find(
    (service) => service.slug === value || service.id?.toString() === value,
  )
}