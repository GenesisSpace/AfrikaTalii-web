import { Card, CardContent } from "@/components/ui/card"
import { Users, MapPin, Heart, Award } from "lucide-react"

export function StatsSection() {
  const stats = [
    {
      icon: Users,
      value: "10,000+",
      label: "Community Members",
      description: "Active participants in our programs",
    },
    {
      icon: MapPin,
      value: "50+",
      label: "Locations",
      description: "Across Tanzania and East Africa",
    },
    {
      icon: Heart,
      value: "$2M+",
      label: "Impact Generated",
      description: "In community development projects",
    },
    {
      icon: Award,
      value: "15+",
      label: "Years Experience",
      description: "Building sustainable communities",
    },
  ]

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center border-none shadow-lg hover:shadow-xl transition-shadow">
              <CardContent className="p-6">
                <stat.icon className="h-12 w-12 text-green-600 mx-auto mb-4" />
                <div className="text-3xl font-bold text-gray-900 mb-2">{stat.value}</div>
                <div className="text-lg font-semibold text-gray-700 mb-1">{stat.label}</div>
                <div className="text-sm text-gray-500">{stat.description}</div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
