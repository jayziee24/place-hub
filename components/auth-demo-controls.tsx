"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "./auth-check-wrapper"

export default function AuthDemoControls() {
  const { isAuthenticated, user, logout } = useAuth()

  if (isAuthenticated === null) {
    return (
      <Card className="mb-4">
        <CardContent className="p-4">
          <div className="flex items-center justify-center">
            <div className="w-4 h-4 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mr-2"></div>
            <span className="text-sm text-gray-600">Loading auth state...</span>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle className="text-sm">Authentication Demo Controls</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {isAuthenticated ? (
          <div>
            <p className="text-sm text-green-600 mb-2">✅ Logged in as: {user?.name || user?.rollNumber}</p>
            <Button onClick={logout} variant="outline" size="sm">
              Logout (to test auth modal)
            </Button>
          </div>
        ) : (
          <div>
            <p className="text-sm text-red-600 mb-2">❌ Not logged in</p>
            <p className="text-xs text-gray-500">
              The auth modal should appear when you try to access the share experience form.
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
