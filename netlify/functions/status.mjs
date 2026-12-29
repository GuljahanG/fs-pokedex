import routes from '../../pokedex-status.cjs'


export const config = { path: ['/health', '/version'] }

export default function status(request) {
  const path = new URL(request.url).pathname.replace(/\/$/, '')
  const route = routes[path]

  if (!route) return new Response('Not found', { status: 404 })
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response('Method not allowed', { status: 405, headers: { Allow: 'GET, HEAD' } })
  }

  return new Response(request.method === 'HEAD' ? null : route.body, {
    status: route.status,                   // Preserve failures such as HTTP 503
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'no-store'
    }
  })
}