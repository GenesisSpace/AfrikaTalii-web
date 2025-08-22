"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Calendar, MapPin, Users, CheckCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { sendEmail, generateBookingConfirmationEmail } from "@/lib/email"
import { useToast } from "@/hooks/use-toast"

export default function BookingForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    destination: "",
    tourPackage: "",
    travelDate: "",
    numberOfPeople: 1,
    specialRequests: "",
  })

  const destinations = [
    "Serengeti National Park",
    "Ngorongoro Crater",
    "Mount Kilimanjaro",
    "Zanzibar Island",
    "Tarangire National Park",
    "Lake Manyara",
    "Ruaha National Park",
    "Selous Game Reserve",
  ]

  const tourPackages = [
    "Wildlife Safari - 3 Days",
    "Wildlife Safari - 5 Days",
    "Wildlife Safari - 7 Days",
    "Kilimanjaro Climbing - 5 Days",
    "Kilimanjaro Climbing - 7 Days",
    "Cultural Tour - 3 Days",
    "Beach Holiday - 5 Days",
    "Combined Safari & Beach - 10 Days",
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateForm = () => {
    return (
      formData.fullName &&
      formData.email &&
      formData.phone &&
      formData.destination &&
      formData.tourPackage &&
      formData.travelDate &&
      formData.numberOfPeople > 0
    )
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      toast({
        title: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("bookings").insert([
        {
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          destination: formData.destination,
          tour_package: formData.tourPackage,
          travel_date: formData.travelDate,
          number_of_people: formData.numberOfPeople,
          special_requests: formData.specialRequests || null,
          status: "pending",
        },
      ])

      if (error) {
        console.error("Supabase error:", error)
        throw error
      }

      // Send confirmation email
      try {
        const emailHtml = generateBookingConfirmationEmail(
          formData.fullName,
          formData.destination,
          formData.tourPackage,
          formData.travelDate,
          formData.numberOfPeople,
        )
        await sendEmail(formData.email, "Afrika Talii - Booking Confirmation", emailHtml)
      } catch (emailError) {
        console.error("Email sending failed:", emailError)
        // Don't fail the entire process if email fails
      }

      setIsSubmitted(true)
      toast({
        title: "Booking request submitted successfully!",
        description: "We'll contact you within 24 hours to confirm your booking.",
      })
    } catch (error) {
      console.error("Error submitting booking:", error)
      toast({
        title: "Error submitting booking",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-8">
              <div className="flex justify-center mb-6">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <CardTitle className="text-2xl mb-4">Booking Request Submitted!</CardTitle>
              <CardDescription className="text-lg mb-6">
                Thank you for choosing Afrika Talii for your Tanzania adventure! We've received your booking request and
                will contact you within 24 hours to confirm details and pricing.
              </CardDescription>
              <Button onClick={() => (window.location.href = "/")} className="bg-red-600 hover:bg-red-700">
                Return to Home
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Book Your Tanzania Adventure</h1>
            <p className="text-xl text-gray-600">
              Experience the beauty of Tanzania with our expert guides and carefully crafted tours
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5" />
                Booking Information
              </CardTitle>
              <CardDescription>Fill out the form below to request your booking</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name *</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => handleInputChange("fullName", e.target.value)}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="phone">Phone Number *</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+255 XXX XXX XXX"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="destination">Destination *</Label>
                    <Select onValueChange={(value) => handleInputChange("destination", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select destination" />
                      </SelectTrigger>
                      <SelectContent>
                        {destinations.map((destination) => (
                          <SelectItem key={destination} value={destination}>
                            {destination}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="tourPackage">Tour Package *</Label>
                    <Select onValueChange={(value) => handleInputChange("tourPackage", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select tour package" />
                      </SelectTrigger>
                      <SelectContent>
                        {tourPackages.map((pkg) => (
                          <SelectItem key={pkg} value={pkg}>
                            {pkg}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="travelDate" className="flex items-center gap-2">
                      <Calendar className="h-4 w-4" />
                      Travel Date *
                    </Label>
                    <Input
                      id="travelDate"
                      type="date"
                      value={formData.travelDate}
                      onChange={(e) => handleInputChange("travelDate", e.target.value)}
                      min={new Date().toISOString().split("T")[0]}
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="numberOfPeople" className="flex items-center gap-2">
                      <Users className="h-4 w-4" />
                      Number of People *
                    </Label>
                    <Select onValueChange={(value) => handleInputChange("numberOfPeople", Number.parseInt(value))}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select number of people" />
                      </SelectTrigger>
                      <SelectContent>
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                          <SelectItem key={num} value={num.toString()}>
                            {num} {num === 1 ? "Person" : "People"}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label htmlFor="specialRequests">Special Requests</Label>
                  <Textarea
                    id="specialRequests"
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange("specialRequests", e.target.value)}
                    placeholder="Any special dietary requirements, accessibility needs, or other requests..."
                    rows={4}
                  />
                </div>

                <Button type="submit" disabled={isSubmitting} className="w-full bg-red-600 hover:bg-red-700 text-white">
                  {isSubmitting ? "Submitting Booking..." : "Submit Booking Request"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
