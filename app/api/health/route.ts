import { NextResponse } from "next/server"
import { testStripeConnection } from "@/lib/stripe-server"

export async function GET() {
  try {
    // Test Stripe connection
    const stripeTest = await testStripeConnection()

    return NextResponse.json({
      status: "healthy",
      timestamp: new Date().toISOString(),
      stripe: stripeTest,
      environment: {
        hasPublishableKey: !!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
        hasSecretKey: !!process.env.STRIPE_SECRET_KEY,
      },
    })
  } catch (error) {
    return NextResponse.json(
      {
        status: "error",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
