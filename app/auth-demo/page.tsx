import AuthCheckWrapper from "../../components/auth-check-wrapper"
import EnhancedShareExperience from "../../components/enhanced-share-experience"
import AuthDemoControls from "../../components/auth-demo-controls"

export default function AuthDemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Authentication Demo</h1>

          <AuthDemoControls />

          <AuthCheckWrapper requireAuth={true} redirectTo="/auth">
            <EnhancedShareExperience />
          </AuthCheckWrapper>
        </div>
      </div>
    </div>
  )
}
