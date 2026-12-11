import { services } from "@/lib/home/data";

// GET /api/v1/home/featured-services?branch=nedumangad
export async function GET(request) {
  // Read ?branch= from the URL. Use "nedumangad" if it's missing.
  const branchId = request.nextUrl.searchParams.get("branch") ?? "nedumangad";

  const data = services
    .filter((s) => s.isPublished && s.isFeatured && s.branchIds.includes(branchId)) // published + featured + at this branch
    .sort((a, b) => a.displayOrder - b.displayOrder); // in display order

  return Response.json({ success: true, branch: branchId, data });
}
