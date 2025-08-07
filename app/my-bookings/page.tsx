"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { MapPin, Clock, Calendar, Download, Mail, X, Search, Filter, ChevronLeft, CreditCard } from "lucide-react"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"

// Sample booking data
const sampleBookings = [
  {
    id: "BK1703123456789",
    operator: "Express Travels",
    route: "New York → Boston",
    departure: "08:00 AM",
    arrival: "12:30 PM",
    date: "2024-01-15",
    passengers: 2,
    amount: 90,
    status: "confirmed",
    busType: "AC Sleeper",
    bookingDate: "2024-01-10",
    seatNumbers: ["A1", "A2"],
    paymentMethod: "Credit Card",
  },
  {
    id: "BK1703123456790",
    operator: "Metro Bus Lines",
    route: "Boston → New York",
    departure: "02:15 PM",
    arrival: "06:45 PM",
    date: "2024-01-20",
    passengers: 1,
    amount: 38,
    status: "upcoming",
    busType: "AC Seater",
    bookingDate: "2024-01-12",
    seatNumbers: ["B5"],
    paymentMethod: "Credit Card",
  },
  {
    id: "BK1703123456791",
    operator: "Comfort Coach",
    route: "New York → Philadelphia",
    departure: "11:30 PM",
    arrival: "02:00 AM",
    date: "2024-01-05",
    passengers: 1,
    amount: 52,
    status: "completed",
    busType: "Luxury AC",
    bookingDate: "2024-01-01",
    seatNumbers: ["C3"],
    paymentMethod: "Credit Card",
  },
]

const statusColors = {
  confirmed: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300",
  upcoming: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300",
  completed: "bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300",
}

export default function MyBookings() {
  const [bookings] = useState(sampleBookings)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredBookings = bookings.filter((booking) => {
    const matchesSearch =
      booking.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.operator.toLowerCase().includes(searchTerm.toLowerCase()) ||
      booking.route.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || booking.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const handleDownloadTicket = (bookingId: string) => {
    alert(`Downloading ticket for booking ${bookingId}`)
  }

  const handleEmailTicket = (bookingId: string) => {
    alert(`Emailing ticket for booking ${bookingId}`)
  }

  const handleCancelBooking = (bookingId: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      alert(`Cancelling booking ${bookingId}`)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Link href="/" className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">BC</span>
                </div>
                <h1 className="text-xl font-bold text-gray-900 dark:text-white">Bus Connect</h1>
              </Link>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400">
                Home
              </Link>
              <Link href="/my-bookings" className="text-blue-600 dark:text-blue-400 font-medium">
                My Bookings
              </Link>
              <Link
                href="/help"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
                Help
              </Link>
            </nav>
            <div className="flex items-center space-x-4">
              <ThemeToggle />
              <Button variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                Sign In
              </Button>
              <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <div className="mb-6">
          <Link href="/">
            <Button variant="outline" className="mb-4 dark:border-gray-600 dark:text-gray-300">
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
          </Link>
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">My Bookings</h2>
          <p className="text-gray-600 dark:text-gray-400">Manage your bus tickets and travel history</p>
        </div>

        {/* Search and Filter */}
        <Card className="mb-6 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Label htmlFor="search" className="dark:text-gray-300">
                  Search Bookings
                </Label>
                <div className="relative mt-1">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <Input
                    id="search"
                    placeholder="Search by booking ID, operator, or route..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="status" className="dark:text-gray-300">
                  Filter by Status
                </Label>
                <div className="relative mt-1">
                  <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                  <select
                    id="status"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                  >
                    <option value="all">All Status</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Bookings List */}
        <div className="space-y-6">
          {filteredBookings.length === 0 ? (
            <Card className="bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
              <CardContent className="p-12 text-center">
                <div className="text-gray-400 mb-4">
                  <Calendar className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No bookings found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">
                  {searchTerm || statusFilter !== "all"
                    ? "Try adjusting your search or filter criteria"
                    : "You haven't made any bookings yet. Start planning your next trip!"}
                </p>
                <Link href="/">
                  <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                    Book Your First Trip
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ) : (
            filteredBookings.map((booking) => (
              <Card
                key={booking.id}
                className="overflow-hidden bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{booking.operator}</h3>
                          <p className="text-sm text-gray-600 dark:text-gray-400">Booking ID: {booking.id}</p>
                        </div>
                        <Badge className={statusColors[booking.status as keyof typeof statusColors]}>
                          {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <MapPin className="w-4 h-4" />
                            Route
                          </div>
                          <div className="font-medium text-gray-900 dark:text-white">{booking.route}</div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <Calendar className="w-4 h-4" />
                            Travel Date
                          </div>
                          <div className="font-medium text-gray-900 dark:text-white">{booking.date}</div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <Clock className="w-4 h-4" />
                            Departure
                          </div>
                          <div className="font-medium text-gray-900 dark:text-white">{booking.departure}</div>
                        </div>

                        <div>
                          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                            <CreditCard className="w-4 h-4" />
                            Amount Paid
                          </div>
                          <div className="font-medium text-green-600 dark:text-green-400">${booking.amount}</div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Bus Type: </span>
                          <span className="font-medium text-gray-900 dark:text-white">{booking.busType}</span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Passengers: </span>
                          <span className="font-medium text-gray-900 dark:text-white">{booking.passengers}</span>
                        </div>
                        <div>
                          <span className="text-gray-600 dark:text-gray-400">Seats: </span>
                          <span className="font-medium text-gray-900 dark:text-white">
                            {booking.seatNumbers.join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>

                    <Separator orientation="vertical" className="hidden lg:block h-32 dark:bg-gray-600" />

                    <div className="lg:w-48">
                      <div className="space-y-3">
                        <Button
                          onClick={() => handleDownloadTicket(booking.id)}
                          variant="outline"
                          size="sm"
                          className="w-full dark:border-gray-600 dark:text-gray-300"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </Button>

                        <Button
                          onClick={() => handleEmailTicket(booking.id)}
                          variant="outline"
                          size="sm"
                          className="w-full dark:border-gray-600 dark:text-gray-300"
                        >
                          <Mail className="w-4 h-4 mr-2" />
                          Email Ticket
                        </Button>

                        {(booking.status === "confirmed" || booking.status === "upcoming") && (
                          <Button
                            onClick={() => handleCancelBooking(booking.id)}
                            variant="outline"
                            size="sm"
                            className="w-full text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/20"
                          >
                            <X className="w-4 h-4 mr-2" />
                            Cancel
                          </Button>
                        )}
                      </div>

                      <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                        Booked on {booking.bookingDate}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </main>
    </div>
  )
}
