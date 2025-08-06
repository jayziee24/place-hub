import AuthCheckWrapper from "../../components/auth-check-wrapper"
import EnhancedShareExperience from "../../components/enhanced-share-experience"

export default function ProtectedSharePage() {
  return (
    <AuthCheckWrapper requireAuth={true} redirectTo="/auth">
      <EnhancedShareExperience />
    </AuthCheckWrapper>
  )
}
