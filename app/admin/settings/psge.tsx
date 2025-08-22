"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { AdminLayout } from "@/components/admin/admin-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Save, User, Mail, Globe, Database, Shield } from "lucide-react"

export default function SettingsPage() {
  const [userInfo, setUserInfo] = useState<{ username: string; role: string } | null>(null)
  const [settings, setSettings] = useState({
    siteName: "Afrika Talii Organization",
    siteDescription: "Inspiring African communities to love tourism and conservation",
    contactEmail: "info@africatalii.org",
    supportEmail: "support@africatalii.org",
    phone: "+255 123 456 789",
    address: "Dar es Salaam, Tanzania",
    socialMedia: {
      facebook: "https://facebook.com/africatalii",
      twitter: "https://twitter.com/africatalii",
      instagram: "https://instagram.com/africatalii",
      linkedin: "https://linkedin.com/company/africatalii",
    },
    notifications: {
      emailNotifications: true,
      membershipAlerts: true,
      donationAlerts: true,
      bookingAlerts: true,
    },
    maintenance: {
      maintenanceMode: false,
      maintenanceMessage: "We are currently performing scheduled maintenance. Please check back soon.",
    },
  })
  const [loading, setLoading] = useState(false)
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

    // Load settings from localStorage (in a real app, this would come from the database)
    const savedSettings = localStorage.getItem("admin_settings")
    if (savedSettings) {
      try {
        setSettings({ ...settings, ...JSON.parse(savedSettings) })
      } catch (e) {
        console.error("Error loading settings:", e)
      }
    }
  }, [router])

  const handleSaveSettings = async () => {
    setLoading(true)
    try {
      // In a real application, you would save to the database
      localStorage.setItem("admin_settings", JSON.stringify(settings))

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000))

      alert("Settings saved successfully!")
    } catch (error) {
      console.error("Error saving settings:", error)
      alert("Error saving settings. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const updateSetting = (path: string, value: any) => {
    const keys = path.split(".")
    const newSettings = { ...settings }
    let current = newSettings as any

    for (let i = 0; i < keys.length - 1; i++) {
      current = current[keys[i]]
    }
    current[keys[keys.length - 1]] = value

    setSettings(newSettings)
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
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
            <p className="text-gray-600">Manage system settings and configuration</p>
          </div>
          <Button onClick={handleSaveSettings} disabled={loading} className="flex items-center gap-2">
            <Save className="h-4 w-4" />
            {loading ? "Saving..." : "Save Changes"}
          </Button>
        </div>

        {/* Admin Profile */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Admin Profile
            </CardTitle>
            <CardDescription>Your admin account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{userInfo.username}</h3>
                <p className="text-sm text-gray-600">{userInfo.username}@africatalii.org</p>
              </div>
              <Badge variant="secondary">{userInfo.role === "super_admin" ? "Super Admin" : "Admin"}</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input id="username" value={userInfo.username} disabled />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" value={`${userInfo.username}@africatalii.org`} disabled />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Site Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5" />
              Site Settings
            </CardTitle>
            <CardDescription>Basic website configuration</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="siteName">Site Name</Label>
                <Input
                  id="siteName"
                  value={settings.siteName}
                  onChange={(e) => updateSetting("siteName", e.target.value)}
                />
              </div>
              <div>
                <Label htmlFor="contactEmail">Contact Email</Label>
                <Input
                  id="contactEmail"
                  type="email"
                  value={settings.contactEmail}
                  onChange={(e) => updateSetting("contactEmail", e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="siteDescription">Site Description</Label>
              <Textarea
                id="siteDescription"
                value={settings.siteDescription}
                onChange={(e) => updateSetting("siteDescription", e.target.value)}
                rows={3}
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" value={settings.phone} onChange={(e) => updateSetting("phone", e.target.value)} />
              </div>
              <div>
                <Label htmlFor="supportEmail">Support Email</Label>
                <Input
                  id="supportEmail"
                  type="email"
                  value={settings.supportEmail}
                  onChange={(e) => updateSetting("supportEmail", e.target.value)}
                />
              </div>
            </div>
            <div>
              <Label htmlFor="address">Address</Label>
              <Input id="address" value={settings.address} onChange={(e) => updateSetting("address", e.target.value)} />
            </div>
          </CardContent>
        </Card>

        {/* Social Media */}
        <Card>
          <CardHeader>
            <CardTitle>Social Media Links</CardTitle>
            <CardDescription>Configure social media profiles</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="facebook">Facebook</Label>
                <Input
                  id="facebook"
                  value={settings.socialMedia.facebook}
                  onChange={(e) => updateSetting("socialMedia.facebook", e.target.value)}
                  placeholder="https://facebook.com/africatalii"
                />
              </div>
              <div>
                <Label htmlFor="twitter">Twitter</Label>
                <Input
                  id="twitter"
                  value={settings.socialMedia.twitter}
                  onChange={(e) => updateSetting("socialMedia.twitter", e.target.value)}
                  placeholder="https://twitter.com/africatalii"
                />
              </div>
              <div>
                <Label htmlFor="instagram">Instagram</Label>
                <Input
                  id="instagram"
                  value={settings.socialMedia.instagram}
                  onChange={(e) => updateSetting("socialMedia.instagram", e.target.value)}
                  placeholder="https://instagram.com/africatalii"
                />
              </div>
              <div>
                <Label htmlFor="linkedin">LinkedIn</Label>
                <Input
                  id="linkedin"
                  value={settings.socialMedia.linkedin}
                  onChange={(e) => updateSetting("socialMedia.linkedin", e.target.value)}
                  placeholder="https://linkedin.com/company/africatalii"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Notification Settings
            </CardTitle>
            <CardDescription>Configure email notifications and alerts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Email Notifications</p>
                  <p className="text-sm text-gray-600">Receive general email notifications</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.emailNotifications}
                  onChange={(e) => updateSetting("notifications.emailNotifications", e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Membership Alerts</p>
                  <p className="text-sm text-gray-600">Get notified of new membership applications</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.membershipAlerts}
                  onChange={(e) => updateSetting("notifications.membershipAlerts", e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Donation Alerts</p>
                  <p className="text-sm text-gray-600">Get notified of new donations</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.donationAlerts}
                  onChange={(e) => updateSetting("notifications.donationAlerts", e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Booking Alerts</p>
                  <p className="text-sm text-gray-600">Get notified of new tour bookings</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.notifications.bookingAlerts}
                  onChange={(e) => updateSetting("notifications.bookingAlerts", e.target.checked)}
                  className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Database className="h-5 w-5" />
              System Status
            </CardTitle>
            <CardDescription>Current system information and status</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="font-medium text-green-900">Database Status</span>
                  <Badge className="bg-green-100 text-green-800">Connected</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                  <span className="font-medium text-blue-900">Email Service</span>
                  <Badge className="bg-blue-100 text-blue-800">Active</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
                  <span className="font-medium text-purple-900">Website Status</span>
                  <Badge className="bg-purple-100 text-purple-800">Online</Badge>
                </div>
              </div>
              <div className="space-y-3">
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">Last Backup</p>
                  <p className="text-sm text-gray-600">{new Date().toLocaleDateString()}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">System Version</p>
                  <p className="text-sm text-gray-600">v1.0.0</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm font-medium text-gray-900">Last Updated</p>
                  <p className="text-sm text-gray-600">{new Date().toLocaleString()}</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Security */}
        {userInfo.role === "super_admin" && (
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="h-5 w-5" />
                Security Settings
              </CardTitle>
              <CardDescription>Advanced security configuration (Super Admin only)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 border border-yellow-200 bg-yellow-50 rounded-lg">
                <div>
                  <p className="font-medium text-yellow-900">Maintenance Mode</p>
                  <p className="text-sm text-yellow-700">Enable to temporarily disable public access</p>
                </div>
                <input
                  type="checkbox"
                  checked={settings.maintenance.maintenanceMode}
                  onChange={(e) => updateSetting("maintenance.maintenanceMode", e.target.checked)}
                  className="h-4 w-4 text-yellow-600 focus:ring-yellow-500 border-gray-300 rounded"
                />
              </div>
              {settings.maintenance.maintenanceMode && (
                <div>
                  <Label htmlFor="maintenanceMessage">Maintenance Message</Label>
                  <Textarea
                    id="maintenanceMessage"
                    value={settings.maintenance.maintenanceMessage}
                    onChange={(e) => updateSetting("maintenance.maintenanceMessage", e.target.value)}
                    rows={3}
                  />
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}
