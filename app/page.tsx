"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { CalendarDays, MapPin, Clock, Star, Wifi, Coffee, Tv, Shield, Award, Headphones } from "lucide-react"
import { PaymentForm } from "@/components/payment-form"
import { BookingConfirmation } from "@/components/booking-confirmation"
import { ThemeToggle } from "@/components/theme-toggle"
import Link from "next/link"
import Image from "next/image"

// Sample bus data with Indian routes
const buses = [
  {
    id: 1,
    operator: "RedBus Express",
    route: "Mumbai → Delhi",
    departure: "08:00 PM",
    arrival: "12:30 PM",
    duration: "16h 30m",
    price: 1200,
    rating: 4.5,
    seats: 12,
    amenities: ["wifi", "coffee", "tv"],
    type: "AC Sleeper",
  },
  {
    id: 2,
    operator: "VRL Travels",
    route: "Bangalore → Chennai",
    departure: "10:15 PM",
    arrival: "06:45 AM",
    duration: "8h 30m",
    price: 800,
    rating: 4.2,
    seats: 8,
    amenities: ["wifi", "coffee"],
    type: "AC Seater",
  },
  {
    id: 3,
    operator: "SRS Travels",
    route: "Hyderabad → Pune",
    departure: "11:30 PM",
    arrival: "08:00 AM",
    duration: "8h 30m",
    price: 950,
    rating: 4.7,
    seats: 15,
    amenities: ["wifi", "coffee", "tv"],
    type: "Luxury AC",
  },
  {
    id: 4,
    operator: "Orange Travels",
    route: "Kolkata → Bhubaneswar",
    departure: "09:00 PM",
    arrival: "05:30 AM",
    duration: "8h 30m",
    price: 700,
    rating: 4.3,
    seats: 10,
    amenities: ["wifi", "coffee"],
    type: "AC Sleeper",
  },
  {
    id: 5,
    operator: "Parveen Travels",
    route: "Ahmedabad → Surat",
    departure: "07:00 AM",
    arrival: "11:30 AM",
    duration: "4h 30m",
    price: 400,
    rating: 4.1,
    seats: 18,
    amenities: ["wifi"],
    type: "AC Seater",
  },
]

// Indian cities list
const indianCities = [
  { value: "mumbai", label: "Mumbai" },
  { value: "delhi", label: "Delhi" },
  { value: "bangalore", label: "Bangalore" },
  { value: "chennai", label: "Chennai" },
  { value: "hyderabad", label: "Hyderabad" },
  { value: "pune", label: "Pune" },
  { value: "kolkata", label: "Kolkata" },
  { value: "ahmedabad", label: "Ahmedabad" },
  { value: "surat", label: "Surat" },
  { value: "jaipur", label: "Jaipur" },
  { value: "lucknow", label: "Lucknow" },
  { value: "kanpur", label: "Kanpur" },
  { value: "nagpur", label: "Nagpur" },
  { value: "indore", label: "Indore" },
  { value: "thane", label: "Thane" },
  { value: "bhopal", label: "Bhopal" },
  { value: "visakhapatnam", label: "Visakhapatnam" },
  { value: "pimpri", label: "Pimpri-Chinchwad" },
  { value: "patna", label: "Patna" },
  { value: "vadodara", label: "Vadodara" },
  { value: "ghaziabad", label: "Ghaziabad" },
  { value: "ludhiana", label: "Ludhiana" },
  { value: "agra", label: "Agra" },
  { value: "nashik", label: "Nashik" },
  { value: "faridabad", label: "Faridabad" },
  { value: "meerut", label: "Meerut" },
  { value: "rajkot", label: "Rajkot" },
  { value: "kalyan", label: "Kalyan-Dombivali" },
  { value: "vasai", label: "Vasai-Virar" },
  { value: "varanasi", label: "Varanasi" },
  { value: "srinagar", label: "Srinagar" },
  { value: "aurangabad", label: "Aurangabad" },
  { value: "dhanbad", label: "Dhanbad" },
  { value: "amritsar", label: "Amritsar" },
  { value: "navi-mumbai", label: "Navi Mumbai" },
  { value: "allahabad", label: "Allahabad" },
  { value: "ranchi", label: "Ranchi" },
  { value: "howrah", label: "Howrah" },
  { value: "coimbatore", label: "Coimbatore" },
  { value: "jabalpur", label: "Jabalpur" },
  { value: "gwalior", label: "Gwalior" },
  { value: "vijayawada", label: "Vijayawada" },
  { value: "jodhpur", label: "Jodhpur" },
  { value: "madurai", label: "Madurai" },
  { value: "raipur", label: "Raipur" },
  { value: "kota", label: "Kota" },
  { value: "chandigarh", label: "Chandigarh" },
  { value: "guwahati", label: "Guwahati" },
  { value: "solapur", label: "Solapur" },
  { value: "hubli", label: "Hubli-Dharwad" },
  { value: "bareilly", label: "Bareilly" },
  { value: "moradabad", label: "Moradabad" },
  { value: "mysore", label: "Mysore" },
  { value: "gurgaon", label: "Gurgaon" },
  { value: "aligarh", label: "Aligarh" },
  { value: "jalandhar", label: "Jalandhar" },
  { value: "tiruchirappalli", label: "Tiruchirappalli" },
  { value: "bhubaneswar", label: "Bhubaneswar" },
  { value: "salem", label: "Salem" },
  { value: "warangal", label: "Warangal" },
  { value: "mira", label: "Mira-Bhayandar" },
  { value: "thiruvananthapuram", label: "Thiruvananthapuram" },
  { value: "bhiwandi", label: "Bhiwandi" },
  { value: "saharanpur", label: "Saharanpur" },
  { value: "guntur", label: "Guntur" },
  { value: "amravati", label: "Amravati" },
  { value: "bikaner", label: "Bikaner" },
  { value: "noida", label: "Noida" },
  { value: "jamshedpur", label: "Jamshedpur" },
  { value: "bhilai", label: "Bhilai Nagar" },
  { value: "cuttack", label: "Cuttack" },
  { value: "firozabad", label: "Firozabad" },
  { value: "kochi", label: "Kochi" },
  { value: "bhavnagar", label: "Bhavnagar" },
  { value: "dehradun", label: "Dehradun" },
  { value: "durgapur", label: "Durgapur" },
  { value: "asansol", label: "Asansol" },
  { value: "nanded", label: "Nanded" },
  { value: "kolhapur", label: "Kolhapur" },
  { value: "ajmer", label: "Ajmer" },
  { value: "gulbarga", label: "Gulbarga" },
  { value: "jamnagar", label: "Jamnagar" },
  { value: "ujjain", label: "Ujjain" },
  { value: "loni", label: "Loni" },
  { value: "siliguri", label: "Siliguri" },
  { value: "jhansi", label: "Jhansi" },
  { value: "ulhasnagar", label: "Ulhasnagar" },
  { value: "nellore", label: "Nellore" },
  { value: "jammu", label: "Jammu" },
  { value: "sangli", label: "Sangli-Miraj & Kupwad" },
  { value: "belgaum", label: "Belgaum" },
  { value: "mangalore", label: "Mangalore" },
  { value: "ambattur", label: "Ambattur" },
  { value: "tirunelveli", label: "Tirunelveli" },
  { value: "malegaon", label: "Malegaon" },
  { value: "gaya", label: "Gaya" },
  { value: "jalgaon", label: "Jalgaon" },
  { value: "udaipur", label: "Udaipur" },
  { value: "maheshtala", label: "Maheshtala" },
]

const amenityIcons = {
  wifi: Wifi,
  coffee: Coffee,
  tv: Tv,
}

export default function BusConnect() {
  const [searchData, setSearchData] = useState({
    from: "",
    to: "",
    date: "",
    passengers: "1",
  })
  const [showResults, setShowResults] = useState(false)
  const [selectedBus, setSelectedBus] = useState<any>(null)
  const [showPayment, setShowPayment] = useState(false)
  const [booking, setBooking] = useState<any>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  const handleBooking = (busId: number) => {
    const bus = buses.find((b) => b.id === busId)
    if (bus) {
      setSelectedBus(bus)
      setShowPayment(true)
    }
  }

  const handlePaymentSuccess = (bookingData: any) => {
    setBooking(bookingData)
    setShowPayment(false)
    setShowConfirmation(true)
  }

  const handlePaymentCancel = () => {
    setShowPayment(false)
    setSelectedBus(null)
  }

  const handleNewBooking = () => {
    setShowConfirmation(false)
    setShowPayment(false)
    setShowResults(false)
    setSelectedBus(null)
    setBooking(null)
    setSearchData({
      from: "",
      to: "",
      date: "",
      passengers: "1",
    })
  }

  const handleSearch = () => {
    setShowResults(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">BC</span>
              </div>
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">Bus Connect</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-blue-600 dark:text-blue-400 font-medium">
                Home
              </Link>
              <Link
                href="/my-bookings"
                className="text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
              >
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
              <Link href="/signin">
                <Button variant="outline" className="dark:border-gray-600 dark:text-gray-300">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showConfirmation ? (
          <BookingConfirmation booking={booking} onNewBooking={handleNewBooking} />
        ) : showPayment ? (
          <>
            <div className="mb-6">
              <Button
                variant="outline"
                onClick={handlePaymentCancel}
                className="mb-4 dark:border-gray-600 dark:text-gray-300"
              >
                ← Back to Results
              </Button>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Complete Your Booking</h2>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedBus?.operator} • {selectedBus?.route} • {searchData.passengers} passenger(s)
              </p>
            </div>
            <PaymentForm
              bus={selectedBus}
              passengerCount={Number.parseInt(searchData.passengers)}
              onSuccess={handlePaymentSuccess}
              onCancel={handlePaymentCancel}
            />
          </>
        ) : !showResults ? (
          <>
            {/* Hero Section with Background Image */}
            <div className="relative overflow-hidden rounded-2xl mb-12">
              <div className="absolute inset-0">
                <Image src="/images/bus-hero.png" alt="Modern bus on highway" fill className="object-cover" priority />
                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-purple-900/60 dark:from-gray-900/90 dark:to-gray-800/80" />
              </div>
              <div className="relative text-center py-24 px-6">
                <h2 className="text-5xl font-bold text-white mb-6">Book Your Bus Journey Across India</h2>
                <p className="text-xl text-blue-100 dark:text-gray-300 max-w-2xl mx-auto">
                  Travel comfortably across India with our extensive network of buses. Compare prices, amenities, and
                  book your perfect journey.
                </p>
              </div>
            </div>

            {/* Search Form */}
            <Card className="max-w-4xl mx-auto mb-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-gray-900 dark:text-white">
                  <MapPin className="w-5 h-5" />
                  Search Buses
                </CardTitle>
                <CardDescription className="dark:text-gray-400">
                  Enter your travel details to find available buses across India
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="from" className="dark:text-gray-300">
                      From
                    </Label>
                    <Select
                      value={searchData.from}
                      onValueChange={(value) => setSearchData({ ...searchData, from: value })}
                    >
                      <SelectTrigger className="dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                        <SelectValue placeholder="Select departure city" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 dark:border-gray-600 max-h-60">
                        {indianCities.map((city) => (
                          <SelectItem key={city.value} value={city.value}>
                            {city.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="to" className="dark:text-gray-300">
                      To
                    </Label>
                    <Select
                      value={searchData.to}
                      onValueChange={(value) => setSearchData({ ...searchData, to: value })}
                    >
                      <SelectTrigger className="dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                        <SelectValue placeholder="Select destination city" />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 dark:border-gray-600 max-h-60">
                        {indianCities.map((city) => (
                          <SelectItem key={city.value} value={city.value}>
                            {city.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="date" className="dark:text-gray-300">
                      Travel Date
                    </Label>
                    <Input
                      type="date"
                      value={searchData.date}
                      onChange={(e) => setSearchData({ ...searchData, date: e.target.value })}
                      min={new Date().toISOString().split("T")[0]}
                      className="dark:border-gray-600 dark:bg-gray-700 dark:text-white"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="passengers" className="dark:text-gray-300">
                      Passengers
                    </Label>
                    <Select
                      value={searchData.passengers}
                      onValueChange={(value) => setSearchData({ ...searchData, passengers: value })}
                    >
                      <SelectTrigger className="dark:border-gray-600 dark:bg-gray-700 dark:text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="dark:bg-gray-800 dark:border-gray-600">
                        <SelectItem value="1">1 Passenger</SelectItem>
                        <SelectItem value="2">2 Passengers</SelectItem>
                        <SelectItem value="3">3 Passengers</SelectItem>
                        <SelectItem value="4">4 Passengers</SelectItem>
                        <SelectItem value="5">5 Passengers</SelectItem>
                        <SelectItem value="6">6 Passengers</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <Button
                  onClick={handleSearch}
                  className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                  size="lg"
                >
                  Search Buses
                </Button>
              </CardContent>
            </Card>

            {/* Features with Images */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              <Card className="text-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                      <Clock className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Real-time Tracking</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Track your bus location and get live updates on arrival times across India.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-green-600 rounded-full flex items-center justify-center">
                      <Shield className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">Secure Booking</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Book your tickets securely with our encrypted payment system and trusted operators.
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="relative w-16 h-16 mx-auto mb-4">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                      <Headphones className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 text-gray-900 dark:text-white">24/7 Support</h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    Get help anytime with our round-the-clock customer support in multiple languages.
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Popular Routes */}
            <Card className="mb-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="text-gray-900 dark:text-white">Popular Routes</CardTitle>
                <CardDescription className="dark:text-gray-400">Most traveled bus routes across India</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Mumbai → Delhi</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹1,200</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">16h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Bangalore → Chennai</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹800</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">8h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Hyderabad → Pune</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹950</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">8h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Kolkata → Bhubaneswar</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹700</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">8h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Ahmedabad → Surat</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹400</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">4h 30m</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors cursor-pointer">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Jaipur → Delhi</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Starting from ₹500</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-600 dark:text-gray-400">5h 30m</p>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Why Choose Us Section */}
            <Card className="mb-12 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700">
              <CardContent className="p-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Why Choose Bus Connect?</h3>
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                          <Award className="w-4 h-4 text-green-600 dark:text-green-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">
                          Trusted by over 10 million Indian travelers
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                          <Shield className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">
                          100% secure payment with UPI, cards & wallets
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full flex items-center justify-center">
                          <Star className="w-4 h-4 text-purple-600 dark:text-purple-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">Best prices across 2000+ operators</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-orange-100 dark:bg-orange-900 rounded-full flex items-center justify-center">
                          <MapPin className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                        </div>
                        <span className="text-gray-700 dark:text-gray-300">
                          Coverage across 100,000+ routes in India
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="relative h-64 rounded-lg overflow-hidden">
                    <Image
                      src="/images/bus-interior.png"
                      alt="Comfortable bus interior"
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        ) : (
          <>
            {/* Search Results */}
            <div className="mb-6">
              <Button
                variant="outline"
                onClick={() => setShowResults(false)}
                className="mb-4 dark:border-gray-600 dark:text-gray-300"
              >
                ← Back to Search
              </Button>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Available Buses</h2>
              <p className="text-gray-600 dark:text-gray-400">
                {searchData.from} → {searchData.to} • {searchData.date} • {searchData.passengers} passenger(s)
              </p>
            </div>

            <div className="space-y-4">
              {buses.map((bus) => (
                <Card
                  key={bus.id}
                  className="overflow-hidden bg-white/90 dark:bg-gray-800/90 backdrop-blur-md border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
                >
                  <CardContent className="p-6">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{bus.operator}</h3>
                          <Badge variant="secondary" className="dark:bg-gray-700 dark:text-gray-300">
                            {bus.type}
                          </Badge>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                          <div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                              <Clock className="w-4 h-4" />
                              Departure
                            </div>
                            <div className="font-semibold text-gray-900 dark:text-white">{bus.departure}</div>
                          </div>

                          <div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                              <Clock className="w-4 h-4" />
                              Arrival
                            </div>
                            <div className="font-semibold text-gray-900 dark:text-white">{bus.arrival}</div>
                          </div>

                          <div>
                            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-1">
                              <CalendarDays className="w-4 h-4" />
                              Duration
                            </div>
                            <div className="font-semibold text-gray-900 dark:text-white">{bus.duration}</div>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center gap-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{bus.rating}</span>
                          </div>

                          <div className="flex items-center gap-2">
                            {bus.amenities.map((amenity) => {
                              const Icon = amenityIcons[amenity as keyof typeof amenityIcons]
                              return <Icon key={amenity} className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                            })}
                          </div>

                          <Badge
                            variant="outline"
                            className="text-green-600 dark:text-green-400 border-green-600 dark:border-green-400"
                          >
                            {bus.seats} seats available
                          </Badge>
                        </div>
                      </div>

                      <Separator orientation="vertical" className="hidden lg:block h-24 dark:bg-gray-600" />

                      <div className="lg:text-right">
                        <div className="text-2xl font-bold text-gray-900 dark:text-white mb-2">₹{bus.price}</div>
                        <Button
                          onClick={() => handleBooking(bus.id)}
                          className="w-full lg:w-auto bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                        >
                          Book Now
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </>
        )}
      </main>
    </div>
  )
}
