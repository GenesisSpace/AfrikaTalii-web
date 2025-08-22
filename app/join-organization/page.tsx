"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Progress } from "@/components/ui/progress"
import { ArrowLeft, ArrowRight, CheckCircle, Users, Heart, Globe } from "lucide-react"
import { supabase } from "@/lib/supabase"
import { sendEmail, generateMembershipConfirmationEmail } from "@/lib/email"
import { toast } from "@/hooks/use-toast"

export default function JoinOrganization() {
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    // Personal Information
    fullName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    nationality: "",
    address: "",
    city: "",
    region: "",
    postalCode: "",

    // Professional Background
    educationLevel: "",
    fieldOfStudy: "",
    currentOccupation: "",
    skills: [] as string[],
    languages: [] as string[],

    // Experience & Motivation
    motivation: "",
    experience: "",
    availability: "",
    preferredActivities: [] as string[],
    leadershipExperience: "",
    referenceContacts: "",

    // Emergency Contact
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelationship: "",
  })

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleArrayChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter((item) => item !== value),
    }))
  }

  const validateStep = (step: number) => {
    switch (step) {
      case 1:
        return (
          formData.fullName &&
          formData.email &&
          formData.phone &&
          formData.dateOfBirth &&
          formData.gender &&
          formData.nationality &&
          formData.address &&
          formData.city &&
          formData.region &&
          formData.postalCode
        )
      case 2:
        return (
          formData.educationLevel &&
          formData.fieldOfStudy &&
          formData.currentOccupation &&
          formData.languages.length > 0
        )
      case 3:
        return (
          formData.motivation &&
          formData.experience &&
          formData.availability &&
          formData.leadershipExperience &&
          formData.referenceContacts
        )
      case 4:
        return formData.emergencyContactName && formData.emergencyContactPhone && formData.emergencyContactRelationship
      default:
        return false
    }
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, totalSteps))
    } else {
      toast({
        title: "Please fill in all required fields",
        description: "Complete all required information before proceeding.",
        variant: "destructive",
      })
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const handleSubmit = async () => {
    if (!validateStep(4)) {
      toast({
        title: "Please complete all required fields",
        variant: "destructive",
      })
      return
    }

    setIsSubmitting(true)

    try {
      const { error } = await supabase.from("organization_members").insert([
        {
          full_name: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          date_of_birth: formData.dateOfBirth,
          gender: formData.gender,
          nationality: formData.nationality,
          address: formData.address,
          city: formData.city,
          region: formData.region,
          postal_code: formData.postalCode,
          education_level: formData.educationLevel,
          field_of_study: formData.fieldOfStudy,
          current_occupation: formData.currentOccupation,
          languages: formData.languages,
          skills: formData.skills,
          motivation: formData.motivation,
          experience: formData.experience,
          availability: formData.availability,
          preferred_activities: formData.preferredActivities,
          leadership_experience: formData.leadershipExperience,
          reference_contacts: formData.referenceContacts,
          emergency_contact_name: formData.emergencyContactName,
          emergency_contact_phone: formData.emergencyContactPhone,
          emergency_contact_relationship: formData.emergencyContactRelationship,
          status: "pending",
        },
      ])

      if (error) {
        console.error("Supabase error:", error)
        throw error
      }

      // Send confirmation email
      try {
        const emailHtml = generateMembershipConfirmationEmail(formData.fullName, formData.email)
        await sendEmail(formData.email, "Afrika Talii - Membership Application Received", emailHtml)
      } catch (emailError) {
        console.error("Email sending failed:", emailError)
        // Don't fail the entire process if email fails
      }

      setIsSubmitted(true)
      toast({
        title: "Application submitted successfully!",
        description: "We'll review your application and get back to you soon.",
      })
    } catch (error) {
      console.error("Error submitting application:", error)
      toast({
        title: "Error submitting application",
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
              <CardTitle className="text-2xl mb-4">Application Submitted Successfully!</CardTitle>
              <CardDescription className="text-lg mb-6">
                Thank you for your interest in joining Afrika Talii. We've received your application and will review it
                carefully. You'll hear from us within 5-7 business days.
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
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Join Afrika Talii</h1>
            <p className="text-xl text-gray-600 mb-6">
              Become part of our mission to promote sustainable tourism and conservation in Africa
            </p>
            <Progress value={progress} className="w-full max-w-md mx-auto" />
            <p className="text-sm text-gray-500 mt-2">
              Step {currentStep} of {totalSteps}
            </p>
          </div>

          {/* Form */}
          <Card className="p-6">
            {currentStep === 1 && (
              <div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>Tell us about yourself and your background</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange("fullName", e.target.value)}
                        placeholder="Enter your full name"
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
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        value={formData.phone}
                        onChange={(e) => handleInputChange("phone", e.target.value)}
                        placeholder="+255 XXX XXX XXX"
                      />
                    </div>
                    <div>
                      <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                      <Input
                        id="dateOfBirth"
                        type="date"
                        value={formData.dateOfBirth}
                        onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="gender">Gender *</Label>
                      <Select onValueChange={(value) => handleInputChange("gender", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select gender" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="nationality">Nationality *</Label>
                      <Input
                        id="nationality"
                        value={formData.nationality}
                        onChange={(e) => handleInputChange("nationality", e.target.value)}
                        placeholder="e.g., Tanzanian"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="address">Address *</Label>
                      <Input
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="Street address"
                      />
                    </div>
                    <div>
                      <Label htmlFor="city">City *</Label>
                      <Input
                        id="city"
                        value={formData.city}
                        onChange={(e) => handleInputChange("city", e.target.value)}
                        placeholder="City"
                      />
                    </div>
                    <div>
                      <Label htmlFor="region">Region/State *</Label>
                      <Input
                        id="region"
                        value={formData.region}
                        onChange={(e) => handleInputChange("region", e.target.value)}
                        placeholder="Region or State"
                      />
                    </div>
                    <div>
                      <Label htmlFor="postalCode">Postal Code *</Label>
                      <Input
                        id="postalCode"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange("postalCode", e.target.value)}
                        placeholder="Postal code"
                      />
                    </div>
                  </div>
                </CardContent>
              </div>
            )}

            {currentStep === 2 && (
              <div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Professional Background
                  </CardTitle>
                  <CardDescription>Share your professional experience and qualifications</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="educationLevel">Education Level *</Label>
                      <Select onValueChange={(value) => handleInputChange("educationLevel", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select education level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="primary">Primary School</SelectItem>
                          <SelectItem value="secondary">Secondary School</SelectItem>
                          <SelectItem value="diploma">Diploma</SelectItem>
                          <SelectItem value="bachelor">Bachelor's Degree</SelectItem>
                          <SelectItem value="master">Master's Degree</SelectItem>
                          <SelectItem value="phd">PhD</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="fieldOfStudy">Field of Study *</Label>
                      <Input
                        id="fieldOfStudy"
                        value={formData.fieldOfStudy}
                        onChange={(e) => handleInputChange("fieldOfStudy", e.target.value)}
                        placeholder="Your area of study"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label htmlFor="currentOccupation">Current Occupation *</Label>
                      <Input
                        id="currentOccupation"
                        value={formData.currentOccupation}
                        onChange={(e) => handleInputChange("currentOccupation", e.target.value)}
                        placeholder="Your current job or occupation"
                      />
                    </div>
                  </div>

                  <div>
                    <Label>Languages Spoken *</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                      {["English", "Swahili", "French", "Arabic", "Portuguese", "Spanish", "Other"].map((lang) => (
                        <div key={lang} className="flex items-center space-x-2">
                          <Checkbox
                            id={lang}
                            checked={formData.languages.includes(lang)}
                            onCheckedChange={(checked) => handleArrayChange("languages", lang, checked as boolean)}
                          />
                          <Label htmlFor={lang} className="text-sm">
                            {lang}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label>Skills & Expertise</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                      {[
                        "Tourism Management",
                        "Conservation",
                        "Marketing",
                        "Photography",
                        "Writing",
                        "Event Planning",
                        "Research",
                        "Community Outreach",
                        "Digital Marketing",
                        "Project Management",
                        "Environmental Science",
                        "Wildlife Management",
                      ].map((skill) => (
                        <div key={skill} className="flex items-center space-x-2">
                          <Checkbox
                            id={skill}
                            checked={formData.skills.includes(skill)}
                            onCheckedChange={(checked) => handleArrayChange("skills", skill, checked as boolean)}
                          />
                          <Label htmlFor={skill} className="text-sm">
                            {skill}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </div>
            )}

            {currentStep === 3 && (
              <div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Heart className="h-5 w-5" />
                    Experience & Motivation
                  </CardTitle>
                  <CardDescription>Tell us about your experience and why you want to join us</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="motivation">Why do you want to join Afrika Talii? *</Label>
                    <Textarea
                      id="motivation"
                      value={formData.motivation}
                      onChange={(e) => handleInputChange("motivation", e.target.value)}
                      placeholder="Share your motivation and passion for our mission"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="experience">Relevant Experience *</Label>
                    <Textarea
                      id="experience"
                      value={formData.experience}
                      onChange={(e) => handleInputChange("experience", e.target.value)}
                      placeholder="Describe your experience in tourism, conservation, or related fields"
                      rows={4}
                    />
                  </div>

                  <div>
                    <Label htmlFor="availability">Time Availability *</Label>
                    <Select onValueChange={(value) => handleInputChange("availability", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your availability" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full-time">Full-time volunteer</SelectItem>
                        <SelectItem value="part-time">Part-time volunteer</SelectItem>
                        <SelectItem value="weekends">Weekends only</SelectItem>
                        <SelectItem value="flexible">Flexible schedule</SelectItem>
                        <SelectItem value="events">Events and campaigns only</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Preferred Activities</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mt-2">
                      {[
                        "Community Outreach",
                        "Environmental Education",
                        "Wildlife Conservation",
                        "Tourism Promotion",
                        "Event Organization",
                        "Research & Documentation",
                        "Social Media Management",
                        "Fundraising",
                        "Project Management",
                      ].map((activity) => (
                        <div key={activity} className="flex items-center space-x-2">
                          <Checkbox
                            id={activity}
                            checked={formData.preferredActivities.includes(activity)}
                            onCheckedChange={(checked) =>
                              handleArrayChange("preferredActivities", activity, checked as boolean)
                            }
                          />
                          <Label htmlFor={activity} className="text-sm">
                            {activity}
                          </Label>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="leadershipExperience">Leadership Experience *</Label>
                    <Textarea
                      id="leadershipExperience"
                      value={formData.leadershipExperience}
                      onChange={(e) => handleInputChange("leadershipExperience", e.target.value)}
                      placeholder="Describe any leadership roles or experiences you've had"
                      rows={3}
                    />
                  </div>

                  <div>
                    <Label htmlFor="referenceContacts">References *</Label>
                    <Textarea
                      id="referenceContacts"
                      value={formData.referenceContacts}
                      onChange={(e) => handleInputChange("referenceContacts", e.target.value)}
                      placeholder="Provide contact information for 2-3 references (name, relationship, phone/email)"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </div>
            )}

            {currentStep === 4 && (
              <div>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Users className="h-5 w-5" />
                    Emergency Contact
                  </CardTitle>
                  <CardDescription>Provide emergency contact information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="emergencyContactName">Emergency Contact Name *</Label>
                      <Input
                        id="emergencyContactName"
                        value={formData.emergencyContactName}
                        onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                        placeholder="Full name of emergency contact"
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyContactPhone">Emergency Contact Phone *</Label>
                      <Input
                        id="emergencyContactPhone"
                        value={formData.emergencyContactPhone}
                        onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                        placeholder="+255 XXX XXX XXX"
                      />
                    </div>
                    <div>
                      <Label htmlFor="emergencyContactRelationship">Relationship *</Label>
                      <Select onValueChange={(value) => handleInputChange("emergencyContactRelationship", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select relationship" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="parent">Parent</SelectItem>
                          <SelectItem value="spouse">Spouse</SelectItem>
                          <SelectItem value="sibling">Sibling</SelectItem>
                          <SelectItem value="child">Child</SelectItem>
                          <SelectItem value="friend">Friend</SelectItem>
                          <SelectItem value="colleague">Colleague</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between mt-6 pt-6 border-t">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 1}
                className="flex items-center gap-2 bg-transparent"
              >
                <ArrowLeft className="h-4 w-4" />
                Previous
              </Button>

              {currentStep < totalSteps ? (
                <Button onClick={nextStep} className="flex items-center gap-2 bg-green-600 hover:bg-green-700">
                  Next
                  <ArrowRight className="h-4 w-4" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700"
                >
                  {isSubmitting ? "Submitting..." : "Submit Application"}
                  <CheckCircle className="h-4 w-4" />
                </Button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
