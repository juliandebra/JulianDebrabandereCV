const ANALYTICS_ENDPOINT =
  'https://my-analytics-six.vercel.app/api/analytics/portfolio'

/**
 * Detecta metadatos básicos del cliente
 */
let cachedCountryCode = 'AR' // Default fallback

// Fetch country code once on load
const fetchCountryCode = async () => {
  try {
    const response = await fetch('https://ipapi.co/country/')
    if (response.ok) {
      const country = await response.text()
      cachedCountryCode = country.trim()
    }
  } catch (error) {
    console.warn('Could not fetch country code, using fallback.')
  }
}

// Start fetching immediately
fetchCountryCode()

/**
 * Detecta metadatos básicos del cliente
 */
const getClientMetadata = () => {
  const ua = navigator.userAgent.toLowerCase()

  return {
    browser: ua.includes('firefox')
      ? 'firefox'
      : ua.includes('chrome')
        ? 'chrome'
        : ua.includes('safari')
          ? 'safari'
          : 'other',
    os: ua.includes('win')
      ? 'windows'
      : ua.includes('mac')
        ? 'macos'
        : ua.includes('linux')
          ? 'linux'
          : 'other',
    device_type: window.innerWidth < 768 ? 'mobile' : 'desktop',
    country_code: cachedCountryCode,
  }
}

export const trackEvent = async (eventType, sectionName) => {
  try {
    const metadata = getClientMetadata()

    await fetch(ANALYTICS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event_type: eventType,
        section_name: sectionName,
        ...metadata,
      }),
      // Importante para que el navegador no bloquee el request
      mode: 'cors',
    })
  } catch (error) {
    // Fallo silencioso para no arruinar la UX del usuario
    console.warn('Analytics tracking failed:', error)
  }
}
