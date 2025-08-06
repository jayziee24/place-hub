"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Search,
  Filter,
  TrendingUp,
  Users,
  Award,
  Calendar,
  ArrowLeft,
  ChevronDown,
  Star,
  ThumbsUp,
  Share2,
  Clock,
  Target,
  BarChart3,
  CheckCircle,
  XCircle,
  AlertCircle,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface CompanyData {
  id: string
  name: string
  logo: string
  tier: "Tier 1" | "Tier 2" | "Product" | "Service"
  brandColor: string
  stats: {
    totalApplications: number
    interviewCalls: number
    finalSelections: number
    averagePackage: string
  }
  visitHistory: {
    lastVisit: string
    nextVisit: string
  }
  roundStats: Array<{
    round: string
    students: number
    percentage: number
  }>
}

interface Experience {
  id: string
  studentYear: string
  studentBranch: string
  anonymous: boolean
  roundReached: number
  totalRounds: number
  result: "selected" | "rejected" | "pending"
  difficulty: number
  helpfulVotes: number
  rating: number
  date: string
  preview: string
  tags: string[]
  company: string
  role: string
}

// Mock data
const companyData: CompanyData = {
  id: "google",
  name: "Google",
  logo: "G",
  tier: "Tier 1",
  brandColor: "#4285F4",
  stats: {
    totalApplications: 156,
    interviewCalls: 45,
    finalSelections: 12,
    averagePackage: "₹8.5 LPA",
  },
  visitHistory: {
    lastVisit: "March 2024",
    nextVisit: "Expected Sept 2024",
  },
  roundStats: [
    { round: "Applied", students: 156, percentage: 100 },
    { round: "Round 1", students: 45, percentage: 29 },
    { round: "Round 2", students: 32, percentage: 71 },
    { round: "Round 3", students: 18, percentage: 56 },
    { round: "Selected", students: 12, percentage: 67 },
  ],
}

const mockExperiences: Experience[] = [
  {
    id: "1",
    studentYear: "2024",
    studentBranch: "Computer Science",
    anonymous: false,
    roundReached: 4,
    totalRounds: 4,
    result: "selected",
    difficulty: 4,
    helpfulVotes: 23,
    rating: 5,
    date: "2 days ago",
    preview: "Great experience! The coding rounds were challenging but fair. System design round was the key...",
    tags: ["Coding", "System Design", "Behavioral"],
    company: "Google",
    role: "Software Engineer",
  },
  {
    id: "2",
    studentYear: "2023",
    studentBranch: "Information Technology",
    anonymous: false,
    roundReached: 2,
    totalRounds: 4,
    result: "rejected",
    difficulty: 5,
    helpfulVotes: 18,
    rating: 4,
    date: "1 week ago",
    preview: "Tough interview process. Failed in the system design round but learned a lot. The interviewers were...",
    tags: ["System Design", "Algorithms", "Technical"],
    company: "Google",
    role: "Software Engineer",
  },
  {
    id: "3",
    studentYear: "2024",
    studentBranch: "Electronics",
    anonymous: true,
    roundReached: 3,
    totalRounds: 4,
    result: "pending",
    difficulty: 4,
    helpfulVotes: 12,
    rating: 4,
    date: "3 days ago",
    preview: "Currently in the final round. The process has been smooth so far. Technical rounds focused on...",
    tags: ["Technical", "Problem Solving", "Communication"],
    company: "Google",
    role: "Software Engineer",
  },
  {
    id: "4",
    studentYear: "2023",
    studentBranch: "Computer Science",
    anonymous: false,
    roundReached: 4,
    totalRounds: 4,
    result: "selected",
    difficulty: 3,
    helpfulVotes: 31,
    rating: 5,
    date: "2 weeks ago",
    preview: "Amazing experience! The interviewers were very supportive. Focus on fundamentals and practice...",
    tags: ["Fundamentals", "Practice", "Behavioral"],
    company: "Google",
    role: "Product Manager",
  },
  {
    id: "5",
    studentYear: "2022",
    studentBranch: "Mechanical",
    anonymous: false,
    roundReached: 1,
    totalRounds: 4,
    result: "rejected",
    difficulty: 4,
    helpfulVotes: 8,
    rating: 3,
    date: "1 month ago",
    preview: "Didn't clear the first round. The aptitude test was quite challenging. Need to prepare more on...",
    tags: ["Aptitude", "Preparation", "Time Management"],
    company: "Google",
    role: "Business Analyst",
  },
]

export default function CompanyDetailPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedFilter, setSelectedFilter] = useState("all")
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedBranch, setSelectedBranch] = useState("all")
  const [selectedResult, setSelectedResult] = useState("all")
  const [sortBy, setSortBy] = useState("recent")
  const [showFilters, setShowFilters] = useState(false)
  const [visibleExperiences, setVisibleExperiences] = useState(3)

  const filteredExperiences = useMemo(() => {
    let filtered = mockExperiences

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(
        (exp) =>
          exp.preview.toLowerCase().includes(searchQuery.toLowerCase()) ||
          exp.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
          exp.role.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Round filter
    if (selectedFilter !== "all") {
      if (selectedFilter === "selected") {
        filtered = filtered.filter((exp) => exp.result === "selected")
      } else if (selectedFilter.startsWith("round")) {
        const roundNum = Number.parseInt(selectedFilter.replace("round", ""))
        filtered = filtered.filter((exp) => exp.roundReached >= roundNum)
      }
    }

    // Year filter
    if (selectedYear !== "all") {
      filtered = filtered.filter((exp) => exp.studentYear === selectedYear)
    }

    // Branch filter
    if (selectedBranch !== "all") {
      filtered = filtered.filter((exp) => exp.studentBranch === selectedBranch)
    }

    // Result filter
    if (selectedResult !== "all") {
      filtered = filtered.filter((exp) => exp.result === selectedResult)
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "helpful":
          return b.helpfulVotes - a.helpfulVotes
        case "rating":
          return b.rating - a.rating
        case "recent":
        default:
          return new Date(b.date).getTime() - new Date(a.date).getTime()
      }
    })

    return filtered
  }, [searchQuery, selectedFilter, selectedYear, selectedBranch, selectedResult, sortBy])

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

  const loadMore = () => {
    setVisibleExperiences((prev) => prev + 3)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center mb-6">
            <Link href="/browse" className="flex items-center text-gray-600 hover:text-gray-900 mr-4">
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Browse
            </Link>
            <div className="flex items-center space-x-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold"
                style={{ backgroundColor: companyData.brandColor }}
              >
                {companyData.logo}
              </div>
              <div>
                <div className="flex items-center space-x-3 mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">{companyData.name}</h1>
                  <Badge className={cn("text-xs font-medium border", getTierColor(companyData.tier))}>
                    {companyData.tier}
                  </Badge>
                </div>
                <div className="flex items-center space-x-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    Last visited: {companyData.visitHistory.lastVisit}
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    Next visit: {companyData.visitHistory.nextVisit}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Users className="w-8 h-8 text-blue-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{companyData.stats.totalApplications}</div>
                <div className="text-sm text-gray-600">Total Applications</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Target className="w-8 h-8 text-green-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {companyData.stats.interviewCalls}
                  <span className="text-sm text-green-600 ml-1">
                    ({Math.round((companyData.stats.interviewCalls / companyData.stats.totalApplications) * 100)}%)
                  </span>
                </div>
                <div className="text-sm text-gray-600">Interview Calls</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Award className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">
                  {companyData.stats.finalSelections}
                  <span className="text-sm text-purple-600 ml-1">
                    ({Math.round((companyData.stats.finalSelections / companyData.stats.interviewCalls) * 100)}%)
                  </span>
                </div>
                <div className="text-sm text-gray-600">Final Selections</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
                <div className="text-2xl font-bold text-gray-900">{companyData.stats.averagePackage}</div>
                <div className="text-sm text-gray-600">Average Package</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Round-wise Statistics */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center">
              <BarChart3 className="w-5 h-5 mr-2" />
              Round-wise Statistics
            </CardTitle>
          </CardHeader>
          <CardContent>
            <FunnelChart data={companyData.roundStats} brandColor={companyData.brandColor} />
          </CardContent>
        </Card>

        {/* Filters */}
        <div className="mb-6">
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search experiences, tags, or roles..."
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

          {/* Filter Tabs */}
          <div className={cn("space-y-4", showFilters ? "block" : "hidden md:block")}>
            {/* Experience Type Filters */}
            <div className="flex flex-wrap gap-2">
              {[
                { id: "all", label: "All Experiences" },
                { id: "selected", label: "Selected" },
                { id: "round1", label: "Round 1" },
                { id: "round2", label: "Round 2" },
                { id: "round3", label: "Round 3" },
                { id: "round4", label: "Round 4" },
              ].map((filter) => (
                <Button
                  key={filter.id}
                  variant={selectedFilter === filter.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedFilter(filter.id)}
                  className={selectedFilter === filter.id ? "" : "bg-transparent"}
                >
                  {filter.label}
                </Button>
              ))}
            </div>

            {/* Additional Filters */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Years</option>
                <option value="2024">2024</option>
                <option value="2023">2023</option>
                <option value="2022">2022</option>
              </select>

              <select
                value={selectedBranch}
                onChange={(e) => setSelectedBranch(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Branches</option>
                <option value="Computer Science">Computer Science</option>
                <option value="Information Technology">Information Technology</option>
                <option value="Electronics">Electronics</option>
                <option value="Mechanical">Mechanical</option>
              </select>

              <select
                value={selectedResult}
                onChange={(e) => setSelectedResult(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="all">All Results</option>
                <option value="selected">Selected</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
              >
                <option value="recent">Most Recent</option>
                <option value="helpful">Most Helpful</option>
                <option value="rating">Highest Rating</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {Math.min(visibleExperiences, filteredExperiences.length)} of {filteredExperiences.length}{" "}
            experiences
          </p>
        </div>

        {/* Experiences List */}
        <div className="space-y-6">
          {filteredExperiences.slice(0, visibleExperiences).map((experience) => (
            <EnhancedExperienceCard key={experience.id} experience={experience} brandColor={companyData.brandColor} />
          ))}
        </div>

        {/* Load More */}
        {visibleExperiences < filteredExperiences.length && (
          <div className="text-center mt-8">
            <Button onClick={loadMore} variant="outline" className="bg-transparent">
              Load More Experiences
            </Button>
          </div>
        )}

        {/* No Results */}
        {filteredExperiences.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="w-16 h-16 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No experiences found</h3>
            <p className="text-gray-600 mb-4">Try adjusting your search or filter criteria</p>
            <Button
              onClick={() => {
                setSearchQuery("")
                setSelectedFilter("all")
                setSelectedYear("all")
                setSelectedBranch("all")
                setSelectedResult("all")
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

// Funnel Chart Component
function FunnelChart({
  data,
  brandColor,
}: { data: Array<{ round: string; students: number; percentage: number }>; brandColor: string }) {
  return (
    <div className="space-y-4">
      {data.map((item, index) => {
        const isFirst = index === 0
        const isLast = index === data.length - 1
        const width = isFirst ? 100 : (item.students / data[0].students) * 100

        return (
          <div key={item.round} className="group">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">{item.round}</span>
              <div className="flex items-center space-x-2">
                <span className="text-sm font-bold text-gray-900">{item.students}</span>
                {!isFirst && <span className="text-xs text-gray-500">({item.percentage}% conversion)</span>}
              </div>
            </div>
            <div className="relative">
              <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500 group-hover:opacity-80 flex items-center justify-center text-white text-sm font-medium"
                  style={{
                    width: `${width}%`,
                    backgroundColor: isLast ? "#10b981" : brandColor,
                  }}
                >
                  {item.students} students
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

// Enhanced Experience Card
function EnhancedExperienceCard({ experience, brandColor }: { experience: Experience; brandColor: string }) {
  const [expanded, setExpanded] = useState(false)

  const getResultIcon = (result: string) => {
    switch (result) {
      case "selected":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "rejected":
        return <XCircle className="w-4 h-4 text-red-600" />
      case "pending":
        return <AlertCircle className="w-4 h-4 text-orange-600" />
      default:
        return null
    }
  }

  const getResultColor = (result: string) => {
    switch (result) {
      case "selected":
        return "border-green-200 bg-green-50"
      case "rejected":
        return "border-red-200 bg-red-50"
      case "pending":
        return "border-orange-200 bg-orange-50"
      default:
        return "border-gray-200 bg-gray-50"
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("w-4 h-4", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")} />
    ))
  }

  const progressPercentage = (experience.roundReached / experience.totalRounds) * 100

  return (
    <Card className={cn("transition-all duration-300 hover:shadow-lg", getResultColor(experience.result))}>
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              {getResultIcon(experience.result)}
              <span className="font-medium text-gray-900 capitalize">{experience.result}</span>
            </div>
            {!experience.anonymous && (
              <div className="text-sm text-gray-600">
                {experience.studentYear} • {experience.studentBranch}
              </div>
            )}
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            {experience.date}
          </div>
        </div>

        {/* Role */}
        <div className="mb-3">
          <span className="text-lg font-semibold text-gray-900">{experience.role}</span>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-600">
              Reached Round {experience.roundReached} of {experience.totalRounds}
            </span>
            <span className="text-sm font-medium text-gray-900">{Math.round(progressPercentage)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full transition-all duration-300"
              style={{
                width: `${progressPercentage}%`,
                backgroundColor: experience.result === "selected" ? "#10b981" : brandColor,
              }}
            />
          </div>
        </div>

        {/* Preview */}
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          {expanded ? experience.preview : `${experience.preview.substring(0, 150)}...`}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {experience.tags.slice(0, 3).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
          {experience.tags.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{experience.tags.length - 3} more
            </Badge>
          )}
        </div>

        {/* Bottom Stats */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {/* Difficulty and Rating */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-600">Difficulty:</span>
              {renderStars(experience.difficulty)}
            </div>
            <div className="flex items-center space-x-1">
              <span className="text-xs text-gray-600">Rating:</span>
              {renderStars(experience.rating)}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-1 text-gray-600">
              <ThumbsUp className="w-4 h-4" />
              <span className="text-sm">{experience.helpfulVotes}</span>
            </div>
            <button
              onClick={() => setExpanded(!expanded)}
              className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors"
            >
              {expanded ? "Show Less" : "Read More"}
            </button>
            <button className="text-gray-400 hover:text-blue-600 transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
