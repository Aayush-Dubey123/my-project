import { loadStripe } from "@stripe/stripe-js"

// Client-side Stripe initialization - ONLY uses publishable key
export const getStripePromise = () => {
  const publishableKey = process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY

  // Check if environment variable exists
  if (!publishableKey) {
    console.warn("NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is not set")
    return null
  }

  // Check if it's a valid publishable key format
  if (!publishableKey.startsWith("pk_")) {
    console.warn("Invalid publishable key format. Must start with 'pk_'")
    return null
  }

  try {
    return loadStripe(publishableKey)
  } catch (error) {
    console.error("Failed to load Stripe:", error)
    return null
  }
}

// Initialize Stripe promise
export const stripePromise = typeof window !== "undefined" ? getStripePromise() : null
