"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Switch } from "@/components/ui/switch"
import {
  ChevronLeft,
  ChevronRight,
  Building,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  Star,
  Upload,
  Plus,
  X,
  Save,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Users,
  FileText,
  Timer,
  Award,
  Eye,
  AlertCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface RoundData {
  id: string
  type: string
  duration: string
  description: string
  performance: number
  interviewerDetails?: string
  questions: Array<{
    id: string
    question: string
    type: string
    difficulty: number
    answer: string
    correctness: "yes" | "no" | "partial" | ""
  }>
}

interface FormData {
  // Step 1 - Basic Info
  company: string
  role: string
  interviewDate: string
  result: "selected" | "rejected" | "pending" | ""
  totalRounds: number
  roundReached: number
  failedRound?: number

  // Step 2 - Experience Details
  experience: string
  rounds: RoundData[]
  overallRating: number
  preparationTime: string
  tags: string[]
  difficulty: number
  screenshots: File[]

  // Step 4 - Review
  finalTips: string
  anonymous: boolean
  termsAgreed: boolean
}

const companies = [
  "Google",
  "Microsoft",
  "Amazon",
  "Meta",
  "Apple",
  "Netflix",
  "Spotify",
  "Uber",
  "Airbnb",
  "Tesla",
  "Adobe",
  "Salesforce",
  "Oracle",
  "IBM",
]

const roles = [
  "SDE",
  "SDE-2",
  "SDE-3",
  "Senior SDE",
  "Data Analyst",
  "Data Scientist",
  "Product Manager",
  "Frontend Engineer",
  "Backend Engineer",
  "Full Stack Engineer",
  "DevOps Engineer",
  "ML Engineer",
  "Mobile Developer",
  "UI/UX Designer",
]

const roundTypes = [
  "Online Assessment",
  "Aptitude Test",
  "Coding Round",
  "Technical Interview",
  "System Design",
  "HR Interview",
  "Behavioral Interview",
  "Group Discussion",
  "Case Study",
  "Presentation",
  "Pair Programming",
  "Take-home Assignment",
]

const questionTypes = ["Coding", "System Design", "HR", "Behavioral", "Technical", "Case Study", "Aptitude"]

const preparationTimeOptions = [
  "Less than 1 week",
  "1-2 weeks",
  "2-4 weeks",
  "1-2 months",
  "2-3 months",
  "3-6 months",
  "More than 6 months",
]

const popularTags = [
  "Coding",
  "System Design",
  "Behavioral",
  "Technical",
  "HR Round",
  "Phone Screen",
  "Onsite",
  "Virtual",
  "Take-home",
  "Pair Programming",
  "Architecture",
  "Database",
  "Algorithms",
  "Data Structures",
]

export default function EnhancedShareExperience() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    company: "",
    role: "",
    interviewDate: "",
    result: "",
    totalRounds: 0,
    roundReached: 0,
    experience: "",
    rounds: [],
    overallRating: 0,
    preparationTime: "",
    tags: [],
    difficulty: 0,
    screenshots: [],
    finalTips: "",
    anonymous: false,
    termsAgreed: false,
  })
  const [isAutoSaving, setIsAutoSaving] = useState(false)
  const [expandedRounds, setExpandedRounds] = useState<{ [key: string]: boolean }>({})

  // Auto-save simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      if (formData.company || formData.experience) {
        setIsAutoSaving(true)
        setTimeout(() => setIsAutoSaving(false), 1000)
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [formData])

  // Initialize rounds when totalRounds changes
  useEffect(() => {
    if (formData.totalRounds > 0 && formData.rounds.length !== formData.totalRounds) {
      const newRounds: RoundData[] = Array.from({ length: formData.totalRounds }, (_, index) => ({
        id: `round-${index + 1}`,
        type: "",
        duration: "",
        description: "",
        performance: 0,
        interviewerDetails: "",
        questions: [],
      }))
      setFormData((prev) => ({ ...prev, rounds: newRounds }))

      // Initialize expanded state
      const newExpanded: { [key: string]: boolean } = {}
      newRounds.forEach((round, index) => {
        newExpanded[round.id] = index === 0 // Expand first round by default
      })
      setExpandedRounds(newExpanded)
    }
  }, [formData.totalRounds])

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const updateRound = (roundId: string, updates: Partial<RoundData>) => {
    const updatedRounds = formData.rounds.map((round) => (round.id === roundId ? { ...round, ...updates } : round))
    updateFormData({ rounds: updatedRounds })
  }

  const addQuestionToRound = (roundId: string) => {
    const newQuestion = {
      id: `question-${Date.now()}`,
      question: "",
      type: "",
      difficulty: 0,
      answer: "",
      correctness: "" as const,
    }

    const updatedRounds = formData.rounds.map((round) =>
      round.id === roundId ? { ...round, questions: [...round.questions, newQuestion] } : round,
    )
    updateFormData({ rounds: updatedRounds })
  }

  const updateQuestion = (roundId: string, questionId: string, updates: any) => {
    const updatedRounds = formData.rounds.map((round) =>
      round.id === roundId
        ? {
            ...round,
            questions: round.questions.map((q) => (q.id === questionId ? { ...q, ...updates } : q)),
          }
        : round,
    )
    updateFormData({ rounds: updatedRounds })
  }

  const removeQuestion = (roundId: string, questionId: string) => {
    const updatedRounds = formData.rounds.map((round) =>
      round.id === roundId ? { ...round, questions: round.questions.filter((q) => q.id !== questionId) } : round,
    )
    updateFormData({ rounds: updatedRounds })
  }

  const toggleRoundExpansion = (roundId: string) => {
    setExpandedRounds((prev) => ({ ...prev, [roundId]: !prev[roundId] }))
  }

  const nextStep = () => {
    if (currentStep < 4) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const progress = (currentStep / 4) * 100

  const addTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      updateFormData({ tags: [...formData.tags, tag] })
    }
  }

  const removeTag = (tagToRemove: string) => {
    updateFormData({ tags: formData.tags.filter((tag) => tag !== tagToRemove) })
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header with Progress */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-4">
              <Link href="/browse" className="flex items-center text-gray-600 hover:text-gray-900">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">Share Detailed Experience</h1>
            </div>
            {isAutoSaving && (
              <div className="flex items-center text-sm text-green-600">
                <Save className="w-4 h-4 mr-1" />
                Saved
              </div>
            )}
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step Indicators */}
          <div className="flex justify-between mt-3 text-xs">
            <span className={cn("font-medium", currentStep >= 1 ? "text-blue-600" : "text-gray-400")}>
              Company & Basic
            </span>
            <span className={cn("font-medium", currentStep >= 2 ? "text-blue-600" : "text-gray-400")}>
              Experience & Rounds
            </span>
            <span className={cn("font-medium", currentStep >= 3 ? "text-blue-600" : "text-gray-400")}>
              Detailed Questions
            </span>
            <span className={cn("font-medium", currentStep >= 4 ? "text-blue-600" : "text-gray-400")}>Review</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6">
        {currentStep === 1 && <EnhancedBasicInfoStep formData={formData} updateFormData={updateFormData} />}

        {currentStep === 2 && (
          <EnhancedExperienceStep
            formData={formData}
            updateFormData={updateFormData}
            updateRound={updateRound}
            expandedRounds={expandedRounds}
            toggleRoundExpansion={toggleRoundExpansion}
            addTag={addTag}
            removeTag={removeTag}
          />
        )}

        {currentStep === 3 && (
          <DetailedQuestionsStep
            formData={formData}
            updateRound={updateRound}
            addQuestionToRound={addQuestionToRound}
            updateQuestion={updateQuestion}
            removeQuestion={removeQuestion}
            expandedRounds={expandedRounds}
            toggleRoundExpansion={toggleRoundExpansion}
          />
        )}

        {currentStep === 4 && <ReviewStep formData={formData} updateFormData={updateFormData} />}
      </div>

      {/* Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="flex justify-between items-center">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="flex items-center bg-transparent"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back
          </Button>

          <div className="flex space-x-2">
            {[1, 2, 3, 4].map((step) => (
              <div
                key={step}
                className={cn(
                  "w-2 h-2 rounded-full",
                  step === currentStep ? "bg-blue-600" : step < currentStep ? "bg-green-500" : "bg-gray-300",
                )}
              />
            ))}
          </div>

          {currentStep < 4 ? (
            <Button onClick={nextStep} className="flex items-center">
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button className="bg-green-600 hover:bg-green-700" disabled={!formData.termsAgreed}>
              Submit Experience
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

// Enhanced Step 1: Company & Basic Info
function EnhancedBasicInfoStep({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}) {
  const [companySearch, setCompanySearch] = useState(formData.company)
  const [showCompanySuggestions, setShowCompanySuggestions] = useState(false)

  const filteredCompanies = companies.filter((company) => company.toLowerCase().includes(companySearch.toLowerCase()))

  const roundOptions = Array.from({ length: formData.totalRounds }, (_, i) => i + 1)

  return (
    <div className="space-y-6">
      {/* Company Search */}
      <div className="relative">
        <Label htmlFor="company" className="text-sm font-medium text-gray-700 mb-2 block">
          Company *
        </Label>
        <div className="relative">
          <Building className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <Input
            id="company"
            value={companySearch}
            onChange={(e) => {
              setCompanySearch(e.target.value)
              setShowCompanySuggestions(true)
              updateFormData({ company: e.target.value })
            }}
            onFocus={() => setShowCompanySuggestions(true)}
            placeholder="Search company..."
            className="pl-10"
          />
        </div>

        {showCompanySuggestions && filteredCompanies.length > 0 && (
          <Card className="absolute top-full left-0 right-0 mt-1 z-20 max-h-48 overflow-y-auto">
            <CardContent className="p-0">
              {filteredCompanies.slice(0, 5).map((company) => (
                <button
                  key={company}
                  className="w-full text-left px-4 py-3 hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                  onClick={() => {
                    setCompanySearch(company)
                    updateFormData({ company })
                    setShowCompanySuggestions(false)
                  }}
                >
                  {company}
                </button>
              ))}
            </CardContent>
          </Card>
        )}
      </div>

      {/* Role and Date Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="role" className="text-sm font-medium text-gray-700 mb-2 block">
            Role *
          </Label>
          <select
            id="role"
            value={formData.role}
            onChange={(e) => updateFormData({ role: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select role...</option>
            {roles.map((role) => (
              <option key={role} value={role}>
                {role}
              </option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="date" className="text-sm font-medium text-gray-700 mb-2 block">
            Interview Date *
          </Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
            <Input
              id="date"
              type="date"
              value={formData.interviewDate}
              onChange={(e) => updateFormData({ interviewDate: e.target.value })}
              className="pl-10"
            />
          </div>
        </div>
      </div>

      {/* Total Rounds and Round Reached */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="totalRounds" className="text-sm font-medium text-gray-700 mb-2 block">
            Total Number of Rounds *
          </Label>
          <select
            id="totalRounds"
            value={formData.totalRounds}
            onChange={(e) => {
              const total = Number.parseInt(e.target.value)
              updateFormData({
                totalRounds: total,
                roundReached: Math.min(formData.roundReached, total),
                failedRound: undefined,
              })
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value={0}>Select rounds...</option>
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <option key={num} value={num}>
                {num} Round{num > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        {formData.totalRounds > 0 && (
          <div>
            <Label htmlFor="roundReached" className="text-sm font-medium text-gray-700 mb-2 block">
              Which Round Did You Reach? *
            </Label>
            <select
              id="roundReached"
              value={formData.roundReached}
              onChange={(e) => updateFormData({ roundReached: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={0}>Select round...</option>
              {roundOptions.map((num) => (
                <option key={num} value={num}>
                  Round {num}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Failed Round (conditional) */}
      {formData.result === "rejected" && formData.roundReached > 0 && (
        <div>
          <Label htmlFor="failedRound" className="text-sm font-medium text-gray-700 mb-2 block">
            Which Round Did You Fail?
          </Label>
          <select
            id="failedRound"
            value={formData.failedRound || ""}
            onChange={(e) => updateFormData({ failedRound: Number.parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select round...</option>
            {Array.from({ length: formData.roundReached }, (_, i) => i + 1).map((num) => (
              <option key={num} value={num}>
                Round {num}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Result Radio Buttons */}
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-3 block">Final Result *</Label>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: "selected", label: "Selected", icon: CheckCircle, color: "text-green-600 border-green-200" },
            { value: "rejected", label: "Rejected", icon: XCircle, color: "text-red-600 border-red-200" },
            { value: "pending", label: "Pending", icon: Clock, color: "text-orange-600 border-orange-200" },
          ].map(({ value, label, icon: Icon, color }) => (
            <button
              key={value}
              onClick={() => updateFormData({ result: value as any })}
              className={cn(
                "p-4 border-2 rounded-lg flex flex-col items-center space-y-2 transition-all",
                formData.result === value
                  ? `${color} bg-opacity-10`
                  : "border-gray-200 text-gray-600 hover:border-gray-300",
              )}
            >
              <Icon className="w-6 h-6" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// Enhanced Step 2: Experience & Rounds
function EnhancedExperienceStep({
  formData,
  updateFormData,
  updateRound,
  expandedRounds,
  toggleRoundExpansion,
  addTag,
  removeTag,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
  updateRound: (roundId: string, updates: Partial<RoundData>) => void
  expandedRounds: { [key: string]: boolean }
  toggleRoundExpansion: (roundId: string) => void
  addTag: (tag: string) => void
  removeTag: (tag: string) => void
}) {
  const [newTag, setNewTag] = useState("")

  const getRoundTypeColor = (type: string) => {
    const colorMap: { [key: string]: string } = {
      "Online Assessment": "bg-blue-100 text-blue-800 border-blue-200",
      "Aptitude Test": "bg-purple-100 text-purple-800 border-purple-200",
      "Coding Round": "bg-green-100 text-green-800 border-green-200",
      "Technical Interview": "bg-orange-100 text-orange-800 border-orange-200",
      "System Design": "bg-red-100 text-red-800 border-red-200",
      "HR Interview": "bg-pink-100 text-pink-800 border-pink-200",
      "Behavioral Interview": "bg-indigo-100 text-indigo-800 border-indigo-200",
      "Group Discussion": "bg-yellow-100 text-yellow-800 border-yellow-200",
    }
    return colorMap[type] || "bg-gray-100 text-gray-800 border-gray-200"
  }

  const renderStars = (rating: number, onRate?: (rating: number) => void) => {
    return Array.from({ length: 5 }, (_, i) => (
      <button
        key={i}
        onClick={() => onRate?.(i + 1)}
        className={cn("p-1", onRate ? "cursor-pointer" : "cursor-default")}
        disabled={!onRate}
      >
        <Star
          className={cn("w-5 h-5 transition-colors", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")}
        />
      </button>
    ))
  }

  return (
    <div className="space-y-6">
      {/* Overall Experience */}
      <div>
        <Label htmlFor="experience" className="text-sm font-medium text-gray-700 mb-2 block">
          Overall Interview Experience *
        </Label>
        <Textarea
          id="experience"
          value={formData.experience}
          onChange={(e) => updateFormData({ experience: e.target.value })}
          placeholder="Share your overall interview experience, key insights, and advice for future candidates..."
          className="min-h-32 resize-none"
          rows={6}
        />
        <p className="text-xs text-gray-500 mt-1">{formData.experience.length}/2000 characters</p>
      </div>

      {/* Overall Rating and Preparation Time */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label className="text-sm font-medium text-gray-700 mb-2 block">Overall Experience Rating</Label>
          <div className="flex items-center space-x-1">
            {renderStars(formData.overallRating, (rating) => updateFormData({ overallRating: rating }))}
          </div>
          <p className="text-xs text-gray-500 mt-1">
            {formData.overallRating === 0
              ? "Not rated"
              : formData.overallRating === 1
                ? "Very Poor"
                : formData.overallRating === 2
                  ? "Poor"
                  : formData.overallRating === 3
                    ? "Average"
                    : formData.overallRating === 4
                      ? "Good"
                      : "Excellent"}
          </p>
        </div>

        <div>
          <Label htmlFor="preparationTime" className="text-sm font-medium text-gray-700 mb-2 block">
            Preparation Time
          </Label>
          <select
            id="preparationTime"
            value={formData.preparationTime}
            onChange={(e) => updateFormData({ preparationTime: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Select preparation time...</option>
            {preparationTimeOptions.map((time) => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Round-wise Breakdown */}
      {formData.rounds.length > 0 && (
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Round-wise Breakdown</h3>
          <div className="space-y-4">
            {formData.rounds.map((round, index) => (
              <Card key={round.id} className="overflow-hidden">
                <CardHeader
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => toggleRoundExpansion(round.id)}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                        {index + 1}
                      </div>
                      <div>
                        <CardTitle className="text-base">Round {index + 1}</CardTitle>
                        {round.type && (
                          <Badge className={cn("text-xs mt-1", getRoundTypeColor(round.type))}>{round.type}</Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      {round.performance > 0 && (
                        <div className="flex items-center">{renderStars(round.performance)}</div>
                      )}
                      {expandedRounds[round.id] ? (
                        <ChevronUp className="w-5 h-5 text-gray-400" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                </CardHeader>

                {expandedRounds[round.id] && (
                  <CardContent className="space-y-4">
                    {/* Round Type and Duration */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-1 block">Round Type *</Label>
                        <select
                          value={round.type}
                          onChange={(e) => updateRound(round.id, { type: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select type...</option>
                          {roundTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-1 block">Duration</Label>
                        <div className="relative">
                          <Timer className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                          <Input
                            value={round.duration}
                            onChange={(e) => updateRound(round.id, { duration: e.target.value })}
                            placeholder="e.g., 60 minutes"
                            className="pl-9 text-sm"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Performance Rating */}
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-2 block">Your Performance</Label>
                      <div className="flex items-center space-x-1">
                        {renderStars(round.performance, (rating) => updateRound(round.id, { performance: rating }))}
                      </div>
                    </div>

                    {/* Interviewer Details (for interview rounds) */}
                    {(round.type.includes("Interview") || round.type.includes("Discussion")) && (
                      <div>
                        <Label className="text-sm font-medium text-gray-700 mb-1 block">Interviewer Details</Label>
                        <div className="relative">
                          <Users className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                          <Input
                            value={round.interviewerDetails || ""}
                            onChange={(e) => updateRound(round.id, { interviewerDetails: e.target.value })}
                            placeholder="e.g., Senior Engineer, 5+ years experience"
                            className="pl-9 text-sm"
                          />
                        </div>
                      </div>
                    )}

                    {/* Round Description */}
                    <div>
                      <Label className="text-sm font-medium text-gray-700 mb-1 block">
                        Questions/Tasks/Description
                      </Label>
                      <Textarea
                        value={round.description}
                        onChange={(e) => updateRound(round.id, { description: e.target.value })}
                        placeholder="Describe the questions asked, tasks given, or overall round experience..."
                        className="resize-none text-sm"
                        rows={3}
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Tags */}
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-2 block">Tags</Label>

        {/* Selected Tags */}
        {formData.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-3">
            {formData.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                {tag}
                <button onClick={() => removeTag(tag)}>
                  <X className="w-3 h-3" />
                </button>
              </Badge>
            ))}
          </div>
        )}

        {/* Add Tag Input */}
        <div className="flex gap-2 mb-3">
          <Input
            value={newTag}
            onChange={(e) => setNewTag(e.target.value)}
            placeholder="Add a tag..."
            onKeyPress={(e) => {
              if (e.key === "Enter") {
                addTag(newTag)
                setNewTag("")
              }
            }}
          />
          <Button
            onClick={() => {
              addTag(newTag)
              setNewTag("")
            }}
            size="sm"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>

        {/* Popular Tags */}
        <div>
          <p className="text-xs text-gray-600 mb-2">Popular tags:</p>
          <div className="flex flex-wrap gap-2">
            {popularTags
              .filter((tag) => !formData.tags.includes(tag))
              .slice(0, 8)
              .map((tag) => (
                <button
                  key={tag}
                  onClick={() => addTag(tag)}
                  className="text-xs px-2 py-1 bg-gray-100 text-gray-700 rounded-full hover:bg-gray-200 transition-colors"
                >
                  + {tag}
                </button>
              ))}
          </div>
        </div>
      </div>

      {/* Difficulty Rating */}
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-2 block">Overall Difficulty Rating</Label>
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((rating) => (
            <button key={rating} onClick={() => updateFormData({ difficulty: rating })} className="p-1">
              <Star
                className={cn(
                  "w-8 h-8 transition-colors",
                  rating <= formData.difficulty ? "text-yellow-400 fill-current" : "text-gray-300",
                )}
              />
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-500 mt-1">
          {formData.difficulty === 0
            ? "Not rated"
            : formData.difficulty === 1
              ? "Very Easy"
              : formData.difficulty === 2
                ? "Easy"
                : formData.difficulty === 3
                  ? "Medium"
                  : formData.difficulty === 4
                    ? "Hard"
                    : "Very Hard"}
        </p>
      </div>

      {/* Upload Screenshots */}
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-2 block">Screenshots (Optional)</Label>
        <button className="w-full p-6 border-2 border-dashed border-gray-300 rounded-lg hover:border-gray-400 transition-colors">
          <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
          <p className="text-sm text-gray-600">Tap to upload screenshots</p>
          <p className="text-xs text-gray-500">PNG, JPG up to 5MB each</p>
        </button>
      </div>
    </div>
  )
}

// Step 3: Detailed Questions
function DetailedQuestionsStep({
  formData,
  updateRound,
  addQuestionToRound,
  updateQuestion,
  removeQuestion,
  expandedRounds,
  toggleRoundExpansion,
}: {
  formData: FormData
  updateRound: (roundId: string, updates: Partial<RoundData>) => void
  addQuestionToRound: (roundId: string) => void
  updateQuestion: (roundId: string, questionId: string, updates: any) => void
  removeQuestion: (roundId: string, questionId: string) => void
  expandedRounds: { [key: string]: boolean }
  toggleRoundExpansion: (roundId: string) => void
}) {
  const getDifficultyColor = (difficulty: number) => {
    if (difficulty <= 2) return "text-green-600"
    if (difficulty <= 3) return "text-yellow-600"
    return "text-red-600"
  }

  const getDifficultyLabel = (difficulty: number) => {
    if (difficulty === 1) return "Very Easy"
    if (difficulty === 2) return "Easy"
    if (difficulty === 3) return "Medium"
    if (difficulty === 4) return "Hard"
    if (difficulty === 5) return "Very Hard"
    return "Not rated"
  }

  const getCorrectnessColor = (correctness: string) => {
    if (correctness === "yes") return "text-green-600 bg-green-50 border-green-200"
    if (correctness === "partial") return "text-yellow-600 bg-yellow-50 border-yellow-200"
    if (correctness === "no") return "text-red-600 bg-red-50 border-red-200"
    return "text-gray-600 bg-gray-50 border-gray-200"
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Detailed Questions</h3>
        <p className="text-sm text-gray-600">Add specific questions asked in each round</p>
      </div>

      {formData.rounds.map((round, roundIndex) => (
        <Card key={round.id} className="overflow-hidden">
          <CardHeader
            className="cursor-pointer hover:bg-gray-50 transition-colors"
            onClick={() => toggleRoundExpansion(round.id)}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {roundIndex + 1}
                </div>
                <div>
                  <CardTitle className="text-base">Round {roundIndex + 1}</CardTitle>
                  <p className="text-sm text-gray-600">{round.type || "No type specified"}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Badge variant="secondary">{round.questions.length} questions</Badge>
                {expandedRounds[round.id] ? (
                  <ChevronUp className="w-5 h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </div>
            </div>
          </CardHeader>

          {expandedRounds[round.id] && (
            <CardContent className="space-y-4">
              {/* Questions List */}
              {round.questions.map((question, questionIndex) => (
                <Card key={question.id} className="bg-gray-50">
                  <CardContent className="p-4 space-y-4">
                    {/* Question Header */}
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-gray-700">Question {questionIndex + 1}</span>
                      <button
                        onClick={() => removeQuestion(round.id, question.id)}
                        className="text-red-500 hover:text-red-700"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Question Type and Difficulty */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Question Type</Label>
                        <select
                          value={question.type}
                          onChange={(e) => updateQuestion(round.id, question.id, { type: e.target.value })}
                          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                          <option value="">Select type...</option>
                          {questionTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Difficulty Level</Label>
                        <div className="flex items-center space-x-2">
                          <select
                            value={question.difficulty}
                            onChange={(e) =>
                              updateQuestion(round.id, question.id, { difficulty: Number.parseInt(e.target.value) })
                            }
                            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value={0}>Select difficulty...</option>
                            {[1, 2, 3, 4, 5].map((level) => (
                              <option key={level} value={level}>
                                {level} - {getDifficultyLabel(level)}
                              </option>
                            ))}
                          </select>
                          {question.difficulty > 0 && (
                            <span className={cn("text-xs font-medium", getDifficultyColor(question.difficulty))}>
                              {getDifficultyLabel(question.difficulty)}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Question Text */}
                    <div>
                      <Label className="text-xs text-gray-600 mb-1 block">Question</Label>
                      <Textarea
                        value={question.question}
                        onChange={(e) => updateQuestion(round.id, question.id, { question: e.target.value })}
                        placeholder="What was the exact question asked?"
                        className="resize-none text-sm"
                        rows={3}
                      />
                    </div>

                    {/* Answer and Correctness */}
                    <div className="space-y-3">
                      <div>
                        <Label className="text-xs text-gray-600 mb-1 block">Your Answer/Approach</Label>
                        <Textarea
                          value={question.answer}
                          onChange={(e) => updateQuestion(round.id, question.id, { answer: e.target.value })}
                          placeholder="How did you answer this question? What was your approach?"
                          className="resize-none text-sm"
                          rows={3}
                        />
                      </div>

                      <div>
                        <Label className="text-xs text-gray-600 mb-2 block">How correct was your answer?</Label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { value: "yes", label: "Correct", icon: CheckCircle },
                            { value: "partial", label: "Partially", icon: AlertCircle },
                            { value: "no", label: "Incorrect", icon: XCircle },
                          ].map(({ value, label, icon: Icon }) => (
                            <button
                              key={value}
                              onClick={() => updateQuestion(round.id, question.id, { correctness: value })}
                              className={cn(
                                "p-3 border rounded-lg flex flex-col items-center space-y-1 transition-all text-xs",
                                question.correctness === value
                                  ? getCorrectnessColor(value)
                                  : "border-gray-200 text-gray-600 hover:border-gray-300",
                              )}
                            >
                              <Icon className="w-4 h-4" />
                              <span>{label}</span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}

              {/* Add Question Button */}
              <Button
                onClick={() => addQuestionToRound(round.id)}
                variant="outline"
                className="w-full bg-transparent border-dashed"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Question to Round {roundIndex + 1}
              </Button>
            </CardContent>
          )}
        </Card>
      ))}

      {formData.rounds.length === 0 && (
        <div className="text-center py-8">
          <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-600">No rounds configured yet</p>
          <p className="text-sm text-gray-500">Go back to Step 2 to add round details</p>
        </div>
      )}
    </div>
  )
}

// Step 4: Review
function ReviewStep({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}) {
  const totalQuestions = formData.rounds.reduce((total, round) => total + round.questions.length, 0)

  const getResultIcon = (result: string) => {
    switch (result) {
      case "selected":
        return <CheckCircle className="w-5 h-5 text-green-600" />
      case "rejected":
        return <XCircle className="w-5 h-5 text-red-600" />
      case "pending":
        return <Clock className="w-5 h-5 text-orange-600" />
      default:
        return null
    }
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("w-4 h-4", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")} />
    ))
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Review Your Experience</h3>
        <p className="text-sm text-gray-600">Review all details before submitting</p>
      </div>

      {/* Summary Card */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50">
        <CardContent className="p-6">
          <div className="flex items-start space-x-4">
            <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">
              {formData.company.charAt(0)}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-2">
                <h3 className="text-xl font-bold text-gray-900">
                  {formData.company} - {formData.role}
                </h3>
                {getResultIcon(formData.result)}
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                <div>
                  <span className="text-gray-600">Date:</span>
                  <div className="font-medium">{formData.interviewDate}</div>
                </div>
                <div>
                  <span className="text-gray-600">Rounds:</span>
                  <div className="font-medium">
                    {formData.roundReached}/{formData.totalRounds}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600">Questions:</span>
                  <div className="font-medium">{totalQuestions}</div>
                </div>
                <div>
                  <span className="text-gray-600">Rating:</span>
                  <div className="flex items-center">{renderStars(formData.overallRating)}</div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Experience Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base flex items-center">
            <Eye className="w-4 h-4 mr-2" />
            Experience Preview
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-700 text-sm leading-relaxed">
            {formData.experience || "No experience description provided"}
          </p>
          {formData.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {formData.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Rounds Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Rounds Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {formData.rounds.map((round, index) => (
              <div key={round.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <div className="font-medium text-sm">{round.type || "Round " + (index + 1)}</div>
                    <div className="text-xs text-gray-600">{round.questions.length} questions</div>
                  </div>
                </div>
                <div className="flex items-center">{renderStars(round.performance)}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Final Tips */}
      <div>
        <Label htmlFor="finalTips" className="text-sm font-medium text-gray-700 mb-2 block">
          Final Tips for Future Candidates (Optional)
        </Label>
        <Textarea
          id="finalTips"
          value={formData.finalTips}
          onChange={(e) => updateFormData({ finalTips: e.target.value })}
          placeholder="Any additional advice, preparation tips, or insights you'd like to share..."
          className="resize-none"
          rows={4}
        />
      </div>

      {/* Privacy Settings */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Privacy Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <Label className="text-sm font-medium text-gray-700">Anonymous Submission</Label>
              <p className="text-xs text-gray-600">Your name and personal details won't be visible</p>
            </div>
            <Switch
              checked={formData.anonymous}
              onCheckedChange={(checked) => updateFormData({ anonymous: checked })}
            />
          </div>

          <div className="flex items-start space-x-3">
            <Checkbox
              id="terms"
              checked={formData.termsAgreed}
              onCheckedChange={(checked) => updateFormData({ termsAgreed: checked as boolean })}
            />
            <div>
              <Label htmlFor="terms" className="text-sm text-gray-700">
                I agree to the terms and conditions *
              </Label>
              <p className="text-xs text-gray-600 mt-1">
                By submitting, you agree that this experience is authentic and can be shared with other students.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Submission Impact */}
      <Card className="bg-green-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-start space-x-3">
            <Award className="w-5 h-5 text-green-600 mt-0.5" />
            <div>
              <h4 className="font-medium text-green-900 mb-1">Your Impact</h4>
              <p className="text-sm text-green-700">
                Your detailed experience will help hundreds of students prepare better for their interviews. Thank you
                for contributing to the community!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
