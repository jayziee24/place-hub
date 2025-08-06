import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, ThumbsUp, Share2, Tag } from "lucide-react"
import { cn } from "@/lib/utils"

interface ExperienceCardProps {
  company: string
  role: string
  date: string
  status: "selected" | "rejected" | "pending"
  experience: string
  difficulty: number
  helpfulVotes: number
  tags: string[]
  companyLogo?: string
}

const statusConfig = {
  selected: {
    badge: "bg-green-100 text-green-800 border-green-200",
    accent: "border-green-200",
    hoverAccent: "hover:border-green-300",
  },
  rejected: {
    badge: "bg-red-100 text-red-800 border-red-200",
    accent: "border-red-200",
    hoverAccent: "hover:border-red-300",
  },
  pending: {
    badge: "bg-orange-100 text-orange-800 border-orange-200",
    accent: "border-orange-200",
    hoverAccent: "hover:border-orange-300",
  },
}

export default function ExperienceCard({
  company,
  role,
  date,
  status,
  experience,
  difficulty,
  helpfulVotes,
  tags,
  companyLogo,
}: ExperienceCardProps) {
  const config = statusConfig[status]

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("w-4 h-4", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")} />
    ))
  }

  const truncateText = (text: string, maxLines = 3) => {
    const words = text.split(" ")
    const maxWords = maxLines * 12 // Approximate words per line
    if (words.length > maxWords) {
      return words.slice(0, maxWords).join(" ") + "..."
    }
    return text
  }

  return (
    <Card
      className={cn(
        "w-full max-w-80 bg-white border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 cursor-pointer",
        config.accent,
        config.hoverAccent,
      )}
    >
      <CardContent className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
              {companyLogo ? (
                <img src={companyLogo || "/placeholder.svg"} alt={company} className="w-8 h-8 rounded" />
              ) : (
                <span className="text-white font-bold text-sm">{company.charAt(0)}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h3 className="font-semibold text-gray-900 text-lg truncate">{company}</h3>
              <p className="text-gray-600 text-sm truncate">{role}</p>
            </div>
          </div>
        </div>

        {/* Date and Status */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-gray-500 text-sm">{date}</span>
          <Badge className={cn("text-xs font-medium border", config.badge)}>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </Badge>
        </div>

        {/* Experience Preview */}
        <div className="mb-4">
          <p className="text-gray-700 text-sm leading-relaxed mb-2">{truncateText(experience)}</p>
          <button className="text-blue-600 hover:text-blue-700 text-sm font-medium transition-colors">Read More</button>
        </div>

        {/* Bottom Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          {/* Difficulty Stars */}
          <div className="flex items-center space-x-1">{renderStars(difficulty)}</div>

          {/* Helpful Votes */}
          <div className="flex items-center space-x-1 text-gray-600">
            <ThumbsUp className="w-4 h-4" />
            <span className="text-sm">{helpfulVotes}</span>
          </div>

          {/* Tags */}
          <div className="flex items-center space-x-1">
            <Tag className="w-4 h-4 text-gray-400" />
            <span className="text-xs text-gray-500">
              {tags.slice(0, 2).join(", ")}
              {tags.length > 2 && ` +${tags.length - 2}`}
            </span>
          </div>

          {/* Share Icon */}
          <button className="text-gray-400 hover:text-blue-600 transition-colors">
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </CardContent>
    </Card>
  )
}
