"use client"

import { useState, useEffect } from "react"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Save, Edit, Plus, Trash2 } from "lucide-react"

export default function ContentManagement() {
  const [activeTab, setActiveTab] = useState("homepage")
  const [isEditing, setIsEditing] = useState(false)
  const [content, setContent] = useState({
    homepage: {
      heroTitle: "Inspiring African Communities to Love Tourism & Conservation",
      heroSubtitle:
        "Afrika Talii is a leading organization dedicated to creating passion for tourism and conservation across African communities, ensuring sustainable economic, social, cultural and environmental development.",
      aboutTitle: "About Afrika Talii",
      aboutText:
        "Founded with a vision to become a leading organization in African communities, Afrika Talii creates passion for tourism and conservation through seminars, conferences, research, and community engagement programs.",
      stats: {
        members: "25,000+",
        regions: "12+",
        projects: "85+",
        experiences: "500+",
      },
    },
    organization: {
      title: "Afrika Talii Organization",
      subtitle:
        "Inspiring African communities to love tourism and conservation through seminars, conferences, research, and knowledge sharing",
      mission:
        "To inspire African communities to love tourism and conservation through conducting seminars, debates, conferences, campaigns, research, projects, exhibitions, and sharing knowledge, skills, innovation, opportunities, and experience about tourism and conservation.",
      programs: [
        {
          name: "Domestic Tourism Awareness",
          description:
            "Raising awareness and encouraging African communities to develop a culture of visiting different attractions.",
        },
        {
          name: "Cultural & Sports Tourism",
          description:
            "Encouraging sports tourism, cultural tourism and preservation of cultural attractions in African communities.",
        },
        {
          name: "Inclusive Tourism Development",
          description:
            "Encouraging inclusive tourism to develop talents, innovation and discover socio-economic opportunities.",
        },
        {
          name: "Environmental Conservation",
          description:
            "Raising awareness on environmental conservation in protected areas through community motivation.",
        },
      ],
    },
    tourism: {
      title: "Afrika Talii Tourism",
      subtitle: "Discover the authentic beauty of Africa through carefully curated experiences",
      description:
        "Experience authentic African culture, breathtaking landscapes, and unforgettable adventures while supporting local communities and conservation efforts.",
      packages: [
        {
          name: "Safari Adventures",
          price: "From $2,500",
          description: "Experience Africa's incredible wildlife with expert guides and luxury accommodations.",
        },
        {
          name: "Cultural Immersion",
          price: "From $1,200",
          description: "Live with local communities and experience authentic African traditions.",
        },
        {
          name: "Heritage Sites",
          price: "From $1,800",
          description: "Explore UNESCO World Heritage sites and ancient historical landmarks.",
        },
      ],
    },
    about: {
      title: "About Afrika Talii",
      subtitle: "A leading organization creating passion for tourism and conservation across African communities",
      story:
        "Afrika Talii was born from a vision to become a leading organization in African communities, creating passion for tourism and conservation. Founded by passionate advocates for sustainable development and environmental conservation.",
      vision:
        "To become a leading organization in African communities, creating passion in tourism and conservation in order to ensure sustainable economic, social, cultural and environmental development.",
      mission:
        "To inspire African communities to love tourism and conservation through conducting seminars, debates, conferences, campaigns, research, projects, exhibitions, and sharing knowledge, skills, innovation, opportunities, and experience about tourism and conservation.",
      values:
        "Our objectives include: 1) Raising awareness on domestic tourism and encouraging African communities to visit different attractions, 2) Encouraging sports tourism, cultural tourism and preservation of cultural attractions, 3) Promoting inclusive tourism to develop talents and discover opportunities, 4) Raising awareness on environmental conservation in protected areas.",
    },
  })

  const [testimonials, setTestimonials] = useState([
    {
      id: 1,
      name: "Amara Okafor",
      role: "Community Leader, Mwanza",
      content:
        "Africa Talii's programs have transformed our community in Mwanza. The educational initiatives have made a real difference for our children.",
      rating: 5,
    },
    {
      id: 2,
      name: "David Thompson",
      role: "Tourist from UK",
      content:
        "The cultural tour to Tanzania was incredible. Authentic experiences with knowledgeable guides made our trip unforgettable.",
      rating: 5,
    },
    {
      id: 3,
      name: "Fatima Al-Hassan",
      role: "Program Coordinator, Dodoma",
      content:
        "Working with Africa Talii in Tanzania has been inspiring. Their commitment to sustainable development is unmatched.",
      rating: 5,
    },
  ])

  const [newTestimonial, setNewTestimonial] = useState({
    name: "",
    role: "",
    content: "",
    rating: 5,
  })

  useEffect(() => {
    const isAuth = localStorage.getItem("adminAuth")
    if (!isAuth) {
      window.location.href = "/admin"
    }
  }, [])

  const handleSave = () => {
    // In a real app, this would save to a database
    localStorage.setItem("websiteContent", JSON.stringify(content))
    localStorage.setItem("testimonials", JSON.stringify(testimonials))
    setIsEditing(false)
    alert("Content saved successfully!")
  }

  const handleContentChange = (section: string, field: string, value: string) => {
    setContent((prev) => ({
      ...prev,
      [section]: {
        ...prev[section as keyof typeof prev],
        [field]: value,
      },
    }))
  }

  const handleStatsChange = (stat: string, value: string) => {
    setContent((prev) => ({
      ...prev,
      homepage: {
        ...prev.homepage,
        stats: {
          ...prev.homepage.stats,
          [stat]: value,
        },
      },
    }))
  }

  const addTestimonial = () => {
    if (newTestimonial.name && newTestimonial.content) {
      setTestimonials((prev) => [
        ...prev,
        {
          ...newTestimonial,
          id: Date.now(),
        },
      ])
      setNewTestimonial({ name: "", role: "", content: "", rating: 5 })
    }
  }

  const deleteTestimonial = (id: number) => {
    setTestimonials((prev) => prev.filter((t) => t.id !== id))
  }

  const tabs = [
    { id: "homepage", name: "Homepage" },
    { id: "organization", name: "Organization" },
    { id: "tourism", name: "Tourism" },
    { id: "about", name: "About" },
    { id: "testimonials", name: "Testimonials" },
  ]

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Content Management</h1>
            <p className="text-gray-600">Manage website content and information</p>
          </div>
          <div className="flex space-x-2">
            <Button
              onClick={() => setIsEditing(!isEditing)}
              variant="outline"
              className="border-orange-600 text-orange-700 hover:bg-orange-50"
            >
              <Edit className="w-4 h-4 mr-2" />
              {isEditing ? "Cancel" : "Edit"}
            </Button>
            {isEditing && (
              <Button
                onClick={handleSave}
                className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white"
              >
                <Save className="w-4 h-4 mr-2" />
                Save Changes
              </Button>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-orange-500 text-orange-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                {tab.name}
              </button>
            ))}
          </nav>
        </div>

        {/* Homepage Content */}
        {activeTab === "homepage" && (
          <div className="space-y-6">
            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>Hero Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Title</label>
                  {isEditing ? (
                    <textarea
                      value={content.homepage.heroTitle}
                      onChange={(e) => handleContentChange("homepage", "heroTitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={2}
                    />
                  ) : (
                    <p className="text-gray-900">{content.homepage.heroTitle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Hero Subtitle</label>
                  {isEditing ? (
                    <textarea
                      value={content.homepage.heroSubtitle}
                      onChange={(e) => handleContentChange("homepage", "heroSubtitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.homepage.heroSubtitle}</p>
                  )}
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-4 gap-4">
                  {Object.entries(content.homepage.stats).map(([key, value]) => (
                    <div key={key}>
                      <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                        {key === "members" ? "Tanzanians Impacted" : key}
                      </label>
                      {isEditing ? (
                        <input
                          type="text"
                          value={value}
                          onChange={(e) => handleStatsChange(key, e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        />
                      ) : (
                        <p className="text-2xl font-bold text-orange-600">{value}</p>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>About Section</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About Title</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={content.homepage.aboutTitle}
                      onChange={(e) => handleContentChange("homepage", "aboutTitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  ) : (
                    <p className="text-xl font-bold text-gray-900">{content.homepage.aboutTitle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">About Text</label>
                  {isEditing ? (
                    <textarea
                      value={content.homepage.aboutText}
                      onChange={(e) => handleContentChange("homepage", "aboutText", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={4}
                    />
                  ) : (
                    <p className="text-gray-600">{content.homepage.aboutText}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Organization Content */}
        {activeTab === "organization" && (
          <div className="space-y-6">
            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>Organization Page</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={content.organization.title}
                      onChange={(e) => handleContentChange("organization", "title", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  ) : (
                    <p className="text-xl font-bold text-gray-900">{content.organization.title}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  {isEditing ? (
                    <textarea
                      value={content.organization.subtitle}
                      onChange={(e) => handleContentChange("organization", "subtitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={2}
                    />
                  ) : (
                    <p className="text-gray-600">{content.organization.subtitle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mission Statement</label>
                  {isEditing ? (
                    <textarea
                      value={content.organization.mission}
                      onChange={(e) => handleContentChange("organization", "mission", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.organization.mission}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Tourism Content */}
        {activeTab === "tourism" && (
          <div className="space-y-6">
            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>Tourism Page</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={content.tourism.title}
                      onChange={(e) => handleContentChange("tourism", "title", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  ) : (
                    <p className="text-xl font-bold text-gray-900">{content.tourism.title}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  {isEditing ? (
                    <textarea
                      value={content.tourism.subtitle}
                      onChange={(e) => handleContentChange("tourism", "subtitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={2}
                    />
                  ) : (
                    <p className="text-gray-600">{content.tourism.subtitle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                  {isEditing ? (
                    <textarea
                      value={content.tourism.description}
                      onChange={(e) => handleContentChange("tourism", "description", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.tourism.description}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* About Content */}
        {activeTab === "about" && (
          <div className="space-y-6">
            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle>About Page</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
                  {isEditing ? (
                    <input
                      type="text"
                      value={content.about.title}
                      onChange={(e) => handleContentChange("about", "title", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                    />
                  ) : (
                    <p className="text-xl font-bold text-gray-900">{content.about.title}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  {isEditing ? (
                    <textarea
                      value={content.about.subtitle}
                      onChange={(e) => handleContentChange("about", "subtitle", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={2}
                    />
                  ) : (
                    <p className="text-gray-600">{content.about.subtitle}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Our Story</label>
                  {isEditing ? (
                    <textarea
                      value={content.about.story}
                      onChange={(e) => handleContentChange("about", "story", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={4}
                    />
                  ) : (
                    <p className="text-gray-600">{content.about.story}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vision</label>
                  {isEditing ? (
                    <textarea
                      value={content.about.vision}
                      onChange={(e) => handleContentChange("about", "vision", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.about.vision}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Mission</label>
                  {isEditing ? (
                    <textarea
                      value={content.about.mission}
                      onChange={(e) => handleContentChange("about", "mission", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.about.mission}</p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Values</label>
                  {isEditing ? (
                    <textarea
                      value={content.about.values}
                      onChange={(e) => handleContentChange("about", "values", e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      rows={3}
                    />
                  ) : (
                    <p className="text-gray-600">{content.about.values}</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Testimonials */}
        {activeTab === "testimonials" && (
          <div className="space-y-6">
            <Card className="border-2 border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  Testimonials
                  <Button
                    onClick={() => setIsEditing(!isEditing)}
                    variant="outline"
                    className="border-orange-600 text-orange-700 hover:bg-orange-50"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add New
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing && (
                  <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-4">Add New Testimonial</h3>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <input
                        type="text"
                        placeholder="Name"
                        value={newTestimonial.name}
                        onChange={(e) => setNewTestimonial((prev) => ({ ...prev, name: e.target.value }))}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                      <input
                        type="text"
                        placeholder="Role/Title"
                        value={newTestimonial.role}
                        onChange={(e) => setNewTestimonial((prev) => ({ ...prev, role: e.target.value }))}
                        className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                      />
                    </div>
                    <textarea
                      placeholder="Testimonial content"
                      value={newTestimonial.content}
                      onChange={(e) => setNewTestimonial((prev) => ({ ...prev, content: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 mb-4"
                      rows={3}
                    />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <label className="text-sm font-medium text-gray-700">Rating:</label>
                        <select
                          value={newTestimonial.rating}
                          onChange={(e) =>
                            setNewTestimonial((prev) => ({ ...prev, rating: Number.parseInt(e.target.value) }))
                          }
                          className="px-2 py-1 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                          {[1, 2, 3, 4, 5].map((rating) => (
                            <option key={rating} value={rating}>
                              {rating} Star{rating > 1 ? "s" : ""}
                            </option>
                          ))}
                        </select>
                      </div>
                      <Button
                        onClick={addTestimonial}
                        className="bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white"
                      >
                        Add Testimonial
                      </Button>
                    </div>
                  </div>
                )}

                <div className="space-y-4">
                  {testimonials.map((testimonial) => (
                    <div key={testimonial.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center mb-2">
                            <div className="flex text-amber-400 mr-2">{"★".repeat(testimonial.rating)}</div>
                            <span className="text-sm text-gray-500">({testimonial.rating}/5)</span>
                          </div>
                          <p className="text-gray-600 mb-3 italic">"{testimonial.content}"</p>
                          <div className="flex items-center">
                            <div className="w-8 h-8 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full mr-3 flex items-center justify-center">
                              <span className="text-orange-700 font-bold text-xs">
                                {testimonial.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("")}
                              </span>
                            </div>
                            <div>
                              <div className="font-medium text-gray-900">{testimonial.name}</div>
                              <div className="text-sm text-gray-600">{testimonial.role}</div>
                            </div>
                          </div>
                        </div>
                        {isEditing && (
                          <Button
                            onClick={() => deleteTestimonial(testimonial.id)}
                            variant="outline"
                            size="sm"
                            className="border-red-300 text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
