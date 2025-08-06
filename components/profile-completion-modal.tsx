"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import {
  X,
  Upload,
  FileText,
  ChevronRight,
  ChevronLeft,
  Check,
  Save,
  Loader2,
  Star,
  MapPin,
  Bell,
  Mail,
  Smartphone,
  Calendar,
  Zap,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface ProfileData {
  // Academic Details
  cgpa: string
  skills: string[]
  interests: string[]
  resume: File | null

  // Placement Preferences
  targetCompanies: string[]
  preferredRoles: string[]
  salaryRange: number[]
  willingToRelocate: boolean

  // Notification Preferences
  emailNotifications: boolean
  smsAlerts: boolean
  weeklyDigest: boolean
  pushNotifications: boolean
}

interface ProfileCompletionModalProps {
  isOpen: boolean
  onClose: () => void
  onComplete: (data: ProfileData) => void
}

const skillsOptions = [
  "React",
  "Python",
  "Java",
  "JavaScript",
  "Node.js",
  "SQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Kubernetes",
  "Machine Learning",
  "Data Analysis",
  "UI/UX Design",
  "System Design",
  "DevOps",
  "C++",
  "Go",
  "TypeScript",
  "GraphQL",
  "Firebase",
]

const interestsOptions = [
  "Frontend Development",
  "Backend Development",
  "Full Stack Development",
  "Data Science",
  "Machine Learning",
  "DevOps",
  "Mobile Development",
  "UI/UX Design",
  "Product Management",
  "System Architecture",
  "Cybersecurity",
  "Cloud Computing",
  "Blockchain",
  "Game Development",
]

const companiesOptions = [
  { name: "Google", logo: "G" },
  { name: "Microsoft", logo: "M" },
  { name: "Amazon", logo: "A" },
  { name: "Meta", logo: "F" },
  { name: "Apple", logo: "A" },
  { name: "Netflix", logo: "N" },
  { name: "Spotify", logo: "S" },
  { name: "Uber", logo: "U" },
  { name: "Airbnb", logo: "A" },
  { name: "Tesla", logo: "T" },
  { name: "Adobe", logo: "A" },
  { name: "Salesforce", logo: "S" },
]

const rolesOptions = [
  "Software Engineer",
  "Senior Software Engineer",
  "Data Scientist",
  "Data Analyst",
  "Product Manager",
  "Frontend Engineer",
  "Backend Engineer",
  "Full Stack Engineer",
  "DevOps Engineer",
  "ML Engineer",
  "Mobile Developer",
  "UI/UX Designer",
  "System Architect",
  "Technical Lead",
]

export default function ProfileCompletionModal({ isOpen, onClose, onComplete }: ProfileCompletionModalProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [isAutoSaving, setIsAutoSaving] = useState(false)
  const [profileData, setProfileData] = useState<ProfileData>({
    cgpa: "",
    skills: [],
    interests: [],
    resume: null,
    targetCompanies: [],
    preferredRoles: [],
    salaryRange: [300000, 1500000],
    willingToRelocate: true,
    emailNotifications: true,
    smsAlerts: false,
    weeklyDigest: true,
    pushNotifications: true,
  })
  const [errors, setErrors] = useState<{ [key: string]: string }>({})

  // Auto-save functionality
  useEffect(() => {
    if (!isOpen) return

    const timer = setTimeout(() => {
      if (profileData.cgpa || profileData.skills.length > 0) {
        setIsAutoSaving(true)
        // Simulate auto-save
        setTimeout(() => setIsAutoSaving(false), 1000)
      }
    }, 2000)

    return () => clearTimeout(timer)
  }, [profileData, isOpen])

  const updateProfileData = (updates: Partial<ProfileData>) => {
    setProfileData((prev) => ({ ...prev, ...updates }))
    // Clear related errors
    Object.keys(updates).forEach((key) => {
      if (errors[key]) {
        setErrors((prev) => ({ ...prev, [key]: "" }))
      }
    })
  }

  const validateStep = (step: number) => {
    const newErrors: { [key: string]: string } = {}

    if (step === 1) {
      if (!profileData.cgpa) {
        newErrors.cgpa = "CGPA/Percentage is required"
      } else if (Number.parseFloat(profileData.cgpa) < 0 || Number.parseFloat(profileData.cgpa) > 10) {
        newErrors.cgpa = "Please enter a valid CGPA (0-10) or percentage (0-100)"
      }
      if (profileData.skills.length === 0) {
        newErrors.skills = "Please select at least one skill"
      }
      if (profileData.interests.length === 0) {
        newErrors.interests = "Please select at least one area of interest"
      }
    }

    if (step === 2) {
      if (profileData.targetCompanies.length === 0) {
        newErrors.targetCompanies = "Please select at least one target company"
      }
      if (profileData.preferredRoles.length === 0) {
        newErrors.preferredRoles = "Please select at least one preferred role"
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => Math.min(prev + 1, 3))
    }
  }

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1))
  }

  const skipStep = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 3))
  }

  const handleComplete = async () => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    onComplete(profileData)
  }

  const progress = (currentStep / 3) * 100

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">Complete Your Profile</h2>
            <button onClick={onClose} className="text-white/80 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          </div>
          <p className="text-blue-100 mb-4">Get personalized experience recommendations tailored just for you</p>

          {/* Progress Bar */}
          <div className="w-full bg-blue-500/30 rounded-full h-2 mb-4">
            <div className="bg-white h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
          </div>

          {/* Step Indicators */}
          <div className="flex justify-between text-sm">
            <div className={cn("flex items-center", currentStep >= 1 ? "text-white" : "text-blue-200")}>
              <div
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold",
                  currentStep > 1 ? "bg-white text-blue-600" : currentStep === 1 ? "bg-blue-400" : "bg-blue-500/30",
                )}
              >
                {currentStep > 1 ? <Check className="w-4 h-4" /> : "1"}
              </div>
              Academic Details
            </div>
            <div className={cn("flex items-center", currentStep >= 2 ? "text-white" : "text-blue-200")}>
              <div
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold",
                  currentStep > 2 ? "bg-white text-blue-600" : currentStep === 2 ? "bg-blue-400" : "bg-blue-500/30",
                )}
              >
                {currentStep > 2 ? <Check className="w-4 h-4" /> : "2"}
              </div>
              Preferences
            </div>
            <div className={cn("flex items-center", currentStep >= 3 ? "text-white" : "text-blue-200")}>
              <div
                className={cn(
                  "w-6 h-6 rounded-full flex items-center justify-center mr-2 text-xs font-bold",
                  currentStep === 3 ? "bg-blue-400" : "bg-blue-500/30",
                )}
              >
                3
              </div>
              Notifications
            </div>
          </div>

          {/* Auto-save indicator */}
          {isAutoSaving && (
            <div className="flex items-center justify-center mt-2 text-blue-100 text-sm">
              <Save className="w-4 h-4 mr-1" />
              Auto-saved
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {currentStep === 1 && (
            <AcademicDetailsStep profileData={profileData} updateProfileData={updateProfileData} errors={errors} />
          )}
          {currentStep === 2 && (
            <PlacementPreferencesStep profileData={profileData} updateProfileData={updateProfileData} errors={errors} />
          )}
          {currentStep === 3 && (
            <NotificationPreferencesStep profileData={profileData} updateProfileData={updateProfileData} />
          )}
        </div>

        {/* Footer */}
        <div className="border-t bg-gray-50 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {currentStep > 1 && (
                <Button variant="outline" onClick={prevStep} className="flex items-center bg-transparent">
                  <ChevronLeft className="w-4 h-4 mr-1" />
                  Back
                </Button>
              )}
              <Button variant="ghost" onClick={skipStep} className="text-gray-600">
                Complete Later
              </Button>
            </div>

            <div className="flex items-center space-x-3">
              {currentStep < 3 ? (
                <Button onClick={nextStep} className="bg-blue-600 hover:bg-blue-700 flex items-center">
                  Continue
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button
                  onClick={handleComplete}
                  disabled={isLoading}
                  className="bg-green-600 hover:bg-green-700 flex items-center"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Completing...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Complete Profile
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Step 1: Academic Details
function AcademicDetailsStep({
  profileData,
  updateProfileData,
  errors,
}: {
  profileData: ProfileData
  updateProfileData: (updates: Partial<ProfileData>) => void
  errors: { [key: string]: string }
}) {
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0]
      if (file.type === "application/pdf" || file.name.endsWith(".pdf")) {
        updateProfileData({ resume: file })
      }
    }
  }

  const toggleSkill = (skill: string) => {
    const newSkills = profileData.skills.includes(skill)
      ? profileData.skills.filter((s) => s !== skill)
      : [...profileData.skills, skill]
    updateProfileData({ skills: newSkills })
  }

  const toggleInterest = (interest: string) => {
    const newInterests = profileData.interests.includes(interest)
      ? profileData.interests.filter((i) => i !== interest)
      : [...profileData.interests, interest]
    updateProfileData({ interests: newInterests })
  }

  return (
    <div className="space-y-6">
      {/* CGPA */}
      <div className="space-y-2">
        <Label htmlFor="cgpa" className="text-sm font-medium text-gray-700">
          CGPA/Percentage *
        </Label>
        <Input
          id="cgpa"
          type="number"
          step="0.01"
          value={profileData.cgpa}
          onChange={(e) => updateProfileData({ cgpa: e.target.value })}
          placeholder="Enter CGPA (0-10) or Percentage (0-100)"
          className={cn(errors.cgpa && "border-red-500")}
        />
        {errors.cgpa && <p className="text-red-500 text-xs">{errors.cgpa}</p>}
      </div>

      {/* Skills */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-gray-700">
          Skills * <span className="text-gray-500">({profileData.skills.length} selected)</span>
        </Label>
        <div className="flex flex-wrap gap-2">
          {skillsOptions.map((skill) => (
            <Badge
              key={skill}
              variant={profileData.skills.includes(skill) ? "default" : "secondary"}
              className={cn(
                "cursor-pointer transition-all",
                profileData.skills.includes(skill) ? "bg-blue-600 hover:bg-blue-700" : "hover:bg-gray-200",
              )}
              onClick={() => toggleSkill(skill)}
            >
              {skill}
            </Badge>
          ))}
        </div>
        {errors.skills && <p className="text-red-500 text-xs">{errors.skills}</p>}
      </div>

      {/* Areas of Interest */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-gray-700">
          Areas of Interest * <span className="text-gray-500">({profileData.interests.length} selected)</span>
        </Label>
        <div className="flex flex-wrap gap-2">
          {interestsOptions.map((interest) => (
            <Badge
              key={interest}
              variant={profileData.interests.includes(interest) ? "default" : "secondary"}
              className={cn(
                "cursor-pointer transition-all",
                profileData.interests.includes(interest) ? "bg-blue-600 hover:bg-blue-700" : "hover:bg-gray-200",
              )}
              onClick={() => toggleInterest(interest)}
            >
              {interest}
            </Badge>
          ))}
        </div>
        {errors.interests && <p className="text-red-500 text-xs">{errors.interests}</p>}
      </div>

      {/* Resume Upload */}
      <div className="space-y-2">
        <Label className="text-sm font-medium text-gray-700">Resume Upload (Optional)</Label>
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center transition-colors",
            dragActive ? "border-blue-500 bg-blue-50" : "border-gray-300 hover:border-gray-400",
          )}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          {profileData.resume ? (
            <div className="flex items-center justify-center space-x-2">
              <FileText className="w-8 h-8 text-green-600" />
              <div>
                <p className="text-sm font-medium text-gray-900">{profileData.resume.name}</p>
                <p className="text-xs text-gray-500">{(profileData.resume.size / 1024 / 1024).toFixed(2)} MB</p>
              </div>
              <button onClick={() => updateProfileData({ resume: null })} className="text-red-500 hover:text-red-700">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <>
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-sm text-gray-600 mb-2">Drag and drop your resume here, or click to browse</p>
              <p className="text-xs text-gray-500">PDF files only, max 5MB</p>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => {
                  if (e.target.files && e.target.files[0]) {
                    updateProfileData({ resume: e.target.files[0] })
                  }
                }}
                className="hidden"
                id="resume-upload"
              />
              <label
                htmlFor="resume-upload"
                className="inline-block mt-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
              >
                Choose File
              </label>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Step 2: Placement Preferences
function PlacementPreferencesStep({
  profileData,
  updateProfileData,
  errors,
}: {
  profileData: ProfileData
  updateProfileData: (updates: Partial<ProfileData>) => void
  errors: { [key: string]: string }
}) {
  const toggleCompany = (company: string) => {
    const newCompanies = profileData.targetCompanies.includes(company)
      ? profileData.targetCompanies.filter((c) => c !== company)
      : [...profileData.targetCompanies, company]
    updateProfileData({ targetCompanies: newCompanies })
  }

  const toggleRole = (role: string) => {
    const newRoles = profileData.preferredRoles.includes(role)
      ? profileData.preferredRoles.filter((r) => r !== role)
      : [...profileData.preferredRoles, role]
    updateProfileData({ preferredRoles: newRoles })
  }

  const formatSalary = (amount: number) => {
    if (amount >= 10000000) return `₹${(amount / 10000000).toFixed(1)}Cr`
    if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`
    return `₹${amount.toLocaleString()}`
  }

  return (
    <div className="space-y-6">
      {/* Target Companies */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-gray-700">
          Target Companies * <span className="text-gray-500">({profileData.targetCompanies.length} selected)</span>
        </Label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {companiesOptions.map((company) => (
            <Card
              key={company.name}
              className={cn(
                "cursor-pointer transition-all hover:shadow-md",
                profileData.targetCompanies.includes(company.name)
                  ? "ring-2 ring-blue-500 bg-blue-50"
                  : "hover:bg-gray-50",
              )}
              onClick={() => toggleCompany(company.name)}
            >
              <CardContent className="p-4 flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">{company.logo}</span>
                </div>
                <span className="text-sm font-medium">{company.name}</span>
                {profileData.targetCompanies.includes(company.name) && (
                  <Check className="w-4 h-4 text-blue-600 ml-auto" />
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        {errors.targetCompanies && <p className="text-red-500 text-xs">{errors.targetCompanies}</p>}
      </div>

      {/* Preferred Roles */}
      <div className="space-y-3">
        <Label className="text-sm font-medium text-gray-700">
          Preferred Roles * <span className="text-gray-500">({profileData.preferredRoles.length} selected)</span>
        </Label>
        <div className="flex flex-wrap gap-2">
          {rolesOptions.map((role) => (
            <Badge
              key={role}
              variant={profileData.preferredRoles.includes(role) ? "default" : "secondary"}
              className={cn(
                "cursor-pointer transition-all",
                profileData.preferredRoles.includes(role) ? "bg-blue-600 hover:bg-blue-700" : "hover:bg-gray-200",
              )}
              onClick={() => toggleRole(role)}
            >
              {role}
            </Badge>
          ))}
        </div>
        {errors.preferredRoles && <p className="text-red-500 text-xs">{errors.preferredRoles}</p>}
      </div>

      {/* Expected Salary Range */}
      <div className="space-y-4">
        <Label className="text-sm font-medium text-gray-700">Expected Salary Range (Annual)</Label>
        <div className="px-3">
          <Slider
            value={profileData.salaryRange}
            onValueChange={(value) => updateProfileData({ salaryRange: value })}
            max={5000000}
            min={200000}
            step={50000}
            className="w-full"
          />
          <div className="flex justify-between text-sm text-gray-600 mt-2">
            <span>{formatSalary(profileData.salaryRange[0])}</span>
            <span>{formatSalary(profileData.salaryRange[1])}</span>
          </div>
        </div>
      </div>

      {/* Willing to Relocate */}
      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
        <div className="flex items-center space-x-3">
          <MapPin className="w-5 h-5 text-gray-600" />
          <div>
            <Label className="text-sm font-medium text-gray-700">Willing to Relocate</Label>
            <p className="text-xs text-gray-500">Open to job opportunities in different cities</p>
          </div>
        </div>
        <Switch
          checked={profileData.willingToRelocate}
          onCheckedChange={(checked) => updateProfileData({ willingToRelocate: checked })}
        />
      </div>
    </div>
  )
}

// Step 3: Notification Preferences
function NotificationPreferencesStep({
  profileData,
  updateProfileData,
}: {
  profileData: ProfileData
  updateProfileData: (updates: Partial<ProfileData>) => void
}) {
  const notificationOptions = [
    {
      key: "emailNotifications" as keyof ProfileData,
      icon: Mail,
      title: "Email Notifications",
      description: "Get notified about new interview experiences and updates",
      value: profileData.emailNotifications,
    },
    {
      key: "smsAlerts" as keyof ProfileData,
      icon: Smartphone,
      title: "SMS Alerts",
      description: "Receive SMS alerts for company visits and important updates",
      value: profileData.smsAlerts,
    },
    {
      key: "weeklyDigest" as keyof ProfileData,
      icon: Calendar,
      title: "Weekly Placement Digest",
      description: "Weekly summary of new experiences and placement opportunities",
      value: profileData.weeklyDigest,
    },
    {
      key: "pushNotifications" as keyof ProfileData,
      icon: Zap,
      title: "Push Notifications",
      description: "Real-time notifications in your browser",
      value: profileData.pushNotifications,
    },
  ]

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <Bell className="w-12 h-12 text-blue-600 mx-auto mb-3" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Stay Updated</h3>
        <p className="text-gray-600 text-sm">Choose how you'd like to receive updates and notifications</p>
      </div>

      {notificationOptions.map((option) => (
        <div key={option.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
          <div className="flex items-center space-x-3">
            <option.icon className="w-5 h-5 text-gray-600" />
            <div>
              <Label className="text-sm font-medium text-gray-700">{option.title}</Label>
              <p className="text-xs text-gray-500">{option.description}</p>
            </div>
          </div>
          <Switch
            checked={option.value as boolean}
            onCheckedChange={(checked) => updateProfileData({ [option.key]: checked })}
          />
        </div>
      ))}

      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-3">
          <Star className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <h4 className="text-sm font-medium text-blue-900 mb-1">Pro Tip</h4>
            <p className="text-xs text-blue-700">
              Enable email notifications to stay updated with the latest interview experiences from your target
              companies. You can always change these preferences later in your settings.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
