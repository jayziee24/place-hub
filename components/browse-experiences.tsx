"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function BrowseExperiences() {
  const router = useRouter()

  useEffect(() => {
    // Redirect to the new company-based browse page
    router.replace("/browse-companies")
  }, [router])

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
        <p className="text-gray-600">Redirecting to company browse...</p>
      </div>
    </div>
  )
}
