import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { traceId, path, method, duration, userAgent } = body
    
    // Validate essential data
    if (!traceId || !duration) {
        return NextResponse.json({ error: 'Missing metrics' }, { status: 400 })
    }

    const supabase = await createClient()

    // Fire and forget insert (we await it here for safety, but in high-scale we might queue it)
    const { error } = await supabase
      .from('request_logs')
      .insert({
        trace_id: traceId,
        path,
        method,
        duration_ms: duration,
        user_agent: userAgent,
        status_code: 200 // Assumed success for client-reported metrics
      })

    if (error) {
        console.error('Analytics Error:', error)
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ success: true })
    
  } catch (err) {
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}