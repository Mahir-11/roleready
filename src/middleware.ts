import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

export async function middleware(request: NextRequest) {
  const requestStart = Date.now()
  const traceId = uuidv4()
  
  // 1. Tag the response headers for client-side visibility
  const response = NextResponse.next()
  response.headers.set('x-role-ready-trace-id', traceId)

  // 2. Log the latency (Simulating an async fire-and-forget to our analytics engine)
  response.headers.set('x-role-ready-latency', 'pending')

  // In a real high-scale scenario, we would use `waitUntil` (if supported by host) 
  // or a fire-and-forget fetch here to send telemetry to Supabase without blocking.
  
  const duration = Date.now() - requestStart
  console.log(`[Theater] ${request.method} ${request.nextUrl.pathname} - ${duration}ms [${traceId}]`)

  return response
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}