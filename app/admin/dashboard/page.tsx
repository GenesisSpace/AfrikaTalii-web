"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { supabase } from "@/lib/supabase"
import {
  Users,
  DollarSign,
  Calendar,
  MessageSquare,
  TrendingUp,
  Clock,
  ArrowUpRight,
  Activity,
  Globe,
  Database,
  Mail,
  CheckCircle,
  UserPlus,
  MapPin,
} from "lucide-react"
import Link from "next/link"

interface ActivityItem {
  id: string
  type: string
  description: string
  timestamp: string
  status?: string
}

interface DashboardStats {
  totalMembers: number
  pendingMembers: number
  approvedMembers: number
  totalDonations: number
  donationAmount: number
  totalBookings: number
  pendingBookings: number
  unreadMessages: number
  recentActivity: ActivityItem[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalMembers: 0,
    pendingMembers: 0,
    approvedMembers: 0,
    totalDonations: 0,
    donationAmount: 0,
    totalBookings: 0,
    pendingBookings: 0,
    unreadMessages: 0,
    recentActivity: [],
  })
  const [loading, setLoading] = useState(true)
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
      return
    }

    fetchDashboardData()
  }, [router])

  const fetchDashboardData = async () => {
    try {
      // Fetch members stats
      const { data: members } = await supabase.from("organization_members").select("status, created_at, full_name")

      const totalMembers = members?.length || 0
      const pendingMembers = members?.filter((m) => m.status === "pending").length || 0
      const approvedMembers = members?.filter((m) => m.status === "approved").length || 0

      // Fetch donations stats
      const { data: donations } = await supabase.from("donations").select("amount, created_at, donor_name")

      const totalDonations = donations?.length || 0
      const donationAmount = donations?.reduce((sum, d) => sum + d.amount, 0) || 0

      // Fetch bookings stats
      const { data: bookings } = await supabase.from("bookings").select("status, created_at, full_name")

      const totalBookings = bookings?.length || 0
      const pendingBookings = bookings?.filter((b) => b.status === "pending").length || 0

      // Fetch messages stats
      const { data: messages } = await supabase.from("contact_messages").select("status, created_at, name, subject")

      const unreadMessages = messages?.filter((m) => m.status === "new").length || 0

      // Create recent activity with proper typing
      const recentActivity: ActivityItem[] = []

      // Add recent members
      if (members) {
        members
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 3)
          .forEach((member) => {
            recentActivity.push({
              id: `member-${member.full_name}`,
              type: "member",
              description: `New membership application from ${member.full_name}`,
              timestamp: member.created_at,
              status: member.status,
            })
          })
      }

      // Add recent donations
      if (donations) {
        donations
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 2)
          .forEach((donation) => {
            recentActivity.push({
              id: `donation-${donation.donor_name}`,
              type: "donation",
              description: `New donation of $${donation.amount} from ${donation.donor_name}`,
              timestamp: donation.created_at,
            })
          })
      }

      // Add recent bookings
      if (bookings) {
        bookings
          .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
          .slice(0, 2)
          .forEach((booking) => {
            recentActivity.push({
              id: `booking-${booking.full_name}`,
              type: "booking",
              description: `New tour booking from ${booking.full_name}`,
              timestamp: booking.created_at,
              status: booking.status,
            })
          })
      }

      // Sort by timestamp and limit
      recentActivity.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())

      setStats({
        totalMembers,
        pendingMembers,
        approvedMembers,
        totalDonations,
        donationAmount,
        totalBookings,
        pendingBookings,
        unreadMessages,
        recentActivity: recentActivity.slice(0, 6),
      })
    } catch (error) {
      console.error("Error fetching dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </AdminLayout>
    )
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Welcome back, {userInfo?.username}</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="secondary" className="text-sm px-3 py-1">
              {userInfo?.role === "super_admin" ? "Super Admin" : "Admin"}
            </Badge>
            <Link href="/" target="_blank">
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <Globe className="h-4 w-4" />
                View Website
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link href="/admin/members">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Total Members</CardTitle>
                <Users className="h-5 w-5 text-blue-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-blue-600">{stats.totalMembers}</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-600">{stats.pendingMembers} pending</p>
                  <ArrowUpRight className="h-4 w-4 text-blue-500" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-green-500">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
              <DollarSign className="h-5 w-5 text-green-500" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">${stats.donationAmount.toLocaleString()}</div>
              <div className="flex items-center justify-between mt-2">
                <p className="text-xs text-gray-600">{stats.totalDonations} donations</p>
                <TrendingUp className="h-4 w-4 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Link href="/admin/tourism">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-purple-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Tour Bookings</CardTitle>
                <Calendar className="h-5 w-5 text-purple-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-purple-600">{stats.totalBookings}</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-600">{stats.pendingBookings} pending</p>
                  <ArrowUpRight className="h-4 w-4 text-purple-500" />
                </div>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/messages">
            <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-orange-500">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Messages</CardTitle>
                <MessageSquare className="h-5 w-5 text-orange-500" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-orange-600">{stats.unreadMessages}</div>
                <div className="flex items-center justify-between mt-2">
                  <p className="text-xs text-gray-600">Unread messages</p>
                  <ArrowUpRight className="h-4 w-4 text-orange-500" />
                </div>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Link href="/admin/members">
                <Button className="h-20 w-full flex flex-col items-center justify-center space-y-2 bg-blue-600 hover:bg-blue-700">
                  <UserPlus className="h-6 w-6" />
                  <span className="text-sm">Manage Members</span>
                </Button>
              </Link>
              <Link href="/admin/content">
                <Button
                  variant="outline"
                  className="h-20 w-full flex flex-col items-center justify-center space-y-2 border-green-200 hover:bg-green-50 bg-transparent"
                >
                  <TrendingUp className="h-6 w-6 text-green-600" />
                  <span className="text-sm text-green-700">Edit Content</span>
                </Button>
              </Link>
              <Link href="/admin/tourism">
                <Button
                  variant="outline"
                  className="h-20 w-full flex flex-col items-center justify-center space-y-2 border-purple-200 hover:bg-purple-50 bg-transparent"
                >
                  <Calendar className="h-6 w-6 text-purple-600" />
                  <span className="text-sm text-purple-700">Tour Bookings</span>
                </Button>
              </Link>
              <Link href="/admin/projects">
                <Button
                  variant="outline"
                  className="h-20 w-full flex flex-col items-center justify-center space-y-2 border-orange-200 hover:bg-orange-50 bg-transparent"
                >
                  <MapPin className="h-6 w-6 text-orange-600" />
                  <span className="text-sm text-orange-700">Manage Projects</span>
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity & System Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                Recent Activity
              </CardTitle>
              <CardDescription>Latest updates and submissions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.recentActivity.length > 0 ? (
                  stats.recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-start space-x-4 p-3 bg-gray-50 rounded-lg">
                      <div className="flex-shrink-0 mt-1">
                        {activity.type === "member" && <Users className="h-4 w-4 text-blue-500" />}
                        {activity.type === "donation" && <DollarSign className="h-4 w-4 text-green-500" />}
                        {activity.type === "booking" && <Calendar className="h-4 w-4 text-purple-500" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900">{activity.description}</p>
                        <div className="flex items-center justify-between mt-1">
                          <p className="text-xs text-gray-500">{new Date(activity.timestamp).toLocaleDateString()}</p>
                          {activity.status && (
                            <Badge
                              variant={activity.status === "pending" ? "secondary" : "default"}
                              className="text-xs"
                            >
                              {activity.status}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-500 text-center py-8">No recent activity</p>
                )}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-green-500" />
                System Status
              </CardTitle>
              <CardDescription>Current system health and statistics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Database className="h-5 w-5 text-green-600" />
                    <div>
                      <p className="text-sm font-medium text-green-900">Database</p>
                      <p className="text-xs text-green-700">Supabase connected</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Online</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Mail className="h-5 w-5 text-blue-600" />
                    <div>
                      <p className="text-sm font-medium text-blue-900">Email Service</p>
                      <p className="text-xs text-blue-700">Notifications active</p>
                    </div>
                  </div>
                  <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                </div>

                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Globe className="h-5 w-5 text-purple-600" />
                    <div>
                      <p className="text-sm font-medium text-purple-900">Website</p>
                      <p className="text-xs text-purple-700">All systems operational</p>
                    </div>
                  </div>
                  <Badge className="bg-purple-100 text-purple-800">Live</Badge>
                </div>

                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-900">Last Updated</span>
                    <span className="text-xs text-gray-500">{new Date().toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  )
}
