import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/ui/navigation"
import { Toaster } from "@/components/ui/toaster"
import { ToastProvider } from "@/components/toast-provider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Afrika Talii - Empowering Tanzania's Future",
  description:
    "Join us in sustainable development, environmental conservation, and community empowerment across Tanzania and East Africa.",
  keywords: "Afrika Talii, Tanzania, sustainable development, tourism, conservation, community empowerment",
  authors: [{ name: "Afrika Talii Organization" }],
  openGraph: {
    title: "Afrika Talii - Empowering Tanzania's Future",
    description:
      "Join us in sustainable development, environmental conservation, and community empowerment across Tanzania and East Africa.",
    url: "https://africatalii.org",
    siteName: "Afrika Talii",
    images: [
      {
        url: "/images/afrika-talii-logo.jpg",
        width: 1200,
        height: 630,
        alt: "Afrika Talii Organization",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Afrika Talii - Empowering Tanzania's Future",
    description:
      "Join us in sustainable development, environmental conservation, and community empowerment across Tanzania and East Africa.",
    images: ["/images/afrika-talii-logo.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ToastProvider>
          <Navigation />
          <main>{children}</main>
          <footer className="bg-gray-900 text-white py-12">
            <div className="container mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                  <h3 className="text-xl font-bold mb-4">Afrika Talii</h3>
                  <p className="text-gray-300">
                    Empowering communities through sustainable development and conservation across Tanzania.
                  </p>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
                  <ul className="space-y-2">
                    <li>
                      <a href="/about" className="text-gray-300 hover:text-white">
                        About Us
                      </a>
                    </li>
                    <li>
                      <a href="/organization" className="text-gray-300 hover:text-white">
                        Organization
                      </a>
                    </li>
                    <li>
                      <a href="/tourism" className="text-gray-300 hover:text-white">
                        Tourism
                      </a>
                    </li>
                    <li>
                      <a href="/contact" className="text-gray-300 hover:text-white">
                        Contact
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Get Involved</h4>
                  <ul className="space-y-2">
                    <li>
                      <a href="/join-organization" className="text-gray-300 hover:text-white">
                        Join Organization
                      </a>
                    </li>
                    <li>
                      <a href="/book" className="text-gray-300 hover:text-white">
                        Book Tour
                      </a>
                    </li>
                    <li>
                      <a href="/donate" className="text-gray-300 hover:text-white">
                        Donate
                      </a>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-4">Admin Access</h4>
                  <p className="text-gray-300 text-sm mb-2">Username: admin</p>
                  <p className="text-gray-300 text-sm mb-4">Password: africatalii2024</p>
                  <a href="/admin" className="text-yellow-400 hover:text-yellow-300">
                    Admin Panel
                  </a>
                </div>
              </div>
              <div className="border-t border-gray-700 mt-8 pt-8 text-center">
                <p className="text-gray-300">© 2024 Afrika Talii Organization. All rights reserved.</p>
              </div>
            </div>
          </footer>
          <Toaster />
        </ToastProvider>
      </body>
    </html>
  )
}
