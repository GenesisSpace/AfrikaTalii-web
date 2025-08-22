import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Type definitions for database tables
export interface Member {
  id: string
  created_at: string
  full_name: string
  email: string
  phone: string
  date_of_birth: string
  gender: string
  nationality: string
  current_location: string
  occupation: string
  organization?: string
  education_level: string
  field_of_study?: string
  languages?: string[]
  skills?: string[]
  tourism_experience: string
  conservation_experience: string
  motivation: string
  contribution: string
  availability: string
  references?: string
  status: "pending" | "approved" | "rejected"
}

export interface Donation {
  id: string
  created_at: string
  donor_name: string
  email: string
  phone?: string
  amount: number
  currency: string
  donation_type: "one-time" | "monthly" | "yearly"
  purpose: string
  message?: string
  is_anonymous: boolean
  payment_status: "pending" | "completed" | "failed" | "cancelled"
}

export interface Booking {
  id: string
  created_at: string
  full_name: string
  email: string
  phone: string
  destination: string
  tour_package: string
  travel_date: string
  number_of_people: number
  special_requests?: string
  status: "pending" | "confirmed" | "cancelled"
}

export interface ContactMessage {
  id: string
  created_at: string
  name: string
  email: string
  phone?: string
  subject: string
  message: string
  status: "new" | "read" | "replied"
}

export interface AdminUser {
  id: string
  created_at: string
  username: string
  email: string
  password_hash: string
  role: "admin" | "super_admin"
  last_login?: string
  is_active: boolean
}

export type Database = {
  public: {
    Tables: {
      organization_members: {
        Row: {
          id: string
          created_at: string
          full_name: string
          email: string
          phone: string
          date_of_birth: string
          gender: string
          nationality: string
          address: string
          city: string
          region: string
          postal_code: string
          education_level: string
          field_of_study: string
          current_occupation: string
          skills: string[]
          languages: string[]
          motivation: string
          experience: string
          availability: string
          preferred_activities: string[]
          leadership_experience: string
          reference_contacts: string
          emergency_contact_name: string
          emergency_contact_phone: string
          emergency_contact_relationship: string
          status: "pending" | "approved" | "rejected"
        }
        Insert: {
          id?: string
          created_at?: string
          full_name: string
          email: string
          phone: string
          date_of_birth: string
          gender: string
          nationality: string
          address: string
          city: string
          region: string
          postal_code: string
          education_level: string
          field_of_study: string
          current_occupation: string
          skills: string[]
          languages: string[]
          motivation: string
          experience: string
          availability: string
          preferred_activities: string[]
          leadership_experience: string
          reference_contacts: string
          emergency_contact_name: string
          emergency_contact_phone: string
          emergency_contact_relationship: string
          status?: "pending" | "approved" | "rejected"
        }
        Update: {
          id?: string
          created_at?: string
          full_name?: string
          email?: string
          phone?: string
          date_of_birth?: string
          gender?: string
          nationality?: string
          address?: string
          city?: string
          region?: string
          postal_code?: string
          education_level?: string
          field_of_study?: string
          current_occupation?: string
          skills?: string[]
          languages?: string[]
          motivation?: string
          experience?: string
          availability?: string
          preferred_activities?: string[]
          leadership_experience?: string
          reference_contacts?: string
          emergency_contact_name?: string
          emergency_contact_phone?: string
          emergency_contact_relationship?: string
          status?: "pending" | "approved" | "rejected"
        }
      }
      donations: {
        Row: {
          id: string
          created_at: string
          donor_name: string
          email: string
          phone: string | null
          amount: number
          currency: string
          donation_type: "one-time" | "monthly" | "yearly"
          purpose: string
          message: string | null
          is_anonymous: boolean
          payment_status: "pending" | "completed" | "failed" | "cancelled"
        }
        Insert: {
          id?: string
          created_at?: string
          donor_name: string
          email: string
          phone?: string | null
          amount: number
          currency?: string
          donation_type: "one-time" | "monthly" | "yearly"
          purpose: string
          message?: string | null
          is_anonymous?: boolean
          payment_status?: "pending" | "completed" | "failed" | "cancelled"
        }
        Update: {
          id?: string
          created_at?: string
          donor_name?: string
          email?: string
          phone?: string | null
          amount?: number
          currency?: string
          donation_type?: "one-time" | "monthly" | "yearly"
          purpose?: string
          message?: string | null
          is_anonymous?: boolean
          payment_status?: "pending" | "completed" | "failed" | "cancelled"
        }
      }
      bookings: {
        Row: {
          id: string
          created_at: string
          full_name: string
          email: string
          phone: string
          destination: string
          tour_package: string
          travel_date: string
          number_of_people: number
          special_requests: string | null
          status: "pending" | "confirmed" | "cancelled"
        }
        Insert: {
          id?: string
          created_at?: string
          full_name: string
          email: string
          phone: string
          destination: string
          tour_package: string
          travel_date: string
          number_of_people: number
          special_requests?: string | null
          status?: "pending" | "confirmed" | "cancelled"
        }
        Update: {
          id?: string
          created_at?: string
          full_name?: string
          email?: string
          phone?: string
          destination?: string
          tour_package?: string
          travel_date?: string
          number_of_people?: number
          special_requests?: string | null
          status?: "pending" | "confirmed" | "cancelled"
        }
      }
      contact_messages: {
        Row: {
          id: string
          created_at: string
          name: string
          email: string
          phone: string | null
          subject: string
          message: string
          status: "unread" | "read" | "replied"
        }
        Insert: {
          id?: string
          created_at?: string
          name: string
          email: string
          phone?: string | null
          subject: string
          message: string
          status?: "unread" | "read" | "replied"
        }
        Update: {
          id?: string
          created_at?: string
          name?: string
          email?: string
          phone?: string | null
          subject?: string
          message?: string
          status?: "unread" | "read" | "replied"
        }
      }
      admin_users: {
        Row: AdminUser
        Insert: Omit<AdminUser, "id" | "created_at"> & {
          id?: string
          created_at?: string
          is_active?: boolean
        }
        Update: Partial<Omit<AdminUser, "id" | "created_at">>
      }
    }
  }
}
