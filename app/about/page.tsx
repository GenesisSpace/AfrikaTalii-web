import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Eye, Target, Heart } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Enhanced Logo */}
            <div className="flex items-center">
              <div className="relative">
                <img src="/images/afrika-talii-logo.jpg" alt="Afrika Talii Logo" className="w-14 h-14 object-contain" />
              </div>
              <div className="ml-4">
                <h1 className="text-xl font-bold text-gray-900">
                  <span className="text-black">Afrika</span> <span className="text-orange-600">Talii</span>
                </h1>
                <p className="text-sm text-amber-700 font-medium">Tourism & Conservation</p>
              </div>
            </div>

            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-600 hover:text-orange-600 transition-colors">
                Home
              </Link>
              <Link href="/about" className="text-gray-900 font-medium border-b-2 border-orange-500 pb-1">
                About
              </Link>
              <Link href="/organization" className="text-gray-600 hover:text-orange-600 transition-colors">
                Organization
              </Link>
              <Link href="/tourism" className="text-gray-600 hover:text-orange-600 transition-colors">
                Tourism
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-orange-600 transition-colors">
                Contact
              </Link>
            </nav>

            <Button className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white">
              Contact Us
            </Button>
          </div>
        </div>
      </header>

      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-amber-50 to-orange-50 py-4 border-b border-amber-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/" className="inline-flex items-center text-orange-600 hover:text-orange-800 font-medium">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
        </div>
      </div>

      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full mb-6 border border-amber-200">
              <span className="text-orange-800 font-semibold text-sm">About Africa Talii</span>
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              About <span className="text-orange-600">Afrika Talii</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A leading organization dedicated to creating passion for tourism and conservation across African
              communities, fostering sustainable economic, social, cultural and environmental development.
            </p>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full mb-6 border border-amber-200">
                <span className="text-orange-800 font-semibold text-sm">Our Journey</span>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Afrika Talii was born from a vision to become a leading organization in African communities, creating
                  passion for tourism and conservation. Founded by passionate advocates for sustainable development and
                  environmental conservation.
                </p>
                <p>
                  Our journey began with the understanding that tourism and conservation go hand in hand, and that
                  African communities hold the key to preserving our continent's natural and cultural heritage while
                  benefiting economically from sustainable tourism practices.
                </p>
                <p>
                  Today, Afrika Talii stands as a beacon for tourism and conservation awareness, conducting seminars,
                  conferences, research, and community engagement programs that inspire love for our continent's
                  incredible natural and cultural treasures.
                </p>
              </div>
            </div>
            <div>
              <Image
                src="/images/cultural.webp"
                alt="Our Story"
                width={500}
                height={400}
                className="rounded-xl shadow-lg border-4 border-white"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision, Mission, Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full mb-4 border border-amber-200">
              <span className="text-orange-800 font-semibold text-sm">Our Foundation</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Foundation</h2>
            <p className="text-lg text-gray-600">Built on strong principles that guide every decision we make</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-amber-200">
                  <Eye className="w-8 h-8 text-orange-700" />
                </div>
                <CardTitle className="text-xl text-gray-900">Our Vision</CardTitle>
                <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full"></div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To become a leading organization in African communities, creating passion in tourism and conservation
                  in order to ensure sustainable economic, social, cultural and environmental development.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-amber-200">
                  <Target className="w-8 h-8 text-orange-700" />
                </div>
                <CardTitle className="text-xl text-gray-900">Our Mission</CardTitle>
                <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full"></div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  To inspire African communities to love tourism and conservation through conducting seminars, debates,
                  conferences, campaigns, research, projects, exhibitions, and sharing knowledge, skills, innovation,
                  opportunities, and experience about tourism and conservation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-gradient-to-br from-amber-100 to-orange-100 rounded-xl flex items-center justify-center mx-auto mb-4 border-2 border-amber-200">
                  <Heart className="w-8 h-8 text-orange-700" />
                </div>
                <CardTitle className="text-xl text-gray-900">Our Objectives</CardTitle>
                <div className="w-16 h-1 bg-gradient-to-r from-amber-400 to-orange-500 mx-auto rounded-full"></div>
              </CardHeader>
              <CardContent>
                <div className="text-left space-y-3 text-gray-600">
                  <p className="text-sm">
                    <strong>1.</strong> To raise awareness on domestic tourism and encourage African communities to have
                    a culture of visiting different attractions.
                  </p>
                  <p className="text-sm">
                    <strong>2.</strong> To encourage sports tourism, cultural tourism and preservation of cultural
                    attractions in African communities.
                  </p>
                  <p className="text-sm">
                    <strong>3.</strong> To encourage inclusive tourism in African communities to develop talents,
                    innovation and discover socio-economic opportunities related in tourism and conservation.
                  </p>
                  <p className="text-sm">
                    <strong>4.</strong> To raise awareness on environmental conservation in the protected areas through
                    motivating African communities.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Impact Numbers */}
      <section className="py-16 bg-gradient-to-r from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Our Impact</h2>
            <p className="text-xl text-gray-300">Measurable results across our programs</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <div>
              <div className="text-4xl font-bold mb-2 text-amber-400">150+</div>
              <div className="text-gray-300">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-orange-400">50,000+</div>
              <div className="text-gray-300">Lives Impacted</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-amber-400">200+</div>
              <div className="text-gray-300">Schools Built</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2 text-orange-400">1,000+</div>
              <div className="text-gray-300">Leaders Trained</div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-block px-4 py-2 bg-gradient-to-r from-amber-100 to-orange-100 rounded-full mb-4 border border-amber-200">
              <span className="text-orange-800 font-semibold text-sm">Leadership</span>
            </div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Leadership Team</h2>
            <p className="text-lg text-gray-600">Experienced leaders dedicated to Africa's development</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-amber-300">
                  <span className="text-orange-700 font-bold text-xl">AO</span>
                </div>
                <CardTitle className="text-lg text-gray-900">Dr. Amara Okafor</CardTitle>
                <p className="text-orange-600 font-medium">Founder & CEO</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  PhD in International Development, 15+ years experience in community development across Africa.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-amber-300">
                  <span className="text-orange-700 font-bold text-xl">KA</span>
                </div>
                <CardTitle className="text-lg text-gray-900">Kwame Asante</CardTitle>
                <p className="text-orange-600 font-medium">Director of Tourism</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Former tourism minister with 20+ years in African tourism industry and heritage preservation.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200 hover:border-orange-300 transition-all duration-300 text-center">
              <CardHeader>
                <div className="w-24 h-24 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full mx-auto mb-4 flex items-center justify-center border-2 border-amber-300">
                  <span className="text-orange-700 font-bold text-xl">FA</span>
                </div>
                <CardTitle className="text-lg text-gray-900">Fatima Al-Hassan</CardTitle>
                <p className="text-orange-600 font-medium">Director of Programs</p>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-600">
                  Master's in Education Policy, specializing in community-based education and women's empowerment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Join Our <span className="text-orange-600">Mission</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Be part of Africa's transformation story. Whether through our organization or tourism experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/organization">
              <Button
                size="lg"
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white"
              >
                Join Our Organization
              </Button>
            </Link>
            <Link href="/tourism">
              <Button
                size="lg"
                variant="outline"
                className="border-amber-600 text-amber-700 hover:bg-amber-50 bg-transparent"
              >
                Explore Tourism
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
