"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Plus, Search, MapPin, Calendar, Users, DollarSign, Edit, Trash2 } from "lucide-react"

interface Project {
  id: string
  name: string
  description: string
  location: string
  status: "planning" | "active" | "completed" | "on-hold"
  budget: number
  startDate: string
  endDate?: string
  participants: number
  category: "conservation" | "tourism" | "education" | "community"
}

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "1",
      name: "Kilimanjaro Conservation Initiative",
      description:
        "Community-based conservation program focusing on wildlife protection and sustainable tourism around Mount Kilimanjaro.",
      location: "Kilimanjaro National Park, Tanzania",
      status: "active",
      budget: 50000,
      startDate: "2024-01-15",
      endDate: "2024-12-31",
      participants: 150,
      category: "conservation",
    },
    {
      id: "2",
      name: "Maasai Cultural Tourism Program",
      description:
        "Authentic cultural experiences that benefit local Maasai communities while preserving traditional practices.",
      location: "Ngorongoro Conservation Area",
      status: "active",
      budget: 30000,
      startDate: "2024-03-01",
      participants: 85,
      category: "tourism",
    },
    {
      id: "3",
      name: "Youth Environmental Education",
      description: "Educational workshops and field trips for young people to learn about environmental conservation.",
      location: "Dar es Salaam, Tanzania",
      status: "planning",
      budget: 15000,
      startDate: "2024-09-01",
      participants: 200,
      category: "education",
    },
    {
      id: "4",
      name: "Sustainable Agriculture Training",
      description:
        "Training local farmers in sustainable agriculture practices to improve food security and environmental health.",
      location: "Arusha Region, Tanzania",
      status: "completed",
      budget: 25000,
      startDate: "2023-06-01",
      endDate: "2024-05-31",
      participants: 120,
      category: "community",
    },
  ])

  const [searchTerm, setSearchTerm] = useState("")
  const [selectedStatus, setSelectedStatus] = useState<string>("all")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [showAddForm, setShowAddForm] = useState(false)
  const [userInfo, setUserInfo] = useState<{ username: string; role: string } | null>(null)
  const router = useRouter()

  useEffect(() => {
    // Check authentication
    const adminAuth = localStorage.getItem("admin_auth")
    if (!adminAuth) {
      router.push("/admin")
      return
    }

    try {
      const auth = JSON.parse(adminAuth)
      if (auth.expires <= Date.now()) {
        localStorage.removeItem("admin_auth")
        router.push("/admin")
        return
      }
      setUserInfo({ username: auth.username, role: auth.role })
    } catch (e) {
      localStorage.removeItem("admin_auth")
      router.push("/admin")
    }
  }, [router])

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.location.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = selectedStatus === "all" || project.status === selectedStatus
    const matchesCategory = selectedCategory === "all" || project.category === selectedCategory

    return matchesSearch && matchesStatus && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "planning":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "on-hold":
        return "bg-yellow-100 text-yellow-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "conservation":
        return "bg-green-100 text-green-800"
      case "tourism":
        return "bg-blue-100 text-blue-800"
      case "education":
        return "bg-purple-100 text-purple-800"
      case "community":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  if (!userInfo) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Projects</h1>
            <p className="text-gray-600">Manage organization projects and initiatives</p>
          </div>
          <Button onClick={() => setShowAddForm(true)} className="flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Project
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Projects</p>
                  <p className="text-2xl font-bold text-gray-900">{projects.length}</p>
                </div>
                <MapPin className="h-8 w-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Active Projects</p>
                  <p className="text-2xl font-bold text-green-600">
                    {projects.filter((p) => p.status === "active").length}
                  </p>
                </div>
                <Calendar className="h-8 w-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Participants</p>
                  <p className="text-2xl font-bold text-purple-600">
                    {projects.reduce((sum, p) => sum + p.participants, 0)}
                  </p>
                </div>
                <Users className="h-8 w-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Budget</p>
                  <p className="text-2xl font-bold text-orange-600">
                    ${projects.reduce((sum, p) => sum + p.budget, 0).toLocaleString()}
                  </p>
                </div>
                <DollarSign className="h-8 w-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search projects..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Status</option>
                <option value="planning">Planning</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="on-hold">On Hold</option>
              </select>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="all">All Categories</option>
                <option value="conservation">Conservation</option>
                <option value="tourism">Tourism</option>
                <option value="education">Education</option>
                <option value="community">Community</option>
              </select>
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <CardTitle className="text-lg">{project.name}</CardTitle>
                    <CardDescription className="mt-2">{project.description}</CardDescription>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button variant="ghost" size="sm">
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin className="h-4 w-4" />
                    {project.location}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <Badge className={getStatusColor(project.status)}>
                      {project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                    </Badge>
                    <Badge className={getCategoryColor(project.category)}>
                      {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-600">Budget</p>
                      <p className="font-semibold">${project.budget.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Participants</p>
                      <p className="font-semibold">{project.participants}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">Start Date</p>
                      <p className="font-semibold">{new Date(project.startDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-gray-600">End Date</p>
                      <p className="font-semibold">
                        {project.endDate ? new Date(project.endDate).toLocaleDateString() : "Ongoing"}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No projects found</h3>
              <p className="text-gray-600 mb-4">No projects match your current filters.</p>
              <Button
                onClick={() => {
                  setSearchTerm("")
                  setSelectedStatus("all")
                  setSelectedCategory("all")
                }}
              >
                Clear Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
