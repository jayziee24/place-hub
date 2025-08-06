"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Card, CardContent } from "@/components/ui/card"
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  GraduationCap,
  Calendar,
  BookOpen,
  Award,
  ArrowLeft,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

interface FormData {
  fullName: string
  rollNumber: string
  email: string
  year: string
  branch: string
  specialization: string
  password: string
  confirmPassword: string
  rememberMe: boolean
}

interface FormErrors {
  [key: string]: string
}

const branches = [
  "Computer Science",
  "Information Technology",
  "Electronics & Communication",
  "Electrical Engineering",
  "Mechanical Engineering",
  "Civil Engineering",
  "Chemical Engineering",
  "Biotechnology",
  "Aerospace Engineering",
  "Industrial Engineering",
]

const specializations: { [key: string]: string[] } = {
  "Computer Science": ["Software Engineering", "Data Science", "AI/ML", "Cybersecurity", "Web Development"],
  "Information Technology": ["Software Development", "Network Security", "Database Management", "Cloud Computing"],
  "Electronics & Communication": ["VLSI Design", "Embedded Systems", "Signal Processing", "Telecommunications"],
  "Electrical Engineering": ["Power Systems", "Control Systems", "Electronics", "Renewable Energy"],
  "Mechanical Engineering": ["Design Engineering", "Manufacturing", "Thermal Engineering", "Robotics"],
  "Civil Engineering": ["Structural Engineering", "Transportation", "Environmental", "Construction Management"],
  "Chemical Engineering": ["Process Engineering", "Petrochemicals", "Environmental", "Materials"],
  Biotechnology: ["Biomedical", "Pharmaceutical", "Agricultural", "Environmental"],
  "Aerospace Engineering": ["Aerodynamics", "Propulsion", "Avionics", "Space Technology"],
  "Industrial Engineering": ["Operations Research", "Supply Chain", "Quality Management", "Manufacturing Systems"],
}

export default function AuthPage() {
  const [activeTab, setActiveTab] = useState<"login" | "register">("login")
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [formData, setFormData] = useState<FormData>({
    fullName: "",
    rollNumber: "",
    email: "",
    year: "",
    branch: "",
    specialization: "",
    password: "",
    confirmPassword: "",
    rememberMe: false,
  })
  const [errors, setErrors] = useState<FormErrors>({})

  const updateFormData = (field: keyof FormData, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }))
    }
  }

  const validateEmail = (email: string) => {
    const collegeEmailRegex = /^[^\s@]+@[^\s@]+\.(edu|ac\.in|edu\.in)$/
    return collegeEmailRegex.test(email)
  }

  const validateForm = () => {
    const newErrors: FormErrors = {}

    if (activeTab === "register") {
      if (!formData.fullName.trim()) newErrors.fullName = "Full name is required"
      if (!formData.rollNumber.trim()) newErrors.rollNumber = "Roll number is required"
      if (!formData.email.trim()) {
        newErrors.email = "College email is required"
      } else if (!validateEmail(formData.email)) {
        newErrors.email = "Please enter a valid college email (.edu, .ac.in, .edu.in)"
      }
      if (!formData.year) newErrors.year = "Year is required"
      if (!formData.branch) newErrors.branch = "Branch is required"
      if (!formData.specialization) newErrors.specialization = "Specialization is required"
      if (!formData.password) {
        newErrors.password = "Password is required"
      } else if (formData.password.length < 8) {
        newErrors.password = "Password must be at least 8 characters"
      }
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match"
      }
    } else {
      if (!formData.rollNumber.trim() && !formData.email.trim()) {
        newErrors.rollNumber = "Roll number or email is required"
      }
      if (!formData.password) newErrors.password = "Password is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validateForm()) return

    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)

    // Handle success (redirect to dashboard)
    console.log("Form submitted:", formData)
  }

  const handleSocialLogin = (provider: string) => {
    console.log(`Login with ${provider}`)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex">
      {/* Left Side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-700 relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 left-1/4 w-4 h-4 bg-white/30 rotate-45"></div>
          <div className="absolute top-1/3 right-1/3 w-6 h-6 bg-white/20 rotate-12"></div>
          <div className="absolute bottom-1/3 left-1/2 w-3 h-3 bg-white/40 rotate-45"></div>
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center items-center p-12 text-white">
          <div className="max-w-md text-center">
            <div className="mb-8">
              <div className="w-20 h-20 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mx-auto mb-6">
                <GraduationCap className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-3xl font-bold mb-4">Join the PlaceHub Community</h2>
              <p className="text-blue-100 text-lg leading-relaxed">
                Connect with seniors, share experiences, and ace your placement interviews with insights from 500+
                successful candidates.
              </p>
            </div>

            {/* Illustration Elements */}
            <div className="relative">
              <div className="flex justify-center space-x-4 mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                  <User className="w-8 h-8 text-white" />
                </div>
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                  <BookOpen className="w-8 h-8 text-white" />
                </div>
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
                  <div className="font-semibold">500+</div>
                  <div className="text-blue-100">Experiences</div>
                </div>
                <div className="bg-white/10 backdrop-blur-lg rounded-lg p-4">
                  <div className="font-semibold">15+</div>
                  <div className="text-blue-100">Companies</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center p-6 lg:p-12">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="inline-flex items-center text-gray-600 hover:text-gray-900 mb-6">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>

          <div className="flex items-center mb-6">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center mr-3">
              <span className="text-white font-bold">P</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">PlaceHub</h1>
              <p className="text-gray-600 text-sm">Your placement success partner</p>
            </div>
          </div>

          {/* Tab Switcher */}
          <div className="flex bg-gray-100 p-1 rounded-lg mb-6">
            <button
              onClick={() => setActiveTab("login")}
              className={cn(
                "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
                activeTab === "login" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900",
              )}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab("register")}
              className={cn(
                "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all",
                activeTab === "register" ? "bg-white text-blue-600 shadow-sm" : "text-gray-600 hover:text-gray-900",
              )}
            >
              Register
            </button>
          </div>
        </div>

        {/* Form */}
        <Card className="backdrop-blur-lg bg-white/80 border-white/20 shadow-xl">
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="space-y-6">
              {activeTab === "register" ? (
                <>
                  {/* Full Name */}
                  <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-sm font-medium text-gray-700">
                      Full Name *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => updateFormData("fullName", e.target.value)}
                        className={cn("pl-10", errors.fullName && "border-red-500")}
                        placeholder="Enter your full name"
                      />
                    </div>
                    {errors.fullName && <p className="text-red-500 text-xs">{errors.fullName}</p>}
                  </div>

                  {/* Roll Number */}
                  <div className="space-y-2">
                    <Label htmlFor="rollNumber" className="text-sm font-medium text-gray-700">
                      College Roll Number *
                    </Label>
                    <div className="relative">
                      <GraduationCap className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="rollNumber"
                        type="text"
                        value={formData.rollNumber}
                        onChange={(e) => updateFormData("rollNumber", e.target.value)}
                        className={cn("pl-10", errors.rollNumber && "border-red-500")}
                        placeholder="Enter your roll number"
                      />
                    </div>
                    {errors.rollNumber && <p className="text-red-500 text-xs">{errors.rollNumber}</p>}
                  </div>

                  {/* College Email */}
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                      College Email *
                    </Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => updateFormData("email", e.target.value)}
                        className={cn("pl-10", errors.email && "border-red-500")}
                        placeholder="your.email@college.edu"
                      />
                    </div>
                    {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                  </div>

                  {/* Year and Branch Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Year */}
                    <div className="space-y-2">
                      <Label htmlFor="year" className="text-sm font-medium text-gray-700">
                        Year *
                      </Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select
                          id="year"
                          value={formData.year}
                          onChange={(e) => updateFormData("year", e.target.value)}
                          className={cn(
                            "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white",
                            errors.year && "border-red-500",
                          )}
                        >
                          <option value="">Select year</option>
                          <option value="2024">2024</option>
                          <option value="2023">2023</option>
                          <option value="2022">2022</option>
                          <option value="2021">2021</option>
                        </select>
                      </div>
                      {errors.year && <p className="text-red-500 text-xs">{errors.year}</p>}
                    </div>

                    {/* Branch */}
                    <div className="space-y-2">
                      <Label htmlFor="branch" className="text-sm font-medium text-gray-700">
                        Branch *
                      </Label>
                      <div className="relative">
                        <BookOpen className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select
                          id="branch"
                          value={formData.branch}
                          onChange={(e) => {
                            updateFormData("branch", e.target.value)
                            updateFormData("specialization", "") // Reset specialization
                          }}
                          className={cn(
                            "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white",
                            errors.branch && "border-red-500",
                          )}
                        >
                          <option value="">Select branch</option>
                          {branches.map((branch) => (
                            <option key={branch} value={branch}>
                              {branch}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.branch && <p className="text-red-500 text-xs">{errors.branch}</p>}
                    </div>
                  </div>

                  {/* Specialization */}
                  {formData.branch && (
                    <div className="space-y-2">
                      <Label htmlFor="specialization" className="text-sm font-medium text-gray-700">
                        Specialization *
                      </Label>
                      <div className="relative">
                        <Award className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                        <select
                          id="specialization"
                          value={formData.specialization}
                          onChange={(e) => updateFormData("specialization", e.target.value)}
                          className={cn(
                            "w-full pl-10 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white",
                            errors.specialization && "border-red-500",
                          )}
                        >
                          <option value="">Select specialization</option>
                          {specializations[formData.branch]?.map((spec) => (
                            <option key={spec} value={spec}>
                              {spec}
                            </option>
                          ))}
                        </select>
                      </div>
                      {errors.specialization && <p className="text-red-500 text-xs">{errors.specialization}</p>}
                    </div>
                  )}

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                      Password *
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => updateFormData("password", e.target.value)}
                        className={cn("pl-10 pr-10", errors.password && "border-red-500")}
                        placeholder="Create a strong password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
                  </div>

                  {/* Confirm Password */}
                  <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700">
                      Confirm Password *
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="confirmPassword"
                        type={showConfirmPassword ? "text" : "password"}
                        value={formData.confirmPassword}
                        onChange={(e) => updateFormData("confirmPassword", e.target.value)}
                        className={cn("pl-10 pr-10", errors.confirmPassword && "border-red-500")}
                        placeholder="Confirm your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.confirmPassword && <p className="text-red-500 text-xs">{errors.confirmPassword}</p>}
                  </div>
                </>
              ) : (
                <>
                  {/* Login Form */}
                  {/* Roll Number or Email */}
                  <div className="space-y-2">
                    <Label htmlFor="loginId" className="text-sm font-medium text-gray-700">
                      Roll Number or Email *
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="loginId"
                        type="text"
                        value={formData.rollNumber || formData.email}
                        onChange={(e) => {
                          const value = e.target.value
                          if (value.includes("@")) {
                            updateFormData("email", value)
                            updateFormData("rollNumber", "")
                          } else {
                            updateFormData("rollNumber", value)
                            updateFormData("email", "")
                          }
                        }}
                        className={cn("pl-10", errors.rollNumber && "border-red-500")}
                        placeholder="Enter roll number or email"
                      />
                    </div>
                    {errors.rollNumber && <p className="text-red-500 text-xs">{errors.rollNumber}</p>}
                  </div>

                  {/* Password */}
                  <div className="space-y-2">
                    <Label htmlFor="loginPassword" className="text-sm font-medium text-gray-700">
                      Password *
                    </Label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                      <Input
                        id="loginPassword"
                        type={showPassword ? "text" : "password"}
                        value={formData.password}
                        onChange={(e) => updateFormData("password", e.target.value)}
                        className={cn("pl-10 pr-10", errors.password && "border-red-500")}
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-3 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-red-500 text-xs">{errors.password}</p>}
                  </div>

                  {/* Remember Me & Forgot Password */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="rememberMe"
                        checked={formData.rememberMe}
                        onCheckedChange={(checked) => updateFormData("rememberMe", checked as boolean)}
                      />
                      <Label htmlFor="rememberMe" className="text-sm text-gray-600">
                        Remember me
                      </Label>
                    </div>
                    <button type="button" className="text-sm text-blue-600 hover:text-blue-700">
                      Forgot password?
                    </button>
                  </div>
                </>
              )}

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 text-lg font-semibold"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    {activeTab === "register" ? "Creating Account..." : "Signing In..."}
                  </>
                ) : activeTab === "register" ? (
                  "Create Account"
                ) : (
                  "Sign In"
                )}
              </Button>

              {/* Divider */}
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-300" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-white text-gray-500">Or continue with</span>
                </div>
              </div>

              {/* Social Login */}
              <div className="grid grid-cols-2 gap-3">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin("google")}
                  className="bg-transparent"
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => handleSocialLogin("linkedin")}
                  className="bg-transparent"
                >
                  <svg className="w-5 h-5 mr-2" fill="#0077B5" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                  LinkedIn
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-sm text-gray-600 mt-6">
          {activeTab === "register" ? "Already have an account? " : "Don't have an account? "}
          <button
            onClick={() => setActiveTab(activeTab === "register" ? "login" : "register")}
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            {activeTab === "register" ? "Sign in" : "Sign up"}
          </button>
        </p>
      </div>
    </div>
  )
}
