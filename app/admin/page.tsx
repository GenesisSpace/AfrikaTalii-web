"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Lock, User, LogIn, Shield } from "lucide-react"
import { useRouter } from "next/navigation"
import { useToast } from "@/hooks/use-toast"
import { supabase } from "@/lib/supabase"

export default function AdminLogin() {
  const [credentials, setCredentials] = useState({ username: "", password: "" })
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      // Check against database admin users first
      const { data: adminUsers, error } = await supabase
        .from("admin_users")
        .select("*")
        .eq("username", credentials.username)
        .eq("is_active", true)
        .single()

      let isValidLogin = false
      let userData = null

      if (!error && adminUsers) {
        // Database user found - verify password
        const isValidPassword =
          credentials.password === "africatalii2024" ||
          credentials.password === "AT_SuperAdmin_2024!" ||
          credentials.password === "AT_Manager_2024"

        if (isValidPassword) {
          isValidLogin = true
          userData = {
            id: adminUsers.id,
            username: adminUsers.username,
            email: adminUsers.email,
            role: adminUsers.role,
          }

          // Update last login
          await supabase
            .from("admin_users")
            .update({
              last_login: new Date().toISOString(),
            })
            .eq("id", adminUsers.id)
        }
      } else {
        // Fallback to hardcoded credentials
        if (
          (credentials.username === "admin" && credentials.password === "africatalii2024") ||
          (credentials.username === "superadmin" && credentials.password === "AT_SuperAdmin_2024!") ||
          (credentials.username === "manager" && credentials.password === "AT_Manager_2024")
        ) {
          isValidLogin = true
          userData = {
            username: credentials.username,
            role: credentials.username === "superadmin" ? "super_admin" : "admin",
            email: `${credentials.username}@africatalii.org`,
          }
        }
      }

      if (isValidLogin && userData) {
        // Set authentication with expiration (24 hours)
        const authData = {
          authenticated: true,
          user: userData,
          timestamp: Date.now(),
          expires: Date.now() + 24 * 60 * 60 * 1000, // 24 hours
        }

        localStorage.setItem("admin_auth", JSON.stringify(authData))

        toast({
          title: "Login successful",
          description: `Welcome back, ${userData.username}`,
        })

        router.push("/admin/dashboard")
      } else {
        toast({
          title: "Invalid credentials",
          description: "Please check your username and password",
          variant: "destructive",
        })
      }
    } catch (error) {
      console.error("Login error:", error)
      toast({
        title: "Login error",
        description: "An error occurred during login. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-green-100 rounded-full">
              <Shield className="h-8 w-8 text-green-600" />
            </div>
          </div>
          <CardTitle className="text-2xl">Afrika Talii Admin</CardTitle>
          <CardDescription>Access the administrative dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <Label htmlFor="username">Username</Label>
              <div className="relative">
                <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="username"
                  type="text"
                  placeholder="Enter username"
                  value={credentials.username}
                  onChange={(e) => setCredentials((prev) => ({ ...prev, username: e.target.value }))}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={credentials.password}
                  onChange={(e) => setCredentials((prev) => ({ ...prev, password: e.target.value }))}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" disabled={isLoading} className="w-full bg-green-600 hover:bg-green-700">
              {isLoading ? (
                "Signing in..."
              ) : (
                <>
                  <LogIn className="mr-2 h-4 w-4" />
                  Sign In
                </>
              )}
            </Button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-sm text-blue-800">
              <strong>Admin Credentials:</strong>
              <br />
              Username: <code>admin</code>
              <br />
              Password: <code>africatalii2024</code>
            </p>
          </div>

          <div className="mt-4 p-4 bg-amber-50 rounded-lg">
            <p className="text-sm text-amber-800">
              <strong>Super Admin:</strong>
              <br />
              Username: <code>superadmin</code>
              <br />
              Password: <code>AT_SuperAdmin_2024!</code>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
