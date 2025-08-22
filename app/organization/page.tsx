"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Users, Target, Globe, Heart, Award, Handshake, TreePine } from "lucide-react"

export default function OrganizationPage() {
  const [activeTab, setActiveTab] = useState("overview")

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <img src="/images/afrika-talii-logo.jpg" alt="Afrika Talii" className="w-12 h-12 object-contain mr-3" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">Afrika Talii</h1>
                <p className="text-sm text-gray-600">Tourism & Conservation</p>
              </div>
            </div>

            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-gray-900">
                Home
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-gray-900">
                About
              </Link>
              <Link href="/organization" className="text-gray-900 font-medium border-b-2 border-blue-600 pb-1">
                Organization
              </Link>
              <Link href="/tourism" className="text-gray-600 hover:text-gray-900">
                Tourism
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900">
                Contact
              </Link>
            </nav>

            <Button className="bg-blue-600 hover:bg-blue-700 text-white">Get Started</Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-800">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Afrika Talii Organization</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Inspiring African communities to love tourism and conservation through seminars, conferences, research,
              and knowledge sharing
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Image
                src="/images/organization/team-group-1.jpg"
                alt="Afrika Talii Team"
                width={600}
                height={400}
                className="rounded-xl shadow-lg border-4 border-white"
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-gray-600 mb-6">
                To inspire African communities to love tourism and conservation through conducting seminars, debates,
                conferences, campaigns, research, projects, exhibitions, and sharing knowledge, skills, innovation,
                opportunities, and experience about tourism and conservation.
              </p>
              <div className="flex space-x-4">
                <Link href="/join-organization">
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">Join Us</Button>
                </Link>
                <Link href="/donate">
                  <Button variant="outline" className="border-blue-600 text-blue-700 hover:bg-blue-50 bg-transparent">
                    Donate Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Navigation Tabs */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {[
              { id: "overview", name: "Overview", icon: Globe },
              { id: "programs", name: "Programs", icon: Target },
              { id: "partnerships", name: "Partnerships", icon: Handshake },
              { id: "team", name: "Our Team", icon: Users },
              { id: "impact", name: "Impact", icon: Award },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-lg whitespace-nowrap ${
                  activeTab === tab.id
                    ? "bg-blue-600 text-white"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Overview Tab */}
          {activeTab === "overview" && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Vision & Values</h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  To become a leading organization in African communities, creating passion in tourism and conservation
                  in order to ensure sustainable economic, social, cultural and environmental development.
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <TreePine className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Conservation</h3>
                    <p className="text-gray-600 text-sm">Protecting Africa's natural heritage for future generations</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Globe className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Tourism</h3>
                    <p className="text-gray-600 text-sm">Promoting sustainable tourism across African communities</p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Users className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Community</h3>
                    <p className="text-gray-600 text-sm">
                      Empowering local communities through education and engagement
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Award className="w-8 h-8 text-orange-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">Excellence</h3>
                    <p className="text-gray-600 text-sm">Striving for excellence in all our initiatives and programs</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Programs Tab */}
          {activeTab === "programs" && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Core Programs</h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  We focus on four key objectives to achieve our mission of inspiring African communities
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                        <Globe className="w-4 h-4 text-blue-600" />
                      </div>
                      Domestic Tourism Awareness
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Raising awareness and encouraging African communities to develop a culture of visiting different
                      attractions within their own countries and continent.
                    </p>
                    <Image
                      src="/images/wildlife/zebras.jpg"
                      alt="Domestic Tourism"
                      width={400}
                      height={250}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3">
                        <Heart className="w-4 h-4 text-green-600" />
                      </div>
                      Cultural & Sports Tourism
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Encouraging sports tourism, cultural tourism and preservation of cultural attractions in African
                      communities.
                    </p>
                    <Image
                      src="/images/cultural.webp"
                      alt="Cultural Tourism"
                      width={400}
                      height={250}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-3">
                        <Users className="w-4 h-4 text-purple-600" />
                      </div>
                      Inclusive Tourism Development
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Encouraging inclusive tourism to develop talents, innovation and discover socio-economic
                      opportunities for all community members.
                    </p>
                    <Image
                      src="/images/organization/team-group-2.jpg"
                      alt="Inclusive Tourism"
                      width={400}
                      height={250}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center mr-3">
                        <TreePine className="w-4 h-4 text-orange-600" />
                      </div>
                      Environmental Conservation
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Raising awareness on environmental conservation in protected areas through community motivation
                      and education programs.
                    </p>
                    <Image
                      src="/images/wildlife/rhino.jpg"
                      alt="Environmental Conservation"
                      width={400}
                      height={250}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Partnerships Tab */}
          {activeTab === "partnerships" && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Partnerships</h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  Building strong partnerships to amplify our impact across Africa and beyond
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>United Nations Partnership</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Collaborating with UN Tanzania on Sustainable Development Goals, youth engagement, and
                      environmental initiatives.
                    </p>
                    <Image
                      src="/images/organization/un-partnership-1.jpg"
                      alt="UN Partnership"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>International Business Forums</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Active participation in Tanzania-India Business Forum and other international trade and investment
                      promotion events.
                    </p>
                    <Image
                      src="/images/organization/business-forum-group.jpg"
                      alt="Business Forums"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>Climate Action Networks</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Participating in climate summits and environmental forums to address intergenerational climate
                      change challenges.
                    </p>
                    <Image
                      src="/images/organization/climate-summit-2.jpg"
                      alt="Climate Action"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>Technology & Innovation</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Engaging with technology partners and innovation platforms to modernize our operations and expand
                      our reach.
                    </p>
                    <Image
                      src="/images/organization/tech-conference.jpg"
                      alt="Technology Partnership"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Team Tab */}
          {activeTab === "team" && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Team</h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  Meet the passionate individuals driving change across African communities
                </p>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="border-2 border-amber-200">
                  <CardContent className="p-6">
                    <Image
                      src="/images/organization/professional-meeting-1.jpg"
                      alt="Leadership Team"
                      width={500}
                      height={300}
                      className="rounded-lg w-full mb-4"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Leadership Team</h3>
                    <p className="text-gray-600">
                      Our experienced leadership team brings together expertise in tourism, conservation, community
                      development, and international relations.
                    </p>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardContent className="p-6">
                    <Image
                      src="/images/organization/professional-meeting-2.jpg"
                      alt="Program Coordinators"
                      width={500}
                      height={300}
                      className="rounded-lg w-full mb-4"
                    />
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">Program Coordinators</h3>
                    <p className="text-gray-600">
                      Dedicated program coordinators who work directly with communities to implement our initiatives and
                      measure impact.
                    </p>
                  </CardContent>
                </Card>
              </div>

              <Card className="border-2 border-amber-200">
                <CardContent className="p-6">
                  <Image
                    src="/images/organization/team-group-1.jpg"
                    alt="Full Team"
                    width={800}
                    height={400}
                    className="rounded-lg w-full mb-4"
                  />
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Our Growing Team</h3>
                  <p className="text-gray-600">
                    Afrika Talii is proud to have a diverse, passionate team of professionals, volunteers, and community
                    advocates working together to achieve our mission. Our team includes experts in tourism development,
                    environmental conservation, community engagement, research, and international partnerships.
                  </p>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Impact Tab */}
          {activeTab === "impact" && (
            <div className="space-y-12">
              <div className="text-center">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Impact</h2>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  Measuring our success through community engagement and sustainable development
                </p>
              </div>

              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="text-3xl font-bold text-blue-600 mb-2">25,000+</div>
                    <div className="text-gray-600">Tanzanians Impacted</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="text-3xl font-bold text-green-600 mb-2">12+</div>
                    <div className="text-gray-600">Regions Reached</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="text-3xl font-bold text-purple-600 mb-2">85+</div>
                    <div className="text-gray-600">Projects Completed</div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200 text-center">
                  <CardContent className="pt-8">
                    <div className="text-3xl font-bold text-orange-600 mb-2">500+</div>
                    <div className="text-gray-600">Tourism Experiences</div>
                  </CardContent>
                </Card>
              </div>

              <div className="grid lg:grid-cols-2 gap-8">
                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>Professional Recognition</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Our work has been recognized at international forums, including participation in UN initiatives,
                      business forums, and climate summits.
                    </p>
                    <Image
                      src="/images/organization/networking-event.jpg"
                      alt="Professional Recognition"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>

                <Card className="border-2 border-amber-200">
                  <CardHeader>
                    <CardTitle>Community Engagement</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 mb-4">
                      Through our programs, we've successfully engaged thousands of community members in tourism and
                      conservation activities across Tanzania.
                    </p>
                    <Image
                      src="/images/organization/investment-forum-1.jpg"
                      alt="Community Engagement"
                      width={400}
                      height={300}
                      className="rounded-lg w-full"
                    />
                  </CardContent>
                </Card>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Mission</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Be part of the movement to inspire African communities to love tourism and conservation. Together, we can
            create sustainable development and preserve Africa's natural heritage.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/join-organization">
              <Button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 text-lg">Become a Member</Button>
            </Link>
            <Link href="/donate">
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 text-lg bg-transparent"
              >
                Support Our Work
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
