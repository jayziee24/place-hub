"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Star, Users, Building, TrendingUp, Menu, X } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export default function PlaceHubLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 relative overflow-hidden">
      {/* Background Geometric Patterns */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-200/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-blue-300/10 rounded-full blur-3xl"></div>

        {/* Geometric shapes */}
        <div className="absolute top-1/4 left-1/4 w-4 h-4 bg-blue-400/30 rotate-45"></div>
        <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-indigo-400/20 rotate-12"></div>
        <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-blue-500/40 rotate-45"></div>
        <div className="absolute top-1/2 right-1/4 w-5 h-5 bg-indigo-300/30 rotate-12"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">P</span>
            </div>
            <span className="text-xl font-bold text-gray-900">PlaceHub</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/browse" className="text-gray-600 hover:text-blue-600 transition-colors">
              Browse
            </Link>
            <Link href="/share" className="text-gray-600 hover:text-blue-600 transition-colors">
              Share
            </Link>
            <Link href="/dashboard" className="text-gray-600 hover:text-blue-600 transition-colors">
              Dashboard
            </Link>
            <Link href="/auth">
              <Button variant="outline" className="border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent">
                Login
              </Button>
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 backdrop-blur-lg border-b border-gray-200 shadow-lg">
            <nav className="px-6 py-4 space-y-4">
              <Link
                href="/browse"
                className="block text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Browse
              </Link>
              <Link
                href="/share"
                className="block text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Share
              </Link>
              <Link
                href="/dashboard"
                className="block text-gray-600 hover:text-blue-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link href="/auth">
                <Button
                  variant="outline"
                  className="w-full border-blue-200 text-blue-600 hover:bg-blue-50 bg-transparent"
                >
                  Login
                </Button>
              </Link>
            </nav>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <main className="relative z-10 px-6 pt-16 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
              Get insider interview{" "}
              <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                experiences
              </span>{" "}
              from your seniors
            </h1>

            <p className="text-lg md:text-xl lg:text-2xl text-gray-600 mb-10 leading-relaxed">
              Access 500+ real interview experiences from top companies visiting your campus
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/browse">
                <Button
                  size="lg"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  Browse Experiences
                </Button>
              </Link>
              <Link href="/share">
                <Button
                  variant="outline"
                  size="lg"
                  className="border-2 border-blue-200 text-blue-600 hover:bg-blue-50 px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 bg-transparent"
                >
                  Share Your Experience
                </Button>
              </Link>
            </div>
          </div>

          {/* Floating Experience Cards */}
          <div className="relative max-w-6xl mx-auto">
            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {/* Google Card */}
              <Card className="backdrop-blur-lg bg-white/70 border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-yellow-500 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white font-bold">G</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Google</h3>
                      <p className="text-sm text-gray-600">Software Engineer</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    {'"The coding round was challenging but fair. Focus on system design and behavioral questions..."'}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.8</span>
                    </div>
                    <span className="text-xs text-gray-500">2 days ago</span>
                  </div>
                </CardContent>
              </Card>

              {/* Microsoft Card */}
              <Card className="backdrop-blur-lg bg-white/70 border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 md:mt-8">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white font-bold">M</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Microsoft</h3>
                      <p className="text-sm text-gray-600">Product Manager</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    {'"Great experience! They focus heavily on leadership principles and past projects..."'}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.9</span>
                    </div>
                    <span className="text-xs text-gray-500">1 week ago</span>
                  </div>
                </CardContent>
              </Card>

              {/* Amazon Card */}
              <Card className="backdrop-blur-lg bg-white/70 border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-orange-500 rounded-lg flex items-center justify-center mr-3">
                      <span className="text-white font-bold">A</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">Amazon</h3>
                      <p className="text-sm text-gray-600">Data Scientist</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm mb-4">
                    {'"Multiple rounds with focus on customer obsession. Prepare STAR method examples..."'}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <Star className="w-4 h-4 text-yellow-400 fill-current" />
                      <span className="text-sm text-gray-600 ml-1">4.7</span>
                    </div>
                    <span className="text-xs text-gray-500">3 days ago</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-col md:flex-row justify-center items-center gap-8 md:gap-12">
              <div className="flex items-center space-x-3 backdrop-blur-sm bg-white/50 px-6 py-3 rounded-full">
                <Users className="w-6 h-6 text-blue-600" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">500+</div>
                  <div className="text-sm text-gray-600">Experiences</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 backdrop-blur-sm bg-white/50 px-6 py-3 rounded-full">
                <Building className="w-6 h-6 text-blue-600" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Companies</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 backdrop-blur-sm bg-white/50 px-6 py-3 rounded-full">
                <TrendingUp className="w-6 h-6 text-blue-600" />
                <div className="text-center">
                  <div className="text-2xl font-bold text-gray-900">95%</div>
                  <div className="text-sm text-gray-600">Helpful</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
