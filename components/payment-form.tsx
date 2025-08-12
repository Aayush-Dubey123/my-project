"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Loader2, CreditCard, Shield, AlertTriangle, CheckCircle, IndianRupee } from "lucide-react"
import { getStripePromise } from "@/lib/stripe-client"

interface Bus {
  id: number
  operator: string
  route: string
  departure: string
  arrival: string
  duration: string
  price: number
  type: string
}

interface PaymentFormProps {
  bus: Bus
  passengerCount: number
  onSuccess: (booking: any) => void
  onCancel: () => void
}

function CheckoutForm({ bus, passengerCount, onSuccess, onCancel }: PaymentFormProps) {
  const stripe = useStripe()
  const elements = useElements()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [customerInfo, setCustomerInfo] = useState({
    name: "",
    email: "",
    phone: "",
  })

  const totalAmount = bus.price * passengerCount

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!stripe || !elements) {
      setError("Payment system is not ready. Please try again.")
      return
    }

    const cardElement = elements.getElement(CardElement)
    if (!cardElement) {
      setError("Card information is required")
      return
    }

    // Validate customer info
    if (!customerInfo.name.trim() || !customerInfo.email.trim() || !customerInfo.phone.trim()) {
      setError("Please fill in all required fields")
      return
    }

    setIsLoading(true)
    setError(null)

    try {
      console.log(`Processing payment for ₹${totalAmount}`)

      // Create payment intent
      const response = await fetch("/api/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          amount: totalAmount,
          busId: bus.id,
          passengerCount,
          busDetails: bus,
        }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || "Failed to create payment intent")
      }

      const { clientSecret } = await response.json()

      if (!clientSecret) {
        throw new Error("No client secret received from server")
      }

      console.log("Payment intent created, confirming payment...")

      // Confirm payment with Stripe
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
        payment_method: {
          card: cardElement,
          billing_details: {
            name: customerInfo.name,
            email: customerInfo.email,
            phone: customerInfo.phone,
          },
        },
      })

      if (stripeError) {
        console.error("Stripe error:", stripeError)
        setError(stripeError.message || "Payment failed")
      } else if (paymentIntent?.status === "succeeded") {
        console.log("Payment succeeded, confirming booking...")

        // Confirm booking
        const bookingResponse = await fetch("/api/confirm-booking", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            paymentIntentId: paymentIntent.id,
          }),
        })

        if (!bookingResponse.ok) {
          const errorData = await bookingResponse.json()
          throw new Error(errorData.error || "Failed to confirm booking")
        }

        const { booking } = await bookingResponse.json()
        console.log("Booking confirmed:", booking.id)
        onSuccess(booking)
      } else {
        setError("Payment was not completed successfully")
      }
    } catch (err) {
      console.error("Payment error:", err)
      setError(err instanceof Error ? err.message : "An unexpected error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="mb-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
            <CreditCard className="w-5 h-5" />
            Booking Summary
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Operator:</span>
              <span className="font-medium text-gray-900 dark:text-white">{bus.operator}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Route:</span>
              <span className="font-medium text-gray-900 dark:text-white">{bus.route}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Departure:</span>
              <span className="font-medium text-gray-900 dark:text-white">{bus.departure}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Bus Type:</span>
              <span className="font-medium text-gray-900 dark:text-white">{bus.type}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Passengers:</span>
              <span className="font-medium text-gray-900 dark:text-white">{passengerCount}</span>
            </div>
            <Separator className="dark:bg-gray-600" />
            <div className="flex justify-between text-lg font-semibold">
              <span className="text-gray-900 dark:text-white">Total Amount:</span>
              <span className="text-gray-900 dark:text-white flex items-center gap-1">
                <IndianRupee className="w-4 h-4" />
                {totalAmount}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stripe Live Mode Notice */}
      <Card className="mb-6 bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800">
        <CardContent className="p-4">
          <div className="flex items-center gap-2 text-green-800 dark:text-green-300">
            <CheckCircle className="w-5 h-5" />
            <div>
              <p className="font-medium">Secure Payment Enabled</p>
              <p className="text-sm">
                Payments are processed securely through Stripe. Your card information is encrypted and never stored.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
        <CardHeader>
          <CardTitle className="text-gray-900 dark:text-white">Payment Details</CardTitle>
          <CardDescription className="dark:text-gray-400">
            Enter your payment information to complete the booking
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="dark:text-gray-300">
                  Full Name *
                </Label>
                <Input
                  id="name"
                  value={customerInfo.name}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, name: e.target.value })}
                  required
                  placeholder="Enter your full name"
                  className="dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="dark:text-gray-300">
                  Email Address *
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  required
                  placeholder="Enter your email"
                  className="dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone" className="dark:text-gray-300">
                Phone Number *
              </Label>
              <Input
                id="phone"
                type="tel"
                value={customerInfo.phone}
                onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                required
                placeholder="+91 XXXXX XXXXX"
                className="dark:border-gray-600 dark:bg-gray-700 dark:text-white"
              />
            </div>

            <div className="space-y-2">
              <Label className="dark:text-gray-300">Card Information *</Label>
              <div className="p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700">
                <CardElement
                  options={{
                    style: {
                      base: {
                        fontSize: "16px",
                        color: "#424770",
                        "::placeholder": {
                          color: "#aab7c4",
                        },
                      },
                      invalid: {
                        color: "#9e2146",
                      },
                    },
                  }}
                />
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                💳 Test cards: 4242424242424242 (Visa), 5555555555554444 (Mastercard)
              </p>
            </div>

            {error && (
              <div className="text-red-600 dark:text-red-400 text-sm bg-red-50 dark:bg-red-900/20 p-3 rounded-md border border-red-200 dark:border-red-800">
                <AlertTriangle className="w-4 h-4 inline mr-2" />
                {error}
              </div>
            )}

            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <Shield className="w-4 h-4" />
              Your payment information is secure and encrypted. We accept Cards, UPI & Wallets.
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                className="flex-1 dark:border-gray-600 dark:text-gray-300"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={!stripe || isLoading}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <span className="flex items-center gap-1">
                    Pay <IndianRupee className="w-4 h-4" /> {totalAmount}
                  </span>
                )}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export function PaymentForm(props: PaymentFormProps) {
  const [stripePromise, setStripePromise] = useState<Promise<any> | null>(null)
  const [isStripeConfigured, setIsStripeConfigured] = useState<boolean | null>(null)

  useEffect(() => {
    const initializeStripe = async () => {
      const stripe = getStripePromise()
      if (stripe) {
        setStripePromise(stripe)
        setIsStripeConfigured(true)
      } else {
        setIsStripeConfigured(false)
      }
    }

    initializeStripe()
  }, [])

  // Loading state
  if (isStripeConfigured === null) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
              <p className="text-gray-600 dark:text-gray-400">Initializing payment system...</p>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Error state when Stripe is not configured
  if (!isStripeConfigured || !stripePromise) {
    return (
      <div className="max-w-2xl mx-auto">
        <Card className="bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
          <CardContent className="p-6">
            <div className="text-center">
              <AlertTriangle className="w-8 h-8 mx-auto mb-4 text-red-600 dark:text-red-400" />
              <h3 className="text-lg font-medium text-red-800 dark:text-red-300 mb-2">Payment System Error</h3>
              <p className="text-red-600 dark:text-red-400 mb-4">
                Unable to initialize payment system. Please contact support.
              </p>
              <Button onClick={props.onCancel} variant="outline">
                Go Back
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  // Real Stripe payment form
  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm {...props} />
    </Elements>
  )
}
