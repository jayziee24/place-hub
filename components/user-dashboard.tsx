"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  User,
  Award,
  Eye,
  ThumbsUp,
  MessageSquare,
  TrendingUp,
  Users,
  Calendar,
  Target,
  Bell,
  Settings,
  Edit,
  Copy,
  Share2,
  Sun,
  Moon,
  Menu,
  X,
  Plus,
  BarChart3,
  Heart,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface UserProfile {
  name: string
  rollNumber: string
  branch: string
  year: string
  cgpa: string
  avatar: string
}

interface UserStats {
  experiencesShared: number
  peopleHelped: number
  helpfulVotes: number
  totalViews: number
}

interface Achievement {
  id: string
  title: string
  description: string
  icon: any
  earned: boolean
  earnedDate?: string
}

interface Experience {
  id: string
  company: string
  role: string
  result: "selected" | "rejected" | "pending"
  status: "published" | "under-review" | "needs-update"
  views: number
  helpfulVotes: number
  comments: number
  date: string
  preview: string
}

interface Opportunity {
  id: string
  company: string
  logo: string
  brandColor: string
  visitDate: string
  deadline: string
  matchPercentage: number
  roles: string[]
}

interface ActivityItem {
  id: string
  type: "interaction" | "new-experience" | "thank-you" | "weekly-summary"
  title: string
  description: string
  time: string
  company?: string
  user?: string
}

// Mock data
const userProfile: UserProfile = {
  name: "Arjun Sharma",
  rollNumber: "20CS3045",
  branch: "Computer Science",
  year: "2024",
  cgpa: "8.7",
  avatar: "AS",
}

const userStats: UserStats = {
  experiencesShared: 3,
  peopleHelped: 127,
  helpfulVotes: 45,
  totalViews: 2340,
}

const achievements: Achievement[] = [
  {
    id: "first-experience",
    title: "First Experience",
    description: "Shared your first interview experience",
    icon: Award,
    earned: true,
    earnedDate: "March 2024",
  },
  {
    id: "helpful-contributor",
    title: "Helpful Contributor",
    description: "Received 25+ helpful votes",
    icon: ThumbsUp,
    earned: true,
    earnedDate: "April 2024",
  },
  {
    id: "top-writer",
    title: "Top Writer",
    description: "One of the most viewed experiences this month",
    icon: Edit,
    earned: true,
    earnedDate: "May 2024",
  },
  {
    id: "mentor",
    title: "Mentor",
    description: "Help 100+ students with your experiences",
    icon: Users,
    earned: false,
  },
  {
    id: "expert",
    title: "Subject Expert",
    description: "Receive 100+ helpful votes",
    icon: Star,
    earned: false,
  },
]

const userExperiences: Experience[] = [
  {
    id: "1",
    company: "Google",
    role: "Software Engineer",
    result: "selected",
    status: "published",
    views: 1240,
    helpfulVotes: 28,
    comments: 15,
    date: "2 weeks ago",
    preview: "Great experience! The coding rounds were challenging but fair. System design round was the key...",
  },
  {
    id: "2",
    company: "Microsoft",
    role: "Product Manager",
    result: "rejected",
    status: "published",
    views: 856,
    helpfulVotes: 12,
    comments: 8,
    date: "1 month ago",
    preview: "Tough interview process but learned a lot. The behavioral rounds were quite intensive...",
  },
  {
    id: "3",
    company: "Amazon",
    role: "Data Scientist",
    result: "pending",
    status: "under-review",
    views: 244,
    helpfulVotes: 5,
    comments: 3,
    date: "3 days ago",
    preview: "Currently waiting for results. The technical rounds focused heavily on machine learning concepts...",
  },
]

const upcomingOpportunities: Opportunity[] = [
  {
    id: "1",
    company: "Adobe",
    logo: "A",
    brandColor: "#FF0000",
    visitDate: "May 15, 2024",
    deadline: "May 10, 2024",
    matchPercentage: 82,
    roles: ["Software Engineer", "UI/UX Designer"],
  },
  {
    id: "2",
    company: "Salesforce",
    logo: "S",
    brandColor: "#00A1E0",
    visitDate: "May 20, 2024",
    deadline: "May 15, 2024",
    matchPercentage: 76,
    roles: ["Software Engineer", "Product Manager"],
  },
  {
    id: "3",
    company: "Uber",
    logo: "U",
    brandColor: "#000000",
    visitDate: "May 25, 2024",
    deadline: "May 20, 2024",
    matchPercentage: 68,
    roles: ["Backend Engineer", "Data Engineer"],
  },
]

const activityFeed: ActivityItem[] = [
  {
    id: "1",
    type: "thank-you",
    title: "Thank you message",
    description: "Ravi Kumar: 'Your Google experience helped me get selected! 🎉'",
    time: "2 hours ago",
    company: "Google",
    user: "Ravi Kumar",
  },
  {
    id: "2",
    type: "interaction",
    title: "Helpful vote",
    description: "Priya Singh found your Microsoft experience helpful",
    time: "5 hours ago",
    company: "Microsoft",
    user: "Priya Singh",
  },
  {
    id: "3",
    type: "new-experience",
    title: "New experience",
    description: "New Google SDE experience from CS 2023 batch",
    time: "1 day ago",
    company: "Google",
  },
  {
    id: "4",
    type: "weekly-summary",
    title: "Weekly Summary",
    description: "156 new views, 12 helpful votes, 8 comments on your experiences",
    time: "3 days ago",
  },
]

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [darkMode, setDarkMode] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "under-review":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "needs-update":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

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

  const tabs = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "experiences", label: "My Experiences", icon: Edit },
    { id: "opportunities", label: "Opportunities", icon: Target },
    { id: "activity", label: "Activity", icon: Bell },
  ]

  return (
    <div className={cn("min-h-screen bg-gray-50 transition-colors", darkMode && "dark bg-gray-900")}>
      {/* Mobile Header */}
      <div className="lg:hidden bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <Menu className="w-5 h-5" />
            </button>
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">P</span>
              </div>
              <span className="text-lg font-bold text-gray-900 dark:text-white">PlaceHub</span>
            </Link>
          </div>
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <div
          className={cn(
            "fixed inset-y-0 left-0 z-50 w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 transform transition-transform lg:translate-x-0 lg:static lg:inset-0",
            sidebarOpen ? "translate-x-0" : "-translate-x-full",
          )}
        >
          {/* Mobile Sidebar Header */}
          <div className="lg:hidden flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
            <span className="text-lg font-semibold text-gray-900 dark:text-white">Dashboard</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6">
            {/* User Profile */}
            <div className="flex items-center space-x-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                {userProfile.avatar}
              </div>
              <div>
                <h2 className="font-semibold text-gray-900 dark:text-white">{userProfile.name}</h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">{userProfile.rollNumber}</p>
                <p className="text-xs text-gray-500 dark:text-gray-500">
                  {userProfile.branch} • {userProfile.year}
                </p>
              </div>
            </div>

            {/* Welcome Message */}
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-lg p-4 mb-6">
              <h3 className="font-medium text-gray-900 dark:text-white mb-1">
                Welcome back, {userProfile.name.split(" ")[0]}!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">Ready to help more juniors?</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-lg font-bold text-gray-900 dark:text-white">{userStats.experiencesShared}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Shared</div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-lg font-bold text-gray-900 dark:text-white">{userStats.peopleHelped}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Helped</div>
              </div>
              <div className="text-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="text-lg font-bold text-gray-900 dark:text-white">{userStats.helpfulVotes}</div>
                <div className="text-xs text-gray-600 dark:text-gray-400">Votes</div>
              </div>
            </div>

            {/* Achievement Badges */}
            <div className="mb-6">
              <h3 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Achievements</h3>
              <div className="flex flex-wrap gap-2">
                {achievements
                  .filter((a) => a.earned)
                  .map((achievement) => (
                    <div
                      key={achievement.id}
                      className="flex items-center space-x-2 bg-yellow-50 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-200 px-2 py-1 rounded-full text-xs"
                      title={achievement.description}
                    >
                      <achievement.icon className="w-3 h-3" />
                      <span>{achievement.title}</span>
                    </div>
                  ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-2">
              <Link href="/share">
                <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                  <Plus className="w-4 h-4 mr-2" />
                  Share New Experience
                </Button>
              </Link>
              <Button variant="outline" className="w-full bg-transparent">
                <User className="w-4 h-4 mr-2" />
                Update Profile
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Target className="w-4 h-4 mr-2" />
                Set Placement Goals
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <BarChart3 className="w-4 h-4 mr-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="w-full bg-transparent">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>

            {/* Dark Mode Toggle - Desktop */}
            <div className="hidden lg:block mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              >
                {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Sidebar Overlay */}
        {sidebarOpen && (
          <div className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          {/* Desktop Header */}
          <div className="hidden lg:block bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
                <p className="text-gray-600 dark:text-gray-400">Track your placement journey and help others</p>
              </div>
              <div className="flex items-center space-x-4">
                <Link href="/" className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-sm">P</span>
                  </div>
                  <span className="text-lg font-bold text-gray-900 dark:text-white">PlaceHub</span>
                </Link>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
            <div className="px-4 lg:px-6">
              <div className="flex space-x-8 overflow-x-auto">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center space-x-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap",
                      activeTab === tab.id
                        ? "border-blue-500 text-blue-600 dark:text-blue-400"
                        : "border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300",
                    )}
                  >
                    <tab.icon className="w-4 h-4" />
                    <span>{tab.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="p-4 lg:p-6">
            {activeTab === "overview" && <OverviewTab />}
            {activeTab === "experiences" && <ExperiencesTab />}
            {activeTab === "opportunities" && <OpportunitiesTab />}
            {activeTab === "activity" && <ActivityTab />}
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-4 gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex flex-col items-center py-2 px-1",
                activeTab === tab.id ? "text-blue-600 dark:text-blue-400" : "text-gray-500 dark:text-gray-400",
              )}
            >
              <tab.icon className="w-5 h-5 mb-1" />
              <span className="text-xs">{tab.label.split(" ")[0]}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Overview Tab Component
function OverviewTab() {
  return (
    <div className="space-y-6">
      {/* My Impact Widget */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            My Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{userStats.totalViews.toLocaleString()}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Total Views</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{userStats.peopleHelped}</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Students Helped</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">Google SDE</div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Most Viewed Experience</div>
            </div>
          </div>

          <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
            <div className="flex items-start space-x-3">
              <Heart className="w-5 h-5 text-green-600 mt-0.5" />
              <div>
                <h4 className="font-medium text-green-900 dark:text-green-100">Recent Thank You</h4>
                <p className="text-sm text-green-700 dark:text-green-200 mt-1">
                  "Your Google experience helped me prepare for system design. Got selected at Microsoft! 🎉" - Priya S.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Personalized Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Companies You Might Like</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Meta", match: 85, logo: "F", color: "#1877F2" },
              { name: "Netflix", match: 78, logo: "N", color: "#E50914" },
              { name: "Spotify", match: 72, logo: "S", color: "#1DB954" },
            ].map((company) => (
              <div
                key={company.name}
                className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
              >
                <div className="flex items-center space-x-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold text-sm"
                    style={{ backgroundColor: company.color }}
                  >
                    {company.logo}
                  </div>
                  <span className="font-medium text-gray-900 dark:text-white">{company.name}</span>
                </div>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {company.match}% match
                </Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Placement Insights</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-600 dark:text-gray-400">Your Success Rate</span>
                <span className="font-medium">67%</span>
              </div>
              <Progress value={67} className="h-2" />
              <p className="text-xs text-gray-500 mt-1">22% above branch average</p>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Top Skills Mentioned</h4>
              <div className="flex flex-wrap gap-2">
                {["System Design", "Problem Solving", "Communication"].map((skill) => (
                  <Badge key={skill} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Expected Salary Range</h4>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Service Based</span>
                  <span>₹18-25L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Product Based</span>
                  <span>₹25-35L</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">FAANG</span>
                  <span>₹35-50L</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Experiences Tab Component
function ExperiencesTab() {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "published":
        return "bg-green-100 text-green-800 border-green-200"
      case "under-review":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "needs-update":
        return "bg-red-100 text-red-800 border-red-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">My Experiences</h2>
        <Link href="/share">
          <Button className="bg-blue-600 hover:bg-blue-700">
            <Plus className="w-4 h-4 mr-2" />
            Share New Experience
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {userExperiences.map((experience) => (
          <Card key={experience.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  {getResultIcon(experience.result)}
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {experience.company} - {experience.role}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400 capitalize">
                      {experience.result} • {experience.date}
                    </p>
                  </div>
                </div>
                <Badge className={cn("text-xs font-medium border", getStatusColor(experience.status))}>
                  {experience.status.replace("-", " ")}
                </Badge>
              </div>

              <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">{experience.preview}</p>

              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
                  <div className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{experience.views}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{experience.helpfulVotes}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <MessageSquare className="w-4 h-4" />
                    <span>{experience.comments}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Edit className="w-4 h-4 mr-1" />
                    Edit
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Copy className="w-4 h-4 mr-1" />
                    Duplicate
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent">
                    <Share2 className="w-4 h-4 mr-1" />
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}

// Opportunities Tab Component
function OpportunitiesTab() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Upcoming Opportunities</h2>
        <p className="text-gray-600 dark:text-gray-400">Companies visiting soon that match your profile</p>
      </div>

      <div className="space-y-4">
        {upcomingOpportunities.map((opportunity) => (
          <Card key={opportunity.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold"
                    style={{ backgroundColor: opportunity.brandColor }}
                  >
                    {opportunity.logo}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white text-lg">{opportunity.company}</h3>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {opportunity.roles.map((role) => (
                        <Badge key={role} variant="secondary" className="text-xs">
                          {role}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
                <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                  {opportunity.matchPercentage}% match
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2 text-sm">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-400">Visit Date:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{opportunity.visitDate}</span>
                </div>
                <div className="flex items-center space-x-2 text-sm">
                  <Clock className="w-4 h-4 text-gray-400" />
                  <span className="text-gray-600 dark:text-gray-400">Deadline:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{opportunity.deadline}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600 dark:text-gray-400">Based on your CS background and 8.7 CGPA</div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm" className="bg-transparent">
                    View Details
                  </Button>
                  <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                    Set Reminder
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Preparation Recommendations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start space-x-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">Adobe Interview Prep</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Focus on UI/UX design principles and JavaScript fundamentals. 82% of selected candidates had strong
                  design portfolio.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">Salesforce Preparation</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Review cloud computing concepts and CRM basics. Practice behavioral questions using STAR method.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Activity Tab Component
function ActivityTab() {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case "thank-you":
        return <Heart className="w-4 h-4 text-red-500" />
      case "interaction":
        return <ThumbsUp className="w-4 h-4 text-blue-500" />
      case "new-experience":
        return <Plus className="w-4 h-4 text-green-500" />
      case "weekly-summary":
        return <BarChart3 className="w-4 h-4 text-purple-500" />
      default:
        return <Bell className="w-4 h-4 text-gray-500" />
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Activity Feed</h2>
        <p className="text-gray-600 dark:text-gray-400">Recent interactions and updates</p>
      </div>

      <div className="space-y-4">
        {activityFeed.map((item) => (
          <Card key={item.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start space-x-3">
                <div className="flex-shrink-0 mt-1">{getActivityIcon(item.type)}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">{item.title}</h4>
                    <span className="text-xs text-gray-500 dark:text-gray-400">{item.time}</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{item.description}</p>
                  {item.company && (
                    <Badge variant="secondary" className="text-xs mt-2">
                      {item.company}
                    </Badge>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-lg">This Week's Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">156</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">New Views</div>
            </div>
            <div className="text-center p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <div className="text-2xl font-bold text-green-600">12</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Helpful Votes</div>
            </div>
            <div className="text-center p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">8</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Comments</div>
            </div>
            <div className="text-center p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">3</div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Thank You</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
