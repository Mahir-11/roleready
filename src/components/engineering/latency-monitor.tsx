'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'

export function LatencyMonitor() {
  const pathname = usePathname()
  // Use a ref to prevent double-logging in React Strict Mode
  const reportedRef = useRef<Set<string>>(new Set())

  useEffect(() => {
    // We need to hook into the window load or navigation event
    // For this demo, we'll assume the component mounts when the page is ready.
    
    // 1. Read the headers from the initial document request
    // Note: Reading headers directly from the document is tricky in SPA navigation.
    // We will use the Performance API which is more accurate for "High Scale" engineering.
    
    const observer = new PerformanceObserver((list) => {
      list.getEntries().forEach((entry) => {
        // We are looking for the navigation entry (the page load)
        if (entry.entryType === 'navigation') {
            const navEntry = entry as PerformanceNavigationTiming
            const duration = Math.round(navEntry.duration)
            
            // Log only if not already reported
            if (!reportedRef.current.has(pathname)) {
                reportMetric(duration)
                reportedRef.current.add(pathname)
            }
        }
      })
    })

    observer.observe({ type: 'navigation', buffered: true })

    return () => observer.disconnect()
  }, [pathname])

  const reportMetric = async (duration: number) => {
    // Generate a client-side trace if server header is missing (SPA navigation)
    // In a real app, we'd fetch the trace ID from a Context or Meta tag.
    const traceId = crypto.randomUUID() 

    await fetch('/api/analytics', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            traceId,
            path: window.location.pathname,
            method: 'GET',
            duration,
            userAgent: navigator.userAgent
        })
    })
    
    console.log(`[Engineering Theater] Reported latency: ${duration}ms`)
  }

  return null // This component renders nothing visually
}