export async function onRequest(context) {
  const url = new URL('/404.html', context.request.url);
  const response = await context.env.ASSETS.fetch(url);

  return new Response(response.body, {
    status: 404,
    headers: {
      'Content-Type': 'text/html; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  });
}
