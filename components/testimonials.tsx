import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"

export function Testimonials() {
  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Wildlife Photographer",
      content:
        "Afrika Talii provided an incredible safari experience. Their commitment to conservation and community development is truly inspiring.",
      rating: 5,
      image: "/images/testimonial-1.jpg",
    },
    {
      name: "Michael Chen",
      role: "Environmental Scientist",
      content:
        "Working with Afrika Talii on conservation projects has been rewarding. They understand the balance between tourism and environmental protection.",
      rating: 5,
      image: "/images/testimonial-2.jpg",
    },
    {
      name: "Amara Okafor",
      role: "Community Leader",
      content:
        "Afrika Talii has made a real difference in our community. Their sustainable development programs have created lasting positive change.",
      rating: 5,
      image: "/images/testimonial-3.jpg",
    },
  ]

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What People Say</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our community members, partners, and visitors about their experiences with Afrika Talii
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Card key={index} className="hover:shadow-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-gray-300 rounded-full mr-4 flex items-center justify-center">
                    <span className="text-gray-600 font-semibold">
                      {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900">{testimonial.name}</div>
                    <div className="text-sm text-gray-500">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
