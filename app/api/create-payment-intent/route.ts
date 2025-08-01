import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe-server"

export async function POST(request: NextRequest) {
  try {
    const { amount, busId, passengerCount, busDetails } = await request.json()

    // Validate required fields
    if (!amount || !busId || !passengerCount || !busDetails) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate amount is positive and reasonable
    if (amount <= 0 || amount > 100000) {
      return NextResponse.json({ error: "Invalid amount" }, { status: 400 })
    }

    // Validate passenger count
    if (passengerCount <= 0 || passengerCount > 10) {
      return NextResponse.json({ error: "Invalid passenger count" }, { status: 400 })
    }

    console.log(`Creating payment intent for ₹${amount} for ${passengerCount} passengers`)

    // Create a PaymentIntent with INR currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to paise (smallest currency unit for INR)
      currency: "inr", // Indian Rupee
      automatic_payment_methods: {
        enabled: true,
      },
      description: `Bus ticket booking - ${busDetails.operator} - ${busDetails.route}`,
      metadata: {
        busId: busId.toString(),
        passengerCount: passengerCount.toString(),
        operator: busDetails.operator || "",
        route: busDetails.route || "",
        departure: busDetails.departure || "",
        bookingType: "bus_ticket",
        platform: "bus_connect",
        timestamp: new Date().toISOString(),
      },
    })

    console.log(`Payment intent created: ${paymentIntent.id}`)

    return NextResponse.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id,
    })
  } catch (error) {
    console.error("Error creating payment intent:", error)

    // Handle specific Stripe errors
    if (error instanceof Error) {
      // Check for common Stripe error types
      if (error.message.includes("Invalid API Key")) {
        return NextResponse.json({ error: "Payment system configuration error" }, { status: 500 })
      }
      if (error.message.includes("currency")) {
        return NextResponse.json({ error: "Currency not supported" }, { status: 400 })
      }
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ error: "Failed to create payment intent" }, { status: 500 })
  }
}
