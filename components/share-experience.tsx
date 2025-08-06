"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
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
} from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface FormData {
  company: string
  role: string
  interviewDate: string
  result: "selected" | "rejected" | "pending" | ""
  experience: string
  tags: string[]
  difficulty: number
  screenshots: File[]
  questions: Array<{
    id: string
    question: string
    type: string
    answer: string
  }>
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

const questionTypes = ["Coding", "System Design", "HR", "Behavioral", "Technical", "Case Study"]

export default function ShareExperience() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    company: "",
    role: "",
    interviewDate: "",
    result: "",
    experience: "",
    tags: [],
    difficulty: 0,
    screenshots: [],
    questions: [],
  })
  const [isAutoSaving, setIsAutoSaving] = useState(false)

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

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }))
  }

  const nextStep = () => {
    if (currentStep < 3) setCurrentStep(currentStep + 1)
  }

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1)
  }

  const progress = (currentStep / 3) * 100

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
              <h1 className="text-lg font-semibold text-gray-900">Share Experience</h1>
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
            <span className={cn("font-medium", currentStep >= 1 ? "text-blue-600" : "text-gray-400")}>Basic Info</span>
            <span className={cn("font-medium", currentStep >= 2 ? "text-blue-600" : "text-gray-400")}>Experience</span>
            <span className={cn("font-medium", currentStep >= 3 ? "text-blue-600" : "text-gray-400")}>Questions</span>
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="px-4 py-6">
        {currentStep === 1 && <BasicInfoStep formData={formData} updateFormData={updateFormData} />}

        {currentStep === 2 && <ExperienceStep formData={formData} updateFormData={updateFormData} />}

        {currentStep === 3 && <QuestionsStep formData={formData} updateFormData={updateFormData} />}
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
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={cn(
                  "w-2 h-2 rounded-full",
                  step === currentStep ? "bg-blue-600" : step < currentStep ? "bg-green-500" : "bg-gray-300",
                )}
              />
            ))}
          </div>

          {currentStep < 3 ? (
            <Button onClick={nextStep} className="flex items-center">
              Next
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button className="bg-green-600 hover:bg-green-700">Submit</Button>
          )}
        </div>
      </div>
    </div>
  )
}

// Step 1: Basic Info
function BasicInfoStep({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}) {
  const [companySearch, setCompanySearch] = useState(formData.company)
  const [showCompanySuggestions, setShowCompanySuggestions] = useState(false)

  const filteredCompanies = companies.filter((company) => company.toLowerCase().includes(companySearch.toLowerCase()))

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

      {/* Role Dropdown */}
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

      {/* Date Picker */}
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

      {/* Result Radio Buttons */}
      <div>
        <Label className="text-sm font-medium text-gray-700 mb-3 block">Result *</Label>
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

// Step 2: Experience
function ExperienceStep({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}) {
  const [newTag, setNewTag] = useState("")

  const addTag = (tag: string) => {
    if (tag && !formData.tags.includes(tag)) {
      updateFormData({ tags: [...formData.tags, tag] })
    }
    setNewTag("")
  }

  const removeTag = (tagToRemove: string) => {
    updateFormData({ tags: formData.tags.filter((tag) => tag !== tagToRemove) })
  }

  return (
    <div className="space-y-6">
      {/* Rich Text Editor */}
      <div>
        <Label htmlFor="experience" className="text-sm font-medium text-gray-700 mb-2 block">
          Share Your Experience *
        </Label>
        <Textarea
          id="experience"
          value={formData.experience}
          onChange={(e) => updateFormData({ experience: e.target.value })}
          placeholder="Describe your interview experience in detail..."
          className="min-h-32 resize-none"
          rows={6}
        />
        <p className="text-xs text-gray-500 mt-1">{formData.experience.length}/2000 characters</p>
      </div>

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
            onKeyPress={(e) => e.key === "Enter" && addTag(newTag)}
          />
          <Button onClick={() => addTag(newTag)} size="sm">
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
        <Label className="text-sm font-medium text-gray-700 mb-2 block">Difficulty Rating</Label>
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

// Step 3: Questions
function QuestionsStep({
  formData,
  updateFormData,
}: {
  formData: FormData
  updateFormData: (updates: Partial<FormData>) => void
}) {
  const addQuestion = () => {
    const newQuestion = {
      id: Date.now().toString(),
      question: "",
      type: "",
      answer: "",
    }
    updateFormData({ questions: [...formData.questions, newQuestion] })
  }

  const updateQuestion = (id: string, updates: Partial<(typeof formData.questions)[0]>) => {
    const updatedQuestions = formData.questions.map((q) => (q.id === id ? { ...q, ...updates } : q))
    updateFormData({ questions: updatedQuestions })
  }

  const removeQuestion = (id: string) => {
    updateFormData({ questions: formData.questions.filter((q) => q.id !== id) })
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Interview Questions</h3>
        <p className="text-sm text-gray-600">Add the questions you were asked during the interview</p>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {formData.questions.map((question, index) => (
          <Card key={question.id} className="p-4">
            <div className="space-y-4">
              {/* Question Header */}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">Question {index + 1}</span>
                <button onClick={() => removeQuestion(question.id)} className="text-red-500 hover:text-red-700">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Question Type */}
              <div>
                <Label className="text-xs text-gray-600 mb-1 block">Type</Label>
                <select
                  value={question.type}
                  onChange={(e) => updateQuestion(question.id, { type: e.target.value })}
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

              {/* Question Text */}
              <div>
                <Label className="text-xs text-gray-600 mb-1 block">Question</Label>
                <Textarea
                  value={question.question}
                  onChange={(e) => updateQuestion(question.id, { question: e.target.value })}
                  placeholder="What was the question asked?"
                  className="resize-none text-sm"
                  rows={3}
                />
              </div>

              {/* Answer (Optional) */}
              <div>
                <Label className="text-xs text-gray-600 mb-1 block">Your Answer (Optional)</Label>
                <Textarea
                  value={question.answer}
                  onChange={(e) => updateQuestion(question.id, { answer: e.target.value })}
                  placeholder="How did you approach this question?"
                  className="resize-none text-sm"
                  rows={2}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Add Question Button */}
      <button
        onClick={addQuestion}
        className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-400 hover:bg-blue-50 transition-colors flex items-center justify-center space-x-2"
      >
        <Plus className="w-5 h-5 text-gray-400" />
        <span className="text-sm text-gray-600">Add Another Question</span>
      </button>

      {formData.questions.length === 0 && (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">No questions added yet</p>
          <p className="text-gray-400 text-xs mt-1">Tap the button above to add your first question</p>
        </div>
      )}
    </div>
  )
}
