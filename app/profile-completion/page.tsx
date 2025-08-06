"use client"

import { useState } from "react"
import ProfileCompletionModal from "../../components/profile-completion-modal"
import { Button } from "@/components/ui/button"

export default function ProfileCompletionPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleComplete = (data: any) => {
    console.log("Profile completed:", data)
    setIsModalOpen(false)
    // Redirect to dashboard or show success message
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900 mb-4">Profile Completion Demo</h1>
        <p className="text-gray-600 mb-6">Click the button below to see the profile completion modal</p>
        <Button onClick={() => setIsModalOpen(true)} className="bg-blue-600 hover:bg-blue-700">
          Open Profile Completion Modal
        </Button>
      </div>

      <ProfileCompletionModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onComplete={handleComplete} />
    </div>
  )
}
