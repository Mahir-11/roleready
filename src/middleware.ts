import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { v4 as uuidv4 } from 'uuid'

export function middleware(request: NextRequest) {
  const response = NextResponse.next()
  
  // 1. Generate a unique Trace ID for this request
  const traceId = uuidv4()
  
  // 2. Mark the start time (High Resolution)
  const startTime = Date.now()

  // 3. Attach headers so the Client can read them
  response.headers.set('x-role-ready-trace-id', traceId)
  response.headers.set('x-role-ready-start-time', startTime.toString())

  return response
}

export const config = {
  // Apply to all routes except static assets and images
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
}