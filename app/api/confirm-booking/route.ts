import { type NextRequest, NextResponse } from "next/server"
import { stripe } from "@/lib/stripe-server"

export async function POST(request: NextRequest) {
  try {
    const { paymentIntentId } = await request.json()

    if (!paymentIntentId) {
      return NextResponse.json({ error: "Payment intent ID is required" }, { status: 400 })
    }

    console.log(`Confirming booking for payment intent: ${paymentIntentId}`)

    // Retrieve the payment intent to verify it was successful
    const paymentIntent = await stripe.paymentIntents.retrieve(paymentIntentId)

    if (paymentIntent.status === "succeeded") {
      // Create booking object with all necessary details
      const booking = {
        id: `BK${Date.now()}`,
        paymentIntentId,
        busId: paymentIntent.metadata.busId,
        operator: paymentIntent.metadata.operator,
        route: paymentIntent.metadata.route,
        departure: paymentIntent.metadata.departure,
        passengerCount: paymentIntent.metadata.passengerCount,
        amount: paymentIntent.amount / 100, // Convert from paise to rupees
        currency: paymentIntent.currency.toUpperCase(),
        status: "confirmed",
        bookingDate: new Date().toISOString(),
        paymentMethod: "card", // You can enhance this based on payment method used
      }

      console.log(`Booking confirmed: ${booking.id}`)

      return NextResponse.json({
        success: true,
        booking,
        message: "Booking confirmed successfully",
      })
    } else {
      console.log(`Payment not successful. Status: ${paymentIntent.status}`)
      return NextResponse.json(
        {
          error: `Payment not successful. Status: ${paymentIntent.status}`,
        },
        { status: 400 },
      )
    }
  } catch (error) {
    console.error("Error confirming booking:", error)

    if (error instanceof Error) {
      if (error.message.includes("No such payment_intent")) {
        return NextResponse.json({ error: "Invalid payment intent" }, { status: 400 })
      }
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json({ error: "Failed to confirm booking" }, { status: 500 })
  }
}
