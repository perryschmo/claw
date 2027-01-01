export async function GET() {
  const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim() ?? "";

  return Response.json({
    configured: accessKey.length > 0,
    accessKey: accessKey.length > 0 ? accessKey : null,
  });
}
