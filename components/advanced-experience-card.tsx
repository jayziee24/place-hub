"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import {
  Star,
  ThumbsUp,
  Share2,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Code,
  Users,
  Calendar,
  Building,
  Copy,
  Flag,
  CheckCircle,
  XCircle,
  AlertCircle,
  Monitor,
  User,
  Briefcase,
  Timer,
  Award,
  MessageCircle,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface Question {
  id: string
  question: string
  category: "Coding" | "System Design" | "Behavioral" | "Technical" | "HR"
  difficulty: number
  answer?: string
  correctness?: "correct" | "partial" | "incorrect"
}

interface Round {
  id: string
  number: number
  type:
    | "Online Assessment"
    | "Technical Interview"
    | "System Design"
    | "HR Interview"
    | "Group Discussion"
    | "Coding Round"
  duration: string
  status: "completed" | "failed" | "not-reached"
  description: string
  questions: Question[]
  interviewerNotes?: string
}

interface ExperienceData {
  id: string
  student: {
    name: string
    year: string
    branch: string
    anonymous: boolean
    avatar?: string
  }
  company: {
    name: string
    logo: string
    brandColor: string
  }
  role: string
  interviewDate: string
  result: "selected" | "rejected" | "pending"
  difficulty: number
  preparationTime: string
  tags: string[]
  preview: string
  fullExperience: string
  rounds: Round[]
  totalRounds: number
  roundsReached: number
  helpfulVotes: number
  isHelpful: boolean
  isBookmarked: boolean
  commentsCount: number
  createdAt: string
}

interface AdvancedExperienceCardProps {
  experience: ExperienceData
  onVoteHelpful: (id: string) => void
  onBookmark: (id: string) => void
  onShare: (id: string) => void
  onReport: (id: string) => void
  onCopyQuestion: (question: string) => void
}

const roundTypeIcons = {
  "Online Assessment": Monitor,
  "Technical Interview": Code,
  "System Design": Building,
  "HR Interview": User,
  "Group Discussion": Users,
  "Coding Round": Code,
}

const categoryColors = {
  Coding: "bg-blue-100 text-blue-800 border-blue-200",
  "System Design": "bg-purple-100 text-purple-800 border-purple-200",
  Behavioral: "bg-green-100 text-green-800 border-green-200",
  Technical: "bg-orange-100 text-orange-800 border-orange-200",
  HR: "bg-pink-100 text-pink-800 border-pink-200",
}

export default function AdvancedExperienceCard({
  experience,
  onVoteHelpful,
  onBookmark,
  onShare,
  onReport,
  onCopyQuestion,
}: AdvancedExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const [expandedRounds, setExpandedRounds] = useState<{ [key: string]: boolean }>({})
  const [showComments, setShowComments] = useState(false)
  const [copiedQuestion, setCopiedQuestion] = useState<string | null>(null)

  const toggleRound = (roundId: string) => {
    setExpandedRounds((prev) => ({ ...prev, [roundId]: !prev[roundId] }))
  }

  const handleCopyQuestion = async (question: string) => {
    await navigator.clipboard.writeText(question)
    onCopyQuestion(question)
    setCopiedQuestion(question)
    setTimeout(() => setCopiedQuestion(null), 2000)
  }

  const getResultConfig = (result: string) => {
    switch (result) {
      case "selected":
        return {
          badge: "bg-green-100 text-green-800 border-green-200",
          icon: CheckCircle,
          color: "text-green-600",
        }
      case "rejected":
        return {
          badge: "bg-red-100 text-red-800 border-red-200",
          icon: XCircle,
          color: "text-red-600",
        }
      case "pending":
        return {
          badge: "bg-orange-100 text-orange-800 border-orange-200",
          icon: AlertCircle,
          color: "text-orange-600",
        }
      default:
        return {
          badge: "bg-gray-100 text-gray-800 border-gray-200",
          icon: AlertCircle,
          color: "text-gray-600",
        }
    }
  }

  const resultConfig = getResultConfig(experience.result)
  const ResultIcon = resultConfig.icon

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star key={i} className={cn("w-3 h-3", i < rating ? "text-yellow-400 fill-current" : "text-gray-300")} />
    ))
  }

  const getProgressPercentage = () => {
    return (experience.roundsReached / experience.totalRounds) * 100
  }

  const getRoundStatus = (roundNumber: number) => {
    if (roundNumber < experience.roundsReached) return "completed"
    if (roundNumber === experience.roundsReached && experience.result === "rejected") return "failed"
    if (roundNumber <= experience.roundsReached) return "completed"
    return "not-reached"
  }

  return (
    <Card className="w-full transition-all duration-300 hover:shadow-lg">
      <CardContent className="p-0">
        {/* Card Header */}
        <div className="p-6 pb-4">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center space-x-3">
              {/* Student Avatar */}
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                  {experience.student.anonymous
                    ? "A"
                    : experience.student.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                </AvatarFallback>
              </Avatar>

              {/* Student Info */}
              <div>
                <div className="flex items-center space-x-2">
                  {experience.student.anonymous ? (
                    <Badge variant="secondary" className="text-xs">
                      Anonymous
                    </Badge>
                  ) : (
                    <span className="font-medium text-gray-900">{experience.student.name}</span>
                  )}
                </div>
                <div className="text-sm text-gray-600">
                  {experience.student.year} • {experience.student.branch}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onBookmark(experience.id)}
                className={cn("p-2", experience.isBookmarked ? "text-blue-600" : "text-gray-400 hover:text-gray-600")}
              >
                <Bookmark className={cn("w-4 h-4", experience.isBookmarked && "fill-current")} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onShare(experience.id)}
                className="p-2 text-gray-400 hover:text-gray-600"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Company and Role */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold"
                style={{ backgroundColor: experience.company.brandColor }}
              >
                {experience.company.logo}
              </div>
              <div>
                <div className="font-semibold text-gray-900">{experience.company.name}</div>
                <div className="text-sm text-gray-600">{experience.role}</div>
              </div>
            </div>

            {/* Date and Result */}
            <div className="text-right">
              <div className="flex items-center space-x-2 mb-1">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-sm text-gray-600">{experience.interviewDate}</span>
              </div>
              <Badge className={cn("text-xs font-medium border", resultConfig.badge)}>
                <ResultIcon className="w-3 h-3 mr-1" />
                {experience.result.charAt(0).toUpperCase() + experience.result.slice(1)}
              </Badge>
            </div>
          </div>

          {/* Round Progress Indicator */}
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                Reached Round {experience.roundsReached} of {experience.totalRounds}
              </span>
              <span className="text-sm text-gray-500">{Math.round(getProgressPercentage())}% Complete</span>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
              <div
                className="h-2 rounded-full transition-all duration-300"
                style={{
                  width: `${getProgressPercentage()}%`,
                  backgroundColor: experience.result === "selected" ? "#10b981" : experience.company.brandColor,
                }}
              />
            </div>

            {/* Round Icons */}
            <div className="flex items-center space-x-2">
              {Array.from({ length: experience.totalRounds }, (_, i) => {
                const roundNumber = i + 1
                const round = experience.rounds.find((r) => r.number === roundNumber)
                const status = getRoundStatus(roundNumber)
                const RoundIcon = round ? roundTypeIcons[round.type] : Monitor

                return (
                  <div
                    key={i}
                    className={cn(
                      "flex items-center justify-center w-8 h-8 rounded-full text-xs font-medium transition-all",
                      status === "completed" && "bg-green-100 text-green-600",
                      status === "failed" && "bg-red-100 text-red-600",
                      status === "not-reached" && "bg-gray-100 text-gray-400",
                    )}
                    title={round?.type || `Round ${roundNumber}`}
                  >
                    <RoundIcon className="w-4 h-4" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        {/* Preview Section */}
        <div className="px-6 pb-4">
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{experience.preview}</p>

          {/* Key Metrics */}
          <div className="flex items-center space-x-4 mb-4">
            <div className="flex items-center space-x-1 bg-gray-50 px-3 py-2 rounded-lg">
              <Award className="w-4 h-4 text-gray-500" />
              <span className="text-xs text-gray-600 mr-1">Difficulty:</span>
              <div className="flex items-center space-x-0.5">{renderStars(experience.difficulty)}</div>
            </div>

            <div className="flex items-center space-x-1 bg-gray-50 px-3 py-2 rounded-lg">
              <Timer className="w-4 h-4 text-gray-500" />
              <span className="text-xs text-gray-600">Prep:</span>
              <span className="text-xs font-medium text-gray-900">{experience.preparationTime}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-4">
            {experience.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" className="text-xs">
                #{tag}
              </Badge>
            ))}
            {experience.tags.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{experience.tags.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        {/* Expandable Details */}
        <Collapsible open={isExpanded} onOpenChange={setIsExpanded}>
          <div className="px-6 pb-4">
            <CollapsibleTrigger asChild>
              <Button variant="ghost" className="w-full justify-between p-0 h-auto">
                <span className="text-sm font-medium text-blue-600">
                  {isExpanded ? "Show Less" : "Read Full Experience"}
                </span>
                {isExpanded ? (
                  <ChevronUp className="w-4 h-4 text-blue-600" />
                ) : (
                  <ChevronDown className="w-4 h-4 text-blue-600" />
                )}
              </Button>
            </CollapsibleTrigger>
          </div>

          <CollapsibleContent className="px-6 pb-4 space-y-6">
            {/* Full Experience Text */}
            <div className="prose prose-sm max-w-none">
              <div className="whitespace-pre-wrap text-gray-700 leading-relaxed">{experience.fullExperience}</div>
            </div>

            {/* Round-wise Breakdown */}
            <div>
              <h4 className="font-semibold text-gray-900 mb-4 flex items-center">
                <Briefcase className="w-4 h-4 mr-2" />
                Round-wise Breakdown
              </h4>

              <div className="space-y-3">
                {experience.rounds.map((round) => {
                  const RoundIcon = roundTypeIcons[round.type]
                  const isRoundExpanded = expandedRounds[round.id]

                  return (
                    <Card key={round.id} className="border border-gray-200">
                      <Collapsible open={isRoundExpanded} onOpenChange={() => toggleRound(round.id)}>
                        <CollapsibleTrigger asChild>
                          <div className="p-4 cursor-pointer hover:bg-gray-50 transition-colors">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-3">
                                <div
                                  className={cn(
                                    "w-8 h-8 rounded-full flex items-center justify-center",
                                    round.status === "completed" && "bg-green-100 text-green-600",
                                    round.status === "failed" && "bg-red-100 text-red-600",
                                    round.status === "not-reached" && "bg-gray-100 text-gray-400",
                                  )}
                                >
                                  <RoundIcon className="w-4 h-4" />
                                </div>
                                <div>
                                  <div className="font-medium text-gray-900">
                                    Round {round.number}: {round.type}
                                  </div>
                                  <div className="text-sm text-gray-600">
                                    Duration: {round.duration} • {round.questions.length} questions
                                  </div>
                                </div>
                              </div>
                              <ChevronDown
                                className={cn(
                                  "w-4 h-4 text-gray-400 transition-transform",
                                  isRoundExpanded && "rotate-180",
                                )}
                              />
                            </div>
                          </div>
                        </CollapsibleTrigger>

                        <CollapsibleContent>
                          <div className="px-4 pb-4 border-t border-gray-100">
                            <div className="pt-4 space-y-4">
                              {/* Round Description */}
                              <div>
                                <h5 className="font-medium text-gray-900 mb-2">Experience</h5>
                                <p className="text-sm text-gray-700 leading-relaxed">{round.description}</p>
                              </div>

                              {/* Questions */}
                              {round.questions.length > 0 && (
                                <div>
                                  <h5 className="font-medium text-gray-900 mb-3">Questions Asked</h5>
                                  <div className="space-y-3">
                                    {round.questions.map((question) => (
                                      <div key={question.id} className="bg-gray-50 rounded-lg p-3">
                                        <div className="flex items-start justify-between mb-2">
                                          <Badge
                                            className={cn(
                                              "text-xs font-medium border",
                                              categoryColors[question.category],
                                            )}
                                          >
                                            {question.category}
                                          </Badge>
                                          <div className="flex items-center space-x-2">
                                            <div className="flex items-center space-x-0.5">
                                              {renderStars(question.difficulty)}
                                            </div>
                                            <Button
                                              variant="ghost"
                                              size="sm"
                                              onClick={() => handleCopyQuestion(question.question)}
                                              className="p-1 h-auto"
                                            >
                                              {copiedQuestion === question.question ? (
                                                <CheckCircle className="w-3 h-3 text-green-600" />
                                              ) : (
                                                <Copy className="w-3 h-3 text-gray-400" />
                                              )}
                                            </Button>
                                          </div>
                                        </div>

                                        <p className="text-sm text-gray-900 font-medium mb-2">{question.question}</p>

                                        {question.answer && (
                                          <div>
                                            <span className="text-xs text-gray-600 font-medium">Your Answer:</span>
                                            <p className="text-sm text-gray-700 mt-1">{question.answer}</p>
                                          </div>
                                        )}

                                        {question.correctness && (
                                          <div className="mt-2">
                                            <Badge
                                              className={cn(
                                                "text-xs",
                                                question.correctness === "correct" && "bg-green-100 text-green-800",
                                                question.correctness === "partial" && "bg-yellow-100 text-yellow-800",
                                                question.correctness === "incorrect" && "bg-red-100 text-red-800",
                                              )}
                                            >
                                              {question.correctness === "correct" && "✓ Correct"}
                                              {question.correctness === "partial" && "~ Partially Correct"}
                                              {question.correctness === "incorrect" && "✗ Incorrect"}
                                            </Badge>
                                          </div>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Interviewer Notes */}
                              {round.interviewerNotes && (
                                <div>
                                  <h5 className="font-medium text-gray-900 mb-2">Additional Notes</h5>
                                  <p className="text-sm text-gray-700 italic">{round.interviewerNotes}</p>
                                </div>
                              )}
                            </div>
                          </div>
                        </CollapsibleContent>
                      </Collapsible>
                    </Card>
                  )
                })}
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-gray-100 bg-gray-50">
          <div className="flex items-center justify-between">
            {/* Left Actions */}
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onVoteHelpful(experience.id)}
                className={cn("flex items-center space-x-2", experience.isHelpful ? "text-blue-600" : "text-gray-600")}
              >
                <ThumbsUp className={cn("w-4 h-4", experience.isHelpful && "fill-current")} />
                <span className="text-sm">{experience.helpfulVotes}</span>
                <span className="text-sm">Helpful</span>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowComments(!showComments)}
                className="flex items-center space-x-2 text-gray-600"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="text-sm">{experience.commentsCount}</span>
                <span className="text-sm">Comments</span>
              </Button>
            </div>

            {/* Right Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onReport(experience.id)}
                className="text-gray-400 hover:text-red-600"
              >
                <Flag className="w-4 h-4" />
              </Button>

              <span className="text-xs text-gray-500">{experience.createdAt}</span>
            </div>
          </div>

          {/* Comments Section */}
          <Collapsible open={showComments} onOpenChange={setShowComments}>
            <CollapsibleContent>
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-center text-sm text-gray-500">Comments feature coming soon...</div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </CardContent>
    </Card>
  )
}
