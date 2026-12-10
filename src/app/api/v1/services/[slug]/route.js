import { getService } from "../../../../../lib/services/get-service"

export async function GET(_request, { params }) {
  const { slug } = await params
  const service = getService(slug)

  if (!service) {
    return Response.json({ message: "Service not found" }, { status: 404 })
  }

  return Response.json(service)
}