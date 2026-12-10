import { getService } from "../../../../../lib/services/get-service"

const demoSlot = {
  serviceSlug: "nail-art",
  branchId: "demo-branch",
  startsAt: "2026-12-16T11:00:00+05:30",
}

export async function POST(request) {
  const body = await request.json().catch(() => null)

  if (
    typeof body?.serviceId !== "string" ||
    typeof body?.branchId !== "string" ||
    typeof body?.startsAt !== "string" ||
    !Number.isFinite(Date.parse(body.startsAt))
  ) {
    return Response.json(
      { message: "Provide a service ID, branch ID, and valid start time." },
      { status: 400 },
    )
  }

  const service = getService(body.serviceId)

  if (!service) {
    return Response.json({ message: "Service not found." }, { status: 404 })
  }

  const available =
    service.slug === demoSlot.serviceSlug &&
    body.branchId === demoSlot.branchId &&
    Date.parse(body.startsAt) === Date.parse(demoSlot.startsAt)

  return Response.json({ available, demo: true })
}