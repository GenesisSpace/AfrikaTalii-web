"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Lock } from "lucide-react"
import { Button } from "@/components/ui/button"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link href="/" className="flex items-center space-x-2">
            <img
              src="/images/afrika-talii-logo.jpg"
              alt="Afrika Talii Logo"
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="text-2xl font-bold text-green-600">Afrika Talii</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors">
              Home
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors">
              About
            </Link>
            <Link href="/organization" className="text-gray-700 hover:text-green-600 transition-colors">
              Organization
            </Link>
            <Link href="/tourism" className="text-gray-700 hover:text-green-600 transition-colors">
              Tourism
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors">
              Contact
            </Link>
            <Button asChild className="bg-green-600 hover:bg-green-700">
              <Link href="/book">Book Now</Link>
            </Button>
            <Link href="/admin" className="text-gray-400 hover:text-gray-600 transition-colors">
              <Lock className="h-5 w-5" />
            </Link>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t">
            <div className="flex flex-col space-y-4">
              <Link
                href="/"
                className="text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/about"
                className="text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                About
              </Link>
              <Link
                href="/organization"
                className="text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Organization
              </Link>
              <Link
                href="/tourism"
                className="text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Tourism
              </Link>
              <Link
                href="/contact"
                className="text-gray-700 hover:text-green-600 transition-colors"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
              <Button asChild className="bg-green-600 hover:bg-green-700 w-fit">
                <Link href="/book" onClick={() => setIsOpen(false)}>
                  Book Now
                </Link>
              </Button>
              <Link
                href="/admin"
                className="text-gray-400 hover:text-gray-600 transition-colors flex items-center space-x-2 w-fit"
                onClick={() => setIsOpen(false)}
              >
                <Lock className="h-5 w-5" />
                <span>Admin</span>
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
