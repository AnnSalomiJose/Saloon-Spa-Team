// GET /api/v1/home
// For now this just confirms the API works.
// Later it will return all home page data in one response.
export async function GET() {
  return Response.json({ success: true, message: "Home API is working" });
}
