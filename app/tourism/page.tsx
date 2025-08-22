import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, MapPin, Camera, Users, Compass, Star, Clock, DollarSign } from "lucide-react"

export default function TourismPage() {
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
              <Link href="/organization" className="text-gray-600 hover:text-gray-900">
                Organization
              </Link>
              <Link href="/tourism" className="text-gray-900 font-medium border-b-2 border-blue-600 pb-1">
                Tourism
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-gray-900">
                Contact
              </Link>
            </nav>

            <Link href="/book">
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">Book Now</Button>
            </Link>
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
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Afrika Talii Tourism</h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover the authentic beauty of Africa through carefully curated experiences that celebrate culture,
              nature, and conservation while supporting local communities and sustainable development.
            </p>
          </div>
        </div>
      </section>

      {/* Wildlife Showcase */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Experience Africa's Incredible Wildlife</h2>
            <p className="text-lg text-gray-600">
              Witness the majesty of African wildlife in their natural habitats through our conservation-focused tours
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            <div className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/images/wildlife/lioness.jpg"
                alt="African Lions"
                width={300}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Big Cats</h3>
                  <p className="text-sm">Lions & Leopards</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/images/wildlife/zebras.jpg"
                alt="Zebras"
                width={300}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Plains Game</h3>
                  <p className="text-sm">Zebras & Antelopes</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/images/wildlife/rhino.jpg"
                alt="Rhinoceros"
                width={300}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Conservation</h3>
                  <p className="text-sm">Endangered Species</p>
                </div>
              </div>
            </div>

            <div className="group relative overflow-hidden rounded-xl shadow-lg">
              <Image
                src="/images/wildlife/flamingos.jpg"
                alt="Flamingos"
                width={300}
                height={300}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <h3 className="font-semibold">Birdlife</h3>
                  <p className="text-sm">Exotic Species</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Featured Destinations</h2>
            <p className="text-lg text-gray-600">
              Explore Africa's most breathtaking locations with expert guides and authentic experiences
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border border-gray-200 overflow-hidden">
              <div className="relative">
                <Image
                  src="/images/wildlife/leopard.jpg"
                  alt="Serengeti National Park"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded text-sm font-medium">
                  Popular
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Serengeti National Park, Tanzania</CardTitle>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <span className="ml-2 text-gray-600 text-sm">(4.9/5)</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Experience the Great Migration and witness millions of wildebeest, zebras, and gazelles in their
                  natural habitat.
                </p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    7-10 days
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    From $2,500 per person
                  </div>
                </div>
                <Link href="/book">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Book This Tour</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 overflow-hidden">
              <div className="relative">
                <Image
                  src="/images/wildlife/eagle.jpg"
                  alt="Ngorongoro Crater"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-green-600 text-white px-3 py-1 rounded text-sm font-medium">
                  Adventure
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Ngorongoro Crater, Tanzania</CardTitle>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4" />
                  <span className="ml-2 text-gray-600 text-sm">(4.8/5)</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Explore the world's largest intact volcanic caldera, home to an incredible diversity of wildlife
                  including the Big Five.
                </p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    3-5 days
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    From $1,800 per person
                  </div>
                </div>
                <Link href="/book">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Book This Tour</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 overflow-hidden">
              <div className="relative">
                <Image
                  src="/images/wildlife/guinea-fowl.jpg"
                  alt="Tarangire National Park"
                  width={400}
                  height={200}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-4 right-4 bg-purple-600 text-white px-3 py-1 rounded text-sm font-medium">
                  Cultural
                </div>
              </div>
              <CardHeader>
                <CardTitle className="text-lg text-gray-900">Tarangire National Park, Tanzania</CardTitle>
                <div className="flex items-center text-yellow-500">
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4 fill-current" />
                  <Star className="w-4 h-4" />
                  <span className="ml-2 text-gray-600 text-sm">(4.7/5)</span>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Famous for its large elephant herds and iconic baobab trees, offering unique wildlife viewing
                  opportunities.
                </p>
                <div className="space-y-2 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    2-4 days
                  </div>
                  <div className="flex items-center">
                    <DollarSign className="w-4 h-4 mr-2" />
                    From $1,200 per person
                  </div>
                </div>
                <Link href="/book">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Book This Tour</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Tour Packages */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Tour Packages</h2>
            <p className="text-lg text-gray-600">
              Choose from our carefully designed packages or let us create a custom experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border border-gray-200 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Camera className="w-6 h-6 text-blue-600" />
                </div>
                <CardTitle className="text-lg text-gray-900">Safari Adventures</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Experience Africa's incredible wildlife with expert guides and luxury accommodations.
                </p>
                <div className="text-2xl font-bold text-gray-900 mb-4">From $2,500</div>
                <Link href="/book">
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Book Now</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Users className="w-6 h-6 text-green-600" />
                </div>
                <CardTitle className="text-lg text-gray-900">Cultural Immersion</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Live with local communities and experience authentic African traditions.
                </p>
                <div className="text-2xl font-bold text-gray-900 mb-4">From $1,200</div>
                <Link href="/book">
                  <Button className="w-full bg-green-600 hover:bg-green-700 text-white">Book Now</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-purple-600" />
                </div>
                <CardTitle className="text-lg text-gray-900">Heritage Sites</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Explore UNESCO World Heritage sites and ancient historical landmarks.
                </p>
                <div className="text-2xl font-bold text-gray-900 mb-4">From $1,800</div>
                <Link href="/book">
                  <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Book Now</Button>
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-200 text-center">
              <CardHeader>
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Compass className="w-6 h-6 text-orange-600" />
                </div>
                <CardTitle className="text-lg text-gray-900">Adventure Tourism</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Thrilling adventures from mountain climbing to desert expeditions.
                </p>
                <div className="text-2xl font-bold text-gray-900 mb-4">From $2,200</div>
                <Link href="/book">
                  <Button className="w-full bg-orange-600 hover:bg-orange-700 text-white">Book Now</Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">Ready for Your African Adventure?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let us create an unforgettable experience that connects you with the heart of Africa while supporting local
            communities and conservation efforts.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/book">
              <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
                Book Now
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-600 bg-transparent"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
