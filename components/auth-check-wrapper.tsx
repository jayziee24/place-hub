"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import AuthRequiredModal from "./auth-required-modal"

interface AuthCheckWrapperProps {
  children: React.ReactNode
  requireAuth?: boolean
  redirectTo?: string
}

// Simulated auth state - in real app, this would come from context/store
const useAuth = () => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // Simulate checking auth state from localStorage/API
    const checkAuth = () => {
      const authData = localStorage.getItem("placehub_auth")
      if (authData) {
        const parsed = JSON.parse(authData)
        setIsAuthenticated(true)
        setUser(parsed.user)
      } else {
        setIsAuthenticated(false)
      }
    }

    // Simulate async auth check
    setTimeout(checkAuth, 500)
  }, [])

  const login = async (credentials: { rollNumber: string; password: string }) => {
    // Simulate login API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simulate successful login
    const userData = {
      id: "1",
      name: "John Doe",
      rollNumber: credentials.rollNumber,
      email: "john.doe@college.edu",
    }

    localStorage.setItem("placehub_auth", JSON.stringify({ user: userData, token: "fake-token" }))
    setIsAuthenticated(true)
    setUser(userData)
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem("placehub_auth")
    setIsAuthenticated(false)
    setUser(null)
  }

  return { isAuthenticated, user, login, logout }
}

export default function AuthCheckWrapper({
  children,
  requireAuth = true,
  redirectTo = "/auth",
}: AuthCheckWrapperProps) {
  const { isAuthenticated, user, login } = useAuth()
  const [showAuthModal, setShowAuthModal] = useState(false)
  const [preservedData, setPreservedData] = useState<any>(null)
  const router = useRouter()

  useEffect(() => {
    if (isAuthenticated === false && requireAuth) {
      setShowAuthModal(true)
    }
  }, [isAuthenticated, requireAuth])

  const handleModalClose = () => {
    setShowAuthModal(false)
    // Redirect to full login page
    router.push(redirectTo)
  }

  const handleLoginSuccess = () => {
    setShowAuthModal(false)
    // If there was preserved data, restore it
    if (preservedData) {
      // In real app, you'd restore form data here
      console.log("Restoring preserved data:", preservedData)
    }
  }

  const handlePreserveData = (data: any) => {
    setPreservedData(data)
  }

  // Show loading state while checking auth
  if (isAuthenticated === null) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    )
  }

  // If auth is required and user is not authenticated, show modal
  if (requireAuth && !isAuthenticated) {
    return (
      <>
        {/* Render children in background (blurred) */}
        <div className="filter blur-sm pointer-events-none">{children}</div>

        {/* Auth Required Modal */}
        <AuthRequiredModal
          isOpen={showAuthModal}
          onClose={handleModalClose}
          onLoginSuccess={handleLoginSuccess}
          onPreserveData={handlePreserveData}
          login={login}
        />
      </>
    )
  }

  // User is authenticated or auth is not required
  return <>{children}</>
}

// Hook to use auth in components
export { useAuth }
