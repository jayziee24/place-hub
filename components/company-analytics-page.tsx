"use client"

import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts"
import {
  TrendingUp,
  TrendingDown,
  Users,
  Target,
  Award,
  BookOpen,
  Clock,
  Download,
  Filter,
  ArrowLeft,
  BarChart3,
  PieChartIcon,
  Activity,
  Calendar,
  GraduationCap,
  Lightbulb,
  Star,
  Code,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

// Mock data interfaces
interface CompanyAnalytics {
  companyId: string
  companyName: string
  brandColor: string
  overviewMetrics: {
    successRateTrend: Array<{ year: string; rate: number }>
    salaryProgression: Array<{ year: string; salary: number }>
    applicationToSelectionRatio: number
    commonFailureRounds: Array<{ round: string; percentage: number; color: string }>
  }
  roundWisePerformance: {
    funnelData: Array<{ stage: string; students: number; percentage: number }>
    industryAverage?: Array<{ stage: string; percentage: number }>
  }
  questionAnalysis: {
    frequentQuestions: Array<{ question: string; frequency: number; difficulty: number; type: string }>
    difficultyDistribution: Array<{ difficulty: string; count: number }>
    trendingQuestions: Array<{ question: string; trend: "up" | "down" | "stable"; change: number }>
    successRateByType: Array<{ type: string; successRate: number; totalQuestions: number }>
  }
  demographics: {
    successByBranch: Array<{ branch: string; successRate: number; totalApplications: number }>
    performanceByYear: Array<{ year: string; successRate: number; applications: number }>
    cgpaDistribution: Array<{ range: string; selected: number; total: number }>
    preparationTimeCorrelation: Array<{ timeRange: string; successRate: number; count: number }>
  }
  temporalTrends: {
    seasonalTrends: Array<{ month: string; applications: number; successRate: number }>
    hiringVolume: Array<{ year: string; hired: number; applications: number }>
    salaryTrend: Array<{ year: string; minSalary: number; maxSalary: number; avgSalary: number }>
  }
  preparationInsights: {
    resources: Array<{ name: string; mentions: number; successRate: number; type: string }>
    avgPreparationTime: { selected: number; rejected: number }
    keySkills: Array<{ skill: string; correlation: number; mentions: number }>
    tips: Array<{ tip: string; mentions: number; author: string }>
  }
}

// Mock data
const mockAnalytics: CompanyAnalytics = {
  companyId: "google",
  companyName: "Google",
  brandColor: "#4285F4",
  overviewMetrics: {
    successRateTrend: [
      { year: "2022", rate: 12 },
      { year: "2023", rate: 15 },
      { year: "2024", rate: 18 },
    ],
    salaryProgression: [
      { year: "2022", salary: 22 },
      { year: "2023", salary: 26 },
      { year: "2024", salary: 32 },
    ],
    applicationToSelectionRatio: 18,
    commonFailureRounds: [
      { round: "Technical Round 1", percentage: 35, color: "#ef4444" },
      { round: "System Design", percentage: 28, color: "#f97316" },
      { round: "Technical Round 2", percentage: 22, color: "#eab308" },
      { round: "Behavioral", percentage: 15, color: "#22c55e" },
    ],
  },
  roundWisePerformance: {
    funnelData: [
      { stage: "Applied", students: 156, percentage: 100 },
      { stage: "Online Assessment", students: 89, percentage: 57 },
      { stage: "Technical Round 1", students: 52, percentage: 58 },
      { stage: "Technical Round 2", students: 31, percentage: 60 },
      { stage: "System Design", students: 22, percentage: 71 },
      { stage: "Final Interview", students: 18, percentage: 82 },
      { stage: "Selected", students: 12, percentage: 67 },
    ],
    industryAverage: [
      { stage: "Applied", percentage: 100 },
      { stage: "Online Assessment", percentage: 45 },
      { stage: "Technical Round 1", percentage: 65 },
      { stage: "Technical Round 2", percentage: 55 },
      { stage: "System Design", percentage: 60 },
      { stage: "Final Interview", percentage: 75 },
      { stage: "Selected", percentage: 70 },
    ],
  },
  questionAnalysis: {
    frequentQuestions: [
      { question: "Implement LRU Cache", frequency: 23, difficulty: 4, type: "Coding" },
      { question: "Design URL Shortener", frequency: 18, difficulty: 4, type: "System Design" },
      { question: "Tell me about yourself", frequency: 45, difficulty: 2, type: "Behavioral" },
      { question: "Binary Tree Maximum Path Sum", frequency: 15, difficulty: 5, type: "Coding" },
      { question: "Why Google?", frequency: 42, difficulty: 2, type: "Behavioral" },
      { question: "Design Chat Application", frequency: 12, difficulty: 5, type: "System Design" },
      { question: "Two Sum Problem", frequency: 28, difficulty: 2, type: "Coding" },
      { question: "Describe a challenging project", frequency: 35, difficulty: 3, type: "Behavioral" },
      { question: "Design Distributed Cache", frequency: 8, difficulty: 5, type: "System Design" },
      { question: "Merge K Sorted Lists", frequency: 14, difficulty: 4, type: "Coding" },
    ],
    difficultyDistribution: [
      { difficulty: "Easy (1-2)", count: 45 },
      { difficulty: "Medium (3)", count: 78 },
      { difficulty: "Hard (4-5)", count: 52 },
    ],
    trendingQuestions: [
      { question: "Design Microservices Architecture", trend: "up", change: 150 },
      { question: "Implement Rate Limiter", trend: "up", change: 80 },
      { question: "Design Real-time Analytics", trend: "up", change: 60 },
      { question: "Classic DP Problems", trend: "down", change: -30 },
      { question: "Basic Tree Traversals", trend: "down", change: -45 },
    ],
    successRateByType: [
      { type: "Coding", successRate: 65, totalQuestions: 89 },
      { type: "System Design", successRate: 45, totalQuestions: 34 },
      { type: "Behavioral", successRate: 78, totalQuestions: 67 },
      { type: "Technical", successRate: 58, totalQuestions: 23 },
    ],
  },
  demographics: {
    successByBranch: [
      { branch: "Computer Science", successRate: 22, totalApplications: 89 },
      { branch: "Information Technology", successRate: 18, totalApplications: 45 },
      { branch: "Electronics & Communication", successRate: 12, totalApplications: 34 },
      { branch: "Electrical Engineering", successRate: 8, totalApplications: 23 },
      { branch: "Mechanical Engineering", successRate: 5, totalApplications: 18 },
    ],
    performanceByYear: [
      { year: "2024", successRate: 20, applications: 89 },
      { year: "2023", successRate: 16, applications: 67 },
      { year: "2022", successRate: 14, applications: 45 },
      { year: "2021", successRate: 12, applications: 34 },
    ],
    cgpaDistribution: [
      { range: "9.0-10.0", selected: 8, total: 12 },
      { range: "8.5-8.9", selected: 15, total: 28 },
      { range: "8.0-8.4", selected: 12, total: 35 },
      { range: "7.5-7.9", selected: 8, total: 42 },
      { range: "7.0-7.4", selected: 3, total: 39 },
    ],
    preparationTimeCorrelation: [
      { timeRange: "< 1 month", successRate: 8, count: 23 },
      { timeRange: "1-2 months", successRate: 15, count: 45 },
      { timeRange: "2-3 months", successRate: 28, count: 67 },
      { timeRange: "3-6 months", successRate: 35, count: 34 },
      { timeRange: "> 6 months", successRate: 42, count: 18 },
    ],
  },
  temporalTrends: {
    seasonalTrends: [
      { month: "Jan", applications: 12, successRate: 15 },
      { month: "Feb", applications: 18, successRate: 18 },
      { month: "Mar", applications: 45, successRate: 22 },
      { month: "Apr", applications: 23, successRate: 20 },
      { month: "May", applications: 8, successRate: 12 },
      { month: "Jun", applications: 15, successRate: 16 },
      { month: "Jul", applications: 34, successRate: 25 },
      { month: "Aug", applications: 67, successRate: 28 },
      { month: "Sep", applications: 89, successRate: 32 },
      { month: "Oct", applications: 56, successRate: 24 },
      { month: "Nov", applications: 23, successRate: 18 },
      { month: "Dec", applications: 6, successRate: 10 },
    ],
    hiringVolume: [
      { year: "2020", hired: 8, applications: 89 },
      { year: "2021", hired: 12, applications: 134 },
      { year: "2022", hired: 15, applications: 156 },
      { year: "2023", hired: 18, applications: 178 },
      { year: "2024", hired: 22, applications: 203 },
    ],
    salaryTrend: [
      { year: "2020", minSalary: 18, maxSalary: 28, avgSalary: 22 },
      { year: "2021", minSalary: 20, maxSalary: 32, avgSalary: 25 },
      { year: "2022", minSalary: 22, maxSalary: 35, avgSalary: 28 },
      { year: "2023", minSalary: 25, maxSalary: 40, avgSalary: 32 },
      { year: "2024", minSalary: 28, maxSalary: 45, avgSalary: 36 },
    ],
  },
  preparationInsights: {
    resources: [
      { name: "LeetCode", mentions: 89, successRate: 68, type: "Practice Platform" },
      { name: "Cracking the Coding Interview", mentions: 67, successRate: 72, type: "Book" },
      { name: "System Design Interview", mentions: 45, successRate: 75, type: "Book" },
      { name: "InterviewBit", mentions: 34, successRate: 65, type: "Practice Platform" },
      { name: "Pramp", mentions: 28, successRate: 78, type: "Mock Interview" },
      { name: "GeeksforGeeks", mentions: 56, successRate: 62, type: "Learning Platform" },
      { name: "YouTube (Tech Channels)", mentions: 78, successRate: 58, type: "Video Content" },
      { name: "Coursera Algorithms", mentions: 23, successRate: 82, type: "Course" },
    ],
    avgPreparationTime: { selected: 4.2, rejected: 2.8 },
    keySkills: [
      { skill: "Data Structures & Algorithms", correlation: 0.85, mentions: 156 },
      { skill: "System Design", correlation: 0.78, mentions: 89 },
      { skill: "Problem Solving", correlation: 0.82, mentions: 134 },
      { skill: "Communication", correlation: 0.75, mentions: 98 },
      { skill: "JavaScript/Python", correlation: 0.68, mentions: 112 },
      { skill: "Database Design", correlation: 0.65, mentions: 67 },
    ],
    tips: [
      { tip: "Practice explaining your thought process out loud", mentions: 45, author: "Selected Candidate" },
      { tip: "Focus on system design fundamentals", mentions: 38, author: "Selected Candidate" },
      { tip: "Don't rush to code, clarify requirements first", mentions: 42, author: "Selected Candidate" },
      { tip: "Prepare behavioral questions with STAR method", mentions: 35, author: "Selected Candidate" },
      { tip: "Mock interviews are crucial for confidence", mentions: 29, author: "Selected Candidate" },
    ],
  },
}

export default function CompanyAnalyticsPage() {
  const [selectedYear, setSelectedYear] = useState("all")
  const [selectedBranch, setSelectedBranch] = useState("all")
  const [selectedResult, setSelectedResult] = useState("all")
  const [activeTab, setActiveTab] = useState("overview")

  const filteredData = useMemo(() => {
    // In a real app, this would filter the data based on selected filters
    return mockAnalytics
  }, [selectedYear, selectedBranch, selectedResult])

  const exportData = (format: "csv" | "image") => {
    if (format === "csv") {
      // Mock CSV export
      alert("CSV export functionality would be implemented here")
    } else {
      // Mock image export
      alert("Chart image export functionality would be implemented here")
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-4">
              <Link href="/browse-companies" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back to Companies
              </Link>
              <div className="flex items-center space-x-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white text-lg font-bold"
                  style={{ backgroundColor: filteredData.brandColor }}
                >
                  G
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">{filteredData.companyName} Analytics</h1>
                  <p className="text-gray-600">Comprehensive placement insights and trends</p>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <Button variant="outline" onClick={() => exportData("csv")} className="bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export CSV
              </Button>
              <Button variant="outline" onClick={() => exportData("image")} className="bg-transparent">
                <Download className="w-4 h-4 mr-2" />
                Export Charts
              </Button>
            </div>
          </div>

          {/* Filters */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">Filters:</span>
            </div>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedBranch} onValueChange={setSelectedBranch}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Branch" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Branches</SelectItem>
                <SelectItem value="cse">Computer Science</SelectItem>
                <SelectItem value="it">Information Technology</SelectItem>
                <SelectItem value="ece">Electronics & Communication</SelectItem>
              </SelectContent>
            </Select>
            <Select value={selectedResult} onValueChange={setSelectedResult}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Result" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Results</SelectItem>
                <SelectItem value="selected">Selected</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="rounds">Rounds</TabsTrigger>
            <TabsTrigger value="questions">Questions</TabsTrigger>
            <TabsTrigger value="demographics">Demographics</TabsTrigger>
            <TabsTrigger value="trends">Trends</TabsTrigger>
            <TabsTrigger value="preparation">Preparation</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <OverviewMetrics data={filteredData.overviewMetrics} brandColor={filteredData.brandColor} />
          </TabsContent>

          {/* Round Performance Tab */}
          <TabsContent value="rounds" className="space-y-6">
            <RoundWisePerformance data={filteredData.roundWisePerformance} brandColor={filteredData.brandColor} />
          </TabsContent>

          {/* Question Analysis Tab */}
          <TabsContent value="questions" className="space-y-6">
            <QuestionAnalysis data={filteredData.questionAnalysis} brandColor={filteredData.brandColor} />
          </TabsContent>

          {/* Demographics Tab */}
          <TabsContent value="demographics" className="space-y-6">
            <StudentDemographics data={filteredData.demographics} brandColor={filteredData.brandColor} />
          </TabsContent>

          {/* Temporal Trends Tab */}
          <TabsContent value="trends" className="space-y-6">
            <TemporalTrends data={filteredData.temporalTrends} brandColor={filteredData.brandColor} />
          </TabsContent>

          {/* Preparation Insights Tab */}
          <TabsContent value="preparation" className="space-y-6">
            <PreparationInsights data={filteredData.preparationInsights} brandColor={filteredData.brandColor} />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}

// Overview Metrics Component
function OverviewMetrics({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <TrendingUp className="w-4 h-4 mr-2" />
              Success Rate Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 mb-2">18%</div>
            <div className="text-sm text-green-600 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +3% from last year
            </div>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.successRateTrend}>
                  <Line type="monotone" dataKey="rate" stroke={brandColor} strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <Award className="w-4 h-4 mr-2" />
              Average Salary
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900 mb-2">₹32 LPA</div>
            <div className="text-sm text-green-600 flex items-center">
              <TrendingUp className="w-3 h-3 mr-1" />
              +23% from last year
            </div>
            <div className="mt-4 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.salaryProgression}>
                  <Bar dataKey="salary" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <Target className="w-4 h-4 mr-2" />
              Selection Ratio
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-gray-900 mb-2">{data.applicationToSelectionRatio}%</div>
            <div className="text-sm text-gray-600">Applications to selections</div>
            <div className="mt-4">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="h-2 rounded-full"
                  style={{ width: `${data.applicationToSelectionRatio}%`, backgroundColor: brandColor }}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center">
              <PieChartIcon className="w-4 h-4 mr-2" />
              Common Failure Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold text-gray-900 mb-2">Technical Round 1</div>
            <div className="text-sm text-gray-600 mb-4">35% of failures</div>
            <div className="h-20">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.commonFailureRounds}
                    dataKey="percentage"
                    nameKey="round"
                    cx="50%"
                    cy="50%"
                    innerRadius={20}
                    outerRadius={35}
                    paddingAngle={2}
                  >
                    {data.commonFailureRounds.map((entry: any, index: number) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Success Rate Trend (3 Years)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={data.successRateTrend}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Line type="monotone" dataKey="rate" stroke={brandColor} strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Salary Progression</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.salaryProgression}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`₹${value} LPA`, "Average Salary"]} />
                  <Bar dataKey="salary" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Round-wise Performance Component
function RoundWisePerformance({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Interview Funnel Analysis
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.funnelData.map((stage: any, index: number) => {
              const width = (stage.students / data.funnelData[0].students) * 100
              const industryAvg = data.industryAverage?.find((avg: any) => avg.stage === stage.stage)

              return (
                <div key={stage.stage} className="group">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-bold text-gray-900">{stage.students} students</span>
                      {index > 0 && <span className="text-xs text-gray-500">({stage.percentage}% conversion)</span>}
                      {industryAvg && (
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-xs",
                            stage.percentage > industryAvg.percentage
                              ? "bg-green-100 text-green-800"
                              : "bg-red-100 text-red-800",
                          )}
                        >
                          Industry: {industryAvg.percentage}%
                        </Badge>
                      )}
                    </div>
                  </div>
                  <div className="relative">
                    <div className="w-full bg-gray-200 rounded-full h-8 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-500 group-hover:opacity-80 flex items-center justify-center text-white text-sm font-medium"
                        style={{
                          width: `${width}%`,
                          backgroundColor: index === data.funnelData.length - 1 ? "#10b981" : brandColor,
                        }}
                      >
                        {stage.students} students
                      </div>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Question Analysis Component
function QuestionAnalysis({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Frequent Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Code className="w-5 h-5 mr-2" />
              Most Frequently Asked Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.frequentQuestions.slice(0, 8).map((question: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{question.question}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {question.type}
                      </Badge>
                      <div className="flex items-center">
                        {Array.from({ length: 5 }, (_, i) => (
                          <Star
                            key={i}
                            className={cn(
                              "w-3 h-3",
                              i < question.difficulty ? "text-yellow-400 fill-current" : "text-gray-300",
                            )}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{question.frequency}</div>
                    <div className="text-xs text-gray-500">times</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Success Rate by Question Type */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Activity className="w-5 h-5 mr-2" />
              Success Rate by Question Type
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.successRateByType} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="type" type="category" width={100} />
                  <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                  <Bar dataKey="successRate" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Difficulty Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Question Difficulty Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.difficultyDistribution}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="difficulty" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="count" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Trending Questions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Trending Questions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.trendingQuestions.map((question: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{question.question}</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {question.trend === "up" ? (
                      <TrendingUp className="w-4 h-4 text-green-600" />
                    ) : question.trend === "down" ? (
                      <TrendingDown className="w-4 h-4 text-red-600" />
                    ) : (
                      <div className="w-4 h-4 bg-gray-400 rounded-full" />
                    )}
                    <span
                      className={cn(
                        "text-sm font-medium",
                        question.trend === "up"
                          ? "text-green-600"
                          : question.trend === "down"
                            ? "text-red-600"
                            : "text-gray-600",
                      )}
                    >
                      {question.change > 0 ? "+" : ""}
                      {question.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Student Demographics Component
function StudentDemographics({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Success Rate by Branch */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <GraduationCap className="w-5 h-5 mr-2" />
              Success Rate by Branch
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.successByBranch} layout="horizontal">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="branch" type="category" width={120} />
                  <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                  <Bar dataKey="successRate" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Performance by Year */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Performance by Graduation Year
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.performanceByYear}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                  <Bar dataKey="successRate" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CGPA Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>CGPA Distribution of Selected Candidates</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.cgpaDistribution.map((range: any, index: number) => {
                const percentage = (range.selected / range.total) * 100

                return (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">{range.range}</span>
                      <span className="text-sm text-gray-600">
                        {range.selected}/{range.total} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="h-2 rounded-full"
                        style={{ width: `${percentage}%`, backgroundColor: brandColor }}
                      />
                    </div>
                  </div>
                )
              })}
            </div>
          </CardContent>
        </Card>

        {/* Preparation Time Correlation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Clock className="w-5 h-5 mr-2" />
              Preparation Time vs Success Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.preparationTimeCorrelation}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="timeRange" />
                  <YAxis />
                  <Tooltip formatter={(value) => [`${value}%`, "Success Rate"]} />
                  <Bar dataKey="successRate" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

// Temporal Trends Component
function TemporalTrends({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Seasonal Trends */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Calendar className="w-5 h-5 mr-2" />
              Seasonal Application Trends
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.seasonalTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="applications" fill={brandColor} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Hiring Volume */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Users className="w-5 h-5 mr-2" />
              Hiring Volume Over Years
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={data.hiringVolume}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="year" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="hired" fill={brandColor} />
                  <Bar dataKey="applications" fill="#e5e7eb" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Trend */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Salary Trend Over Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.salaryTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="year" />
                <YAxis />
                <Tooltip formatter={(value) => [`₹${value} LPA`]} />
                <Legend />
                <Line type="monotone" dataKey="minSalary" stroke="#ef4444" name="Min Salary" />
                <Line type="monotone" dataKey="avgSalary" stroke={brandColor} name="Avg Salary" strokeWidth={3} />
                <Line type="monotone" dataKey="maxSalary" stroke="#22c55e" name="Max Salary" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

// Preparation Insights Component
function PreparationInsights({ data, brandColor }: { data: any; brandColor: string }) {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Most Mentioned Resources */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <BookOpen className="w-5 h-5 mr-2" />
              Most Mentioned Resources
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.resources.map((resource: any, index: number) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 text-sm">{resource.name}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <Badge variant="secondary" className="text-xs">
                        {resource.type}
                      </Badge>
                      <span className="text-xs text-green-600">{resource.successRate}% success rate</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-gray-900">{resource.mentions}</div>
                    <div className="text-xs text-gray-500">mentions</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Key Skills Correlation */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center">
              <Award className="w-5 h-5 mr-2" />
              Key Skills Correlation
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {data.keySkills.map((skill: any, index: number) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700">{skill.skill}</span>
                    <span className="text-sm text-gray-600">{(skill.correlation * 100).toFixed(0)}% correlation</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="h-2 rounded-full"
                      style={{ width: `${skill.correlation * 100}%`, backgroundColor: brandColor }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Preparation Time Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Average Preparation Time
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="text-center p-6 bg-green-50 rounded-lg">
              <div className="text-3xl font-bold text-green-600 mb-2">{data.avgPreparationTime.selected} months</div>
              <div className="text-sm text-gray-600">Selected Candidates</div>
            </div>
            <div className="text-center p-6 bg-red-50 rounded-lg">
              <div className="text-3xl font-bold text-red-600 mb-2">{data.avgPreparationTime.rejected} months</div>
              <div className="text-sm text-gray-600">Rejected Candidates</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Success Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Lightbulb className="w-5 h-5 mr-2" />
            Top Interview Tips from Selected Candidates
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {data.tips.map((tip: any, index: number) => (
              <div key={index} className="p-4 bg-blue-50 rounded-lg border-l-4 border-blue-400">
                <div className="font-medium text-gray-900 mb-2">"{tip.tip}"</div>
                <div className="flex items-center justify-between text-sm text-gray-600">
                  <span>— {tip.author}</span>
                  <span>{tip.mentions} mentions</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
