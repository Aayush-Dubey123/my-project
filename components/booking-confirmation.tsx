"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Download, Mail, MapPin, Clock } from "lucide-react"

interface BookingConfirmationProps {
  booking: {
    id: string
    operator: string
    route: string
    departure: string
    passengerCount: string
    amount: number
    status: string
    bookingDate: string
  }
  onNewBooking: () => void
}

export function BookingConfirmation({ booking, onNewBooking }: BookingConfirmationProps) {
  const handleDownloadTicket = () => {
    // In a real app, this would generate and download a PDF ticket
    alert("Ticket download functionality would be implemented here")
  }

  const handleEmailTicket = () => {
    // In a real app, this would send the ticket via email
    alert("Email ticket functionality would be implemented here")
  }

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="mb-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
          </div>
          <CardTitle className="text-2xl text-green-600 dark:text-green-400">Booking Confirmed!</CardTitle>
          <p className="text-gray-600 dark:text-gray-400">Your bus ticket has been successfully booked</p>
        </CardHeader>
        <CardContent>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Booking Details</h3>
              <Badge variant="secondary" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300">
                {booking.status.toUpperCase()}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Booking ID:</span>
                  <span className="font-mono font-medium text-gray-900 dark:text-white">{booking.id}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Route:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{booking.route}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  <span className="text-sm text-gray-600 dark:text-gray-400">Departure:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{booking.departure}</span>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Operator:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{booking.operator}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Passengers:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{booking.passengerCount}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Total Paid:</span>
                  <span className="font-medium text-green-600 dark:text-green-400">${booking.amount}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex gap-4">
              <Button
                onClick={handleDownloadTicket}
                variant="outline"
                className="flex-1 dark:border-gray-600 dark:text-gray-300"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Ticket
              </Button>
              <Button
                onClick={handleEmailTicket}
                variant="outline"
                className="flex-1 dark:border-gray-600 dark:text-gray-300"
              >
                <Mail className="w-4 h-4 mr-2" />
                Email Ticket
              </Button>
            </div>

            <Button
              onClick={onNewBooking}
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
            >
              Book Another Trip
            </Button>
          </div>

          <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <h4 className="font-medium text-blue-900 dark:text-blue-300 mb-2">Important Information:</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-300 space-y-1">
              <li>• Please arrive at the boarding point 15 minutes before departure</li>
              <li>• Carry a valid ID proof along with your ticket</li>
              <li>• Cancellation is allowed up to 2 hours before departure</li>
              <li>• For any queries, contact customer support</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
