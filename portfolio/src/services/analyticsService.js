export function trackEvent(eventName, eventData = {}) {
  const event = {
    name: eventName,
    data: eventData,
    timestamp: new Date().toISOString(),
  }

  console.info('[analytics]', event)
}