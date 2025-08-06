"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Search,
  Filter,
  ArrowLeft,
  TrendingUp,
  Users,
  Building,
  Award,
  ChevronRight,
  Activity,
  Clock,
  ChevronDown,
  Flame,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CompanyStats {
  totalExperiences: number
  successRate: number
  totalApplications: number
  selections: number
  lastVisit: string
  tier: "Tier 1" | "Tier 2" | "Product" | "Service"
  roundStats: number[]
}

interface Company {
  id: string
  name: string
  logo: string
  brandColor: string
  stats: CompanyStats
  latestExperience: {
    preview: string
    date: string
    result: "selected" | "rejected" | "pending"
    role: string
  }
  trending: boolean
  recentActivity: boolean
}

// Mock data
const mockCompanies: Company[] = [
  {
    id: "google",
    name: "Google",
    logo: "G",
    brandColor: "#4285F4",
    stats: {
      totalExperiences: 23,
      successRate: 67,
      totalApplications: 156,
      selections: 12,
      lastVisit: "March 2024",
      tier: "Tier 1",
      roundStats: [100, 29, 71, 56, 67],
    },
    latestExperience: {
      preview: "Great experience! The coding rounds were challenging but fair. System design round was the key...",
      date: "2 days ago",
      result: "selected",
      role: "Software Engineer",
    },
    trending: true,
    recentActivity: true,
  },
  {
    id: "microsoft",
    name: "Microsoft",
    logo: "M",
    brandColor: "#0078D4",
    stats: {
      totalExperiences: 18,
      successRate: 72,
      totalApplications: 89,
      selections: 8,
      lastVisit: "February 2024",
      tier: "Tier 1",
      roundStats: [100, 35, 68, 75, 72],
    },
    latestExperience: {
      preview: "Excellent interview process with focus on problem-solving and leadership principles...",
      date: "1 week ago",
      result: "selected",
      role: "Product Manager",
    },
    trending: true,
    recentActivity: true,
  },
  {
    id: "amazon",
    name: "Amazon",
    logo: "A",
    brandColor: "#FF9900",
    stats: {
      totalExperiences: 31,
      successRate: 45,
      totalApplications: 203,
      selections: 15,
      lastVisit: "January 2024",
      tier: "Tier 1",
      roundStats: [100, 22, 58, 62, 45],
    },
    latestExperience: {
      preview: "Tough interview with heavy focus on leadership principles and customer obsession...",
      date: "3 days ago",
      result: "rejected",
      role: "Data Scientist",
    },
    trending: false,
    recentActivity: true,
  },
  {
    id: "meta",
    name: "Meta",
    logo: "F",
    brandColor: "#1877F2",
    stats: {
      totalExperiences: 15,
      successRate: 80,
      totalApplications: 67,
      selections: 9,
      lastVisit: "April 2024",
      tier: "Tier 1",
      roundStats: [100, 40, 85, 88, 80],
    },
    latestExperience: {
      preview: "Amazing experience with collaborative coding sessions and system design discussions...",
      date: "5 days ago",
      result: "selected",
      role: "Frontend Engineer",
    },
    trending: true,
    recentActivity: true,
  },
  {
    id: "netflix",
    name: "Netflix",
    logo: "N",
    brandColor: "#E50914",
    stats: {
      totalExperiences: 8,
      successRate: 38,
      totalApplications: 45,
      selections: 3,
      lastVisit: "December 2023",
      tier: "Product",
      roundStats: [100, 33, 47, 53, 38],
    },
    latestExperience: {
      preview: "Challenging technical rounds with focus on scalability and performance optimization...",
      date: "2 weeks ago",
      result: "rejected",
      role: "Backend Engineer",
    },
    trending: false,
    recentActivity: false,
  },
  {
    id: "spotify",
    name: "Spotify",
    logo: "S",
    brandColor: "#1DB954",
    stats: {
      totalExperiences: 12,
      successRate: 58,
      totalApplications: 78,
      selections: 6,
      lastVisit: "March 2024",
      tier: "Product",
      roundStats: [100, 28, 65, 70, 58],
    },
    latestExperience: {
      preview: "Great culture fit interview with emphasis on music and technology passion...",
      date: "1 week ago",
      result: "pending",
      role: "Mobile Developer",
    },
    trending: false,
    recentActivity: true,
  },
]

const platformStats = {
  totalCompanies: 25,
  totalExperiences: 487,
  averageSuccessRate: 62,
  activeStudents: 1200,
}

export default function BrowseCompanies() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedTier, setSelectedTier] = useState("all")
  const [selectedSuccessRate, setSelectedSuccessRate] = useState("all")
  const [selectedActivity, setSelectedActivity] = useState("all")
  const [sortBy, setSortBy] = useState("alphabetical")
  const [showFilters, setShowFilters] = useState(false)

  const filteredCompanies = useMemo(() => {
    let filtered = mockCompanies

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (company) =>
          company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          company.latestExperience.role.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Tier filter
    if (selectedTier !== "all") {
      filtered = filtered.filter((company) => company.stats.tier === selectedTier)
    }

    // Success rate filter
    if (selectedSuccessRate !== "all") {
      filtered = filtered.filter((company) => {
        const rate = company.stats.successRate
        switch (selectedSuccessRate) {
          case "high":
            return rate > 70
          case "medium":
            return rate >= 50 && rate <= 70
          case "low":
            return rate < 50
          default:
            return true
        }
      })
    }

    // Activity filter
    if (selectedActivity !== "all") {
      filtered = filtered.filter((company) => {
        switch (selectedActivity) {
          case "recent":
            return company.recentActivity
          case "trending":
            return company.trending
          default:
            return true
        }
      })
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "success-rate":
          return b.stats.successRate - a.stats.successRate
        case "experiences":
          return b.stats.totalExperiences - a.stats.totalExperiences
        case "recent":
          return new Date(b.latestExperience.date).getTime() - new Date(a.latestExperience.date).getTime()
        case "alphabetical":
        default:
          return a.name.localeCompare(b.name)
      }
    })

    return filtered
  }, [searchQuery, selectedTier, selectedSuccessRate, selectedActivity, sortBy])

  const featuredCompanies = mockCompanies.filter((company) => company.stats.successRate > 65).slice(0, 6)
  const trendingCompanies = mockCompanies.filter((company) => company.trending).slice(0, 4)
  const recentlyVisited = mockCompanies.slice(0, 3) // Mock recently visited

  const getTierColor = (tier: string) => {
    switch (tier) {
      case "Tier 1":
        return "bg-green-100 text-green-800 border-green-200"
      case "Tier 2":
        return "bg-blue-100 text-blue-800 border-blue-200"
      case "Product":
        return "bg-purple-100 text-purple-800 border-purple-200"
      case "Service":
        return "bg-orange-100 text-orange-800 border-orange-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getSuccessRateColor = (rate: number) => {
    if (rate > 70) return "text-green-600"
    if (rate >= 50) return "text-yellow-600"
    return "text-red-600"
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">P</span>
                </div>
                <span className="text-xl font-bold text-gray-900">PlaceHub</span>
              </div>
            </div>
            <Link href="/share">
              <Button className="bg-blue-600 hover:bg-blue-700">Share Experience</Button>
            </Link>
          </div>

          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Browse Companies</h1>
          <p className="text-gray-600">Explore interview experiences from top companies</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        {/* Platform Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card>
            <CardContent className="p-4 text-center">
              <Building className="w-6 h-6 text-blue-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-gray-900">{platformStats.totalCompanies}</div>
              <div className="text-xs text-gray-600">Companies</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Users className="w-6 h-6 text-green-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-gray-900">{platformStats.totalExperiences}</div>
              <div className="text-xs text-gray-600">Experiences</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingUp className="w-6 h-6 text-purple-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-gray-900">{platformStats.averageSuccessRate}%</div>
              <div className="text-xs text-gray-600">Avg Success</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <Activity className="w-6 h-6 text-orange-600 mx-auto mb-2" />
              <div className="text-xl font-bold text-gray-900">{platformStats.activeStudents}</div>
              <div className="text-xs text-gray-600">Active Students</div>
            </CardContent>
          </Card>
        </div>

        {/* Featured Companies */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900 flex items-center">
              <Award className="w-5 h-5 mr-2 text-yellow-500" />
              Featured Companies
            </h2>
            <span className="text-sm text-gray-600">High success rates</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredCompanies.map((company) => (
              <FeaturedCompanyCard key={company.id} company={company} getTierColor={getTierColor} />
            ))}
          </div>
        </div>

        {/* Quick Access Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Recently Visited */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Clock className="w-5 h-5 mr-2 text-blue-600" />
                Recently Visited
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {recentlyVisited.map((company) => (
                <Link key={company.id} href={`/company/${company.id}`}>
                  <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: company.brandColor }}
                    >
                      {company.logo}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{company.name}</div>
                      <div className="text-xs text-gray-500">{company.stats.totalExperiences} experiences</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>

          {/* Trending Now */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg flex items-center">
                <Flame className="w-5 h-5 mr-2 text-red-500" />
                Trending Now
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {trendingCompanies.map((company) => (
                <Link key={company.id} href={`/company/${company.id}`}>
                  <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                      style={{ backgroundColor: company.brandColor }}
                    >
                      {company.logo}
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-gray-900">{company.name}</div>
                      <div className="text-xs text-gray-500">Latest: {company.latestExperience.date}</div>
                    </div>
                    <Badge variant="secondary" className="text-xs bg-red-100 text-red-800">
                      Hot
                    </Badge>
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search companies or roles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Mobile Filter Toggle */}
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden flex items-center bg-transparent"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters
              <ChevronDown className={cn("w-4 h-4 ml-2 transition-transform", showFilters && "rotate-180")} />
            </Button>
          </div>

          {/* Filters */}
          <div className={cn("space-y-4", showFilters ? "block" : "hidden md:block")}>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              <select
                value={selectedTier}
                onChange={(e) => setSelectedTier(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Tiers</option>
                <option value="Tier 1">Tier 1</option>
                <option value="Tier 2">Tier 2</option>
                <option value="Product">Product</option>
                <option value="Service">Service</option>
              </select>

              <select
                value={selectedSuccessRate}
                onChange={(e) => setSelectedSuccessRate(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Success Rates</option>
                <option value="high">{">70% Success"}</option>
                <option value="medium">50-70% Success</option>
                <option value="low">{"<50% Success"}</option>
              </select>

              <select
                value={selectedActivity}
                onChange={(e) => setSelectedActivity(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Activity</option>
                <option value="recent">Recent Activity</option>
                <option value="trending">Trending</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="alphabetical">Alphabetical</option>
                <option value="success-rate">Success Rate</option>
                <option value="experiences">Most Experiences</option>
                <option value="recent">Recent Activity</option>
              </select>

              <div className="flex items-center">
                <span className="text-sm text-gray-600">
                  {filteredCompanies.length} of {mockCompanies.length} companies
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Companies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCompanies.map((company) => (
            <CompanyCard
              key={company.id}
              company={company}
              getTierColor={getTierColor}
              getSuccessRateColor={getSuccessRateColor}
            />
          ))}
        </div>

        {/* No Results */}
        {filteredCompanies.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No companies found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedTier("all")
                setSelectedSuccessRate("all")
                setSelectedActivity("all")
              }}
              variant="outline"
            >
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}

// Featured Company Card (smaller version)
function FeaturedCompanyCard({
  company,
  getTierColor,
}: {
  company: Company
  getTierColor: (tier: string) => string
}) {
  return (
    <Link href={`/company/${company.id}`}>
      <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
        <CardContent className="p-4">
          <div className="flex items-center space-x-3 mb-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold"
              style={{ backgroundColor: company.brandColor }}
            >
              {company.logo}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                {company.name}
              </h3>
              <Badge className={cn("text-xs font-medium border", getTierColor(company.stats.tier))}>
                {company.stats.tier}
              </Badge>
            </div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">{company.stats.successRate}%</div>
            <div className="text-xs text-gray-600">Success Rate</div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}

// Main Company Card
function CompanyCard({
  company,
  getTierColor,
  getSuccessRateColor,
}: {
  company: Company
  getTierColor: (tier: string) => string
  getSuccessRateColor: (rate: number) => string
}) {
  const getResultIcon = (result: string) => {
    switch (result) {
      case "selected":
        return "🎉"
      case "rejected":
        return "❌"
      case "pending":
        return "⏳"
      default:
        return "📝"
    }
  }

  return (
    <Link href={`/company/${company.id}`}>
      <Card className="hover:shadow-xl transition-all duration-300 cursor-pointer group h-full">
        <CardContent className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                style={{ backgroundColor: company.brandColor }}
              >
                {company.logo}
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                  {company.name}
                </h3>
                <div className="flex items-center space-x-2">
                  <Badge className={cn("text-xs font-medium border", getTierColor(company.stats.tier))}>
                    {company.stats.tier}
                  </Badge>
                  {company.trending && (
                    <Badge variant="secondary" className="text-xs bg-red-100 text-red-800">
                      Trending
                    </Badge>
                  )}
                </div>
              </div>
            </div>
            {company.recentActivity && (
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" title="Recent Activity" />
            )}
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className="text-lg font-bold text-gray-900">{company.stats.totalExperiences}</div>
              <div className="text-xs text-gray-600">Experiences</div>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-lg">
              <div className={cn("text-lg font-bold", getSuccessRateColor(company.stats.successRate))}>
                {company.stats.successRate}%
              </div>
              <div className="text-xs text-gray-600">Success Rate</div>
            </div>
          </div>

          {/* Mini Chart */}
          <div className="mb-4">
            <div className="text-xs text-gray-600 mb-2">Round-wise Conversion</div>
            <div className="flex space-x-1">
              {company.stats.roundStats.map((stat, index) => (
                <div key={index} className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${stat}%`,
                      backgroundColor: index === company.stats.roundStats.length - 1 ? "#10b981" : company.brandColor,
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Latest Experience Preview */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">Latest Experience</span>
              <div className="flex items-center space-x-1">
                <span className="text-xs">{getResultIcon(company.latestExperience.result)}</span>
                <span className="text-xs text-gray-500">{company.latestExperience.date}</span>
              </div>
            </div>
            <p className="text-sm text-gray-600 line-clamp-2 mb-2">{company.latestExperience.preview}</p>
            <Badge variant="secondary" className="text-xs">
              {company.latestExperience.role}
            </Badge>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-gray-100">
            <div className="text-xs text-gray-500">Last visit: {company.stats.lastVisit}</div>
            <div className="flex items-center text-blue-600 group-hover:text-blue-700 transition-colors">
              <span className="text-sm font-medium">View all experiences</span>
              <ChevronRight className="w-4 h-4 ml-1" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
