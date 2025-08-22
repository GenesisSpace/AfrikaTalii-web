"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Heart, DollarSign, CheckCircle } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { sendEmail, generateDonationConfirmationEmail } from "@/lib/email"
import { toast } from "@/hooks/use-toast"

export default function DonatePage() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    donorName: "",
    email: "",
    phone: "",
    amount: "",
    currency: "USD",
    donationType: "one-time",
    purpose: "",
    message: "",
    isAnonymous: false,
  })

  const donationPurposes = [
    "Wildlife Conservation",
    "Community Development",
    "Education Programs",
    "Environmental Protection",
    "Tourism Infrastructure",
    "Cultural Preservation",
    "General Support",
  ]

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const validateForm = () => {
    return (
      formData.donorName &&
      formData.email &&
      formData.amount &&
      Number.parseFloat(formData.amount) > 0 &&
      formData.purpose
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
      const { error } = await supabase.from("donations").insert([
        {
          donor_name: formData.donorName,
          email: formData.email,
          phone: formData.phone || null,
          amount: Number.parseFloat(formData.amount),
          currency: formData.currency,
          donation_type: formData.donationType as "one-time" | "monthly" | "yearly",
          purpose: formData.purpose,
          message: formData.message || null,
          is_anonymous: formData.isAnonymous,
          payment_status: "pending",
        },
      ])

      if (error) {
        console.error("Supabase error:", error)
        throw error
      }

      // Send confirmation email
      try {
        const emailHtml = generateDonationConfirmationEmail(
          formData.donorName,
          Number.parseFloat(formData.amount),
          formData.currency,
          formData.purpose,
        )
        await sendEmail(formData.email, "Afrika Talii - Donation Confirmation", emailHtml)
      } catch (emailError) {
        console.error("Email sending failed:", emailError)
        // Don't fail the entire process if email fails
      }

      setIsSubmitted(true)
      toast({
        title: "Donation submitted successfully!",
        description: "Thank you for your generous support of Afrika Talii.",
      })
    } catch (error) {
      console.error("Error submitting donation:", error)
      toast({
        title: "Error submitting donation",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="p-8">
              <div className="flex justify-center mb-6">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <CardTitle className="text-2xl mb-4">Thank You for Your Donation!</CardTitle>
              <CardDescription className="text-lg mb-6">
                Your generous contribution of {formData.currency} {formData.amount} will help us continue our mission of
                promoting sustainable tourism and conservation in Tanzania. A confirmation email has been sent to your
                inbox.
              </CardDescription>
              <Button onClick={() => (window.location.href = "/")} className="bg-green-600 hover:bg-green-700">
                Return to Home
              </Button>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Support Afrika Talii</h1>
            <p className="text-xl text-gray-600">
              Your donation helps us preserve Tanzania's wildlife, culture, and natural beauty for future generations
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-red-500" />
                Make a Donation
              </CardTitle>
              <CardDescription>Every contribution makes a difference in our conservation efforts</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="donorName">Full Name *</Label>
                    <Input
                      id="donorName"
                      value={formData.donorName}
                      onChange={(e) => handleInputChange("donorName", e.target.value)}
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
                  <Label htmlFor="phone">Phone Number (Optional)</Label>
                  <Input
                    id="phone"
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    placeholder="+255 XXX XXX XXX"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="amount" className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4" />
                      Donation Amount *
                    </Label>
                    <Input
                      id="amount"
                      type="number"
                      min="1"
                      step="0.01"
                      value={formData.amount}
                      onChange={(e) => handleInputChange("amount", e.target.value)}
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div>
                    <Label htmlFor="currency">Currency</Label>
                    <Select value={formData.currency} onValueChange={(value) => handleInputChange("currency", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="USD">USD ($)</SelectItem>
                        <SelectItem value="EUR">EUR (€)</SelectItem>
                        <SelectItem value="GBP">GBP (£)</SelectItem>
                        <SelectItem value="TZS">TZS (TSh)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <Label>Donation Type</Label>
                  <RadioGroup
                    value={formData.donationType}
                    onValueChange={(value) => handleInputChange("donationType", value)}
                    className="mt-2"
                  >
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="one-time" id="one-time" />
                      <Label htmlFor="one-time">One-time donation</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="monthly" id="monthly" />
                      <Label htmlFor="monthly">Monthly donation</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="yearly" id="yearly" />
                      <Label htmlFor="yearly">Yearly donation</Label>
                    </div>
                  </RadioGroup>
                </div>

                <div>
                  <Label htmlFor="purpose">Donation Purpose *</Label>
                  <Select onValueChange={(value) => handleInputChange("purpose", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select donation purpose" />
                    </SelectTrigger>
                    <SelectContent>
                      {donationPurposes.map((purpose) => (
                        <SelectItem key={purpose} value={purpose}>
                          {purpose}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="message">Message (Optional)</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Share why you're supporting Afrika Talii..."
                    rows={4}
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="anonymous"
                    checked={formData.isAnonymous}
                    onCheckedChange={(checked) => handleInputChange("isAnonymous", checked)}
                  />
                  <Label htmlFor="anonymous">Make this donation anonymous</Label>
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  {isSubmitting ? "Processing Donation..." : `Donate ${formData.currency} ${formData.amount || "0"}`}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
