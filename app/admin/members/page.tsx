"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Users, Search, Filter, Eye, Check, X, Mail, Phone } from "lucide-react"
import { supabase, type Member } from "@/lib/supabase"
import { useToast } from "@/hooks/use-toast"

export default function AdminMembers() {
  const router = useRouter()
  const { toast } = useToast()
  const [members, setMembers] = useState<Member[]>([])
  const [filteredMembers, setFilteredMembers] = useState<Member[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedMember, setSelectedMember] = useState<Member | null>(null)

  useEffect(() => {
    // Check authentication
    const isAuthenticated = localStorage.getItem("admin_authenticated")
    if (!isAuthenticated) {
      router.push("/admin")
      return
    }

    fetchMembers()
  }, [router])

  useEffect(() => {
    filterMembers()
  }, [members, searchTerm, statusFilter])

  const fetchMembers = async () => {
    try {
      const { data, error } = await supabase.from("members").select("*").order("created_at", { ascending: false })

      if (error) throw error
      setMembers(data || [])
    } catch (error) {
      console.error("Error fetching members:", error)
      toast({
        title: "Error loading members",
        description: "Please try refreshing the page",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const filterMembers = () => {
    let filtered = members

    if (searchTerm) {
      filtered = filtered.filter(
        (member) =>
          member.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          member.email.toLowerCase().includes(searchTerm.toLowerCase()),
      )
    }

    if (statusFilter !== "all") {
      filtered = filtered.filter((member) => member.status === statusFilter)
    }

    setFilteredMembers(filtered)
  }

  const updateMemberStatus = async (memberId: string, newStatus: "approved" | "rejected") => {
    try {
      const { error } = await supabase.from("members").update({ status: newStatus }).eq("id", memberId)

      if (error) throw error

      setMembers((prev) => prev.map((member) => (member.id === memberId ? { ...member, status: newStatus } : member)))

      toast({
        title: `Member ${newStatus}`,
        description: `The application has been ${newStatus}.`,
      })
    } catch (error) {
      console.error("Error updating member status:", error)
      toast({
        title: "Error updating status",
        description: "Please try again",
        variant: "destructive",
      })
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return <Badge variant="secondary">Pending</Badge>
      case "approved":
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>
      case "rejected":
        return <Badge variant="destructive">Rejected</Badge>
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p>Loading members...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Members</h1>
            <p className="text-gray-600">Manage organization membership applications</p>
          </div>
          <div className="flex items-center gap-2">
            <Users className="h-5 w-5 text-gray-500" />
            <span className="text-sm text-gray-600">{filteredMembers.length} members</span>
          </div>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                  <Input
                    placeholder="Search members by name or email..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="w-full md:w-48">
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger>
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="approved">Approved</SelectItem>
                    <SelectItem value="rejected">Rejected</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Members List */}
        <div className="grid gap-4">
          {filteredMembers.map((member) => (
            <Card key={member.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold">{member.full_name}</h3>
                      {getStatusBadge(member.status)}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-600">
                      <div className="flex items-center gap-2">
                        <Mail className="h-4 w-4" />
                        {member.email}
                      </div>
                      <div className="flex items-center gap-2">
                        <Phone className="h-4 w-4" />
                        {member.phone}
                      </div>
                      <div>
                        <strong>Location:</strong> {member.current_location}
                      </div>
                      <div>
                        <strong>Occupation:</strong> {member.occupation}
                      </div>
                      <div>
                        <strong>Applied:</strong> {new Date(member.created_at).toLocaleDateString()}
                      </div>
                      <div>
                        <strong>Languages:</strong> {member.languages?.join(", ") || "None specified"}
                      </div>
                    </div>

                    {member.motivation && (
                      <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm">
                          <strong>Motivation:</strong>
                        </p>
                        <p className="text-sm text-gray-700 mt-1">{member.motivation.substring(0, 200)}...</p>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 ml-4">
                    <Button variant="outline" size="sm" onClick={() => setSelectedMember(member)}>
                      <Eye className="h-4 w-4 mr-1" />
                      View
                    </Button>

                    {member.status === "pending" && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => updateMemberStatus(member.id, "approved")}
                          className="bg-green-600 hover:bg-green-700"
                        >
                          <Check className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => updateMemberStatus(member.id, "rejected")}
                        >
                          <X className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No members found</h3>
              <p className="text-gray-600">
                {searchTerm || statusFilter !== "all"
                  ? "Try adjusting your search or filter criteria."
                  : "No membership applications have been submitted yet."}
              </p>
            </CardContent>
          </Card>
        )}

        {/* Member Detail Modal */}
        {selectedMember && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="w-full max-w-4xl max-h-[90vh] overflow-y-auto">
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle className="flex items-center gap-2">
                      {selectedMember.full_name}
                      {getStatusBadge(selectedMember.status)}
                    </CardTitle>
                    <CardDescription>Member Application Details</CardDescription>
                  </div>
                  <Button variant="outline" onClick={() => setSelectedMember(null)}>
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Personal Information */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Email:</strong> {selectedMember.email}
                    </div>
                    <div>
                      <strong>Phone:</strong> {selectedMember.phone}
                    </div>
                    <div>
                      <strong>Date of Birth:</strong> {selectedMember.date_of_birth}
                    </div>
                    <div>
                      <strong>Nationality:</strong> {selectedMember.nationality}
                    </div>
                    <div>
                      <strong>Location:</strong> {selectedMember.current_location}
                    </div>
                    <div>
                      <strong>Applied:</strong> {new Date(selectedMember.created_at).toLocaleDateString()}
                    </div>
                  </div>
                </div>

                {/* Professional Background */}
                <div>
                  <h3 className="text-lg font-semibold mb-3">Professional Background</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Occupation:</strong> {selectedMember.occupation}
                    </div>
                    <div>
                      <strong>Organization:</strong> {selectedMember.organization || "Not specified"}
                    </div>
                    <div>
                      <strong>Education:</strong> {selectedMember.education_level}
                    </div>
                    <div>
                      <strong>Field of Study:</strong> {selectedMember.field_of_study || "Not specified"}
                    </div>
                    <div>
                      <strong>Languages:</strong> {selectedMember.languages?.join(", ") || "None specified"}
                    </div>
                    <div>
                      <strong>Skills:</strong> {selectedMember.skills?.join(", ") || "None specified"}
                    </div>
                  </div>
                </div>

                {/* Experience & Motivation */}
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">Tourism Experience</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                      {selectedMember.tourism_experience}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Conservation Experience</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">
                      {selectedMember.conservation_experience}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Motivation</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedMember.motivation}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">How They Can Contribute</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedMember.contribution}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold mb-2">Availability</h4>
                    <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedMember.availability}</p>
                  </div>
                  {selectedMember.references && (
                    <div>
                      <h4 className="font-semibold mb-2">References</h4>
                      <p className="text-sm text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedMember.references}</p>
                    </div>
                  )}
                </div>

                {/* Actions */}
                {selectedMember.status === "pending" && (
                  <div className="flex gap-4 pt-4 border-t">
                    <Button
                      onClick={() => {
                        updateMemberStatus(selectedMember.id, "approved")
                        setSelectedMember(null)
                      }}
                      className="bg-green-600 hover:bg-green-700"
                    >
                      <Check className="h-4 w-4 mr-2" />
                      Approve Application
                    </Button>
                    <Button
                      variant="destructive"
                      onClick={() => {
                        updateMemberStatus(selectedMember.id, "rejected")
                        setSelectedMember(null)
                      }}
                    >
                      <X className="h-4 w-4 mr-2" />
                      Reject Application
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </AdminLayout>
  )
}
