import Stripe from "stripe"

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error("STRIPE_SECRET_KEY environment variable is not set")
}

if (!process.env.STRIPE_SECRET_KEY.startsWith("sk_")) {
  throw new Error("Invalid STRIPE_SECRET_KEY format. Must start with 'sk_'")
}

// This is for SERVER-SIDE use only
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: "2024-06-20",
  typescript: true,
})

// Test the connection
export async function testStripeConnection() {
  try {
    await stripe.balance.retrieve()
    return { success: true, message: "Stripe connection successful" }
  } catch (error) {
    console.error("Stripe connection failed:", error)
    return { success: false, message: "Stripe connection failed" }
  }
}
