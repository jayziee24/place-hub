"use client"

import { useState } from "react"
import AdvancedExperienceCard from "./advanced-experience-card"
import ExperienceCardSkeleton from "./experience-card-skeleton"
import { Button } from "@/components/ui/button"

// Mock data for demonstration
const mockExperience = {
  id: "exp-1",
  student: {
    name: "Rahul Sharma",
    year: "2024",
    branch: "Computer Science",
    anonymous: false,
    avatar: undefined,
  },
  company: {
    name: "Google",
    logo: "G",
    brandColor: "#4285F4",
  },
  role: "Software Engineer",
  interviewDate: "March 15, 2024",
  result: "selected" as const,
  difficulty: 4,
  preparationTime: "2 months",
  tags: ["SystemDesign", "ReactJS", "BehavioralQuestions", "Algorithms", "DataStructures"],
  preview:
    "The interview process was comprehensive and well-structured. Started with an online assessment focusing on data structures and algorithms, followed by multiple technical rounds. The interviewers were friendly and provided hints when needed.",
  fullExperience: `The Google interview process was one of the most challenging yet rewarding experiences I've had. The entire process spanned over 6 weeks and consisted of 4 rounds.

**Preparation Strategy:**
I spent about 2 months preparing intensively. My preparation included:
- Solving 300+ LeetCode problems (focusing on medium and hard)
- Reading "Cracking the Coding Interview" twice
- Practicing system design with friends
- Mock interviews on Pramp and InterviewBit

**Overall Experience:**
The process was transparent and well-organized. Each interviewer was professional and genuinely interested in understanding my thought process rather than just getting the right answer. The feedback was constructive, and even when I struggled with certain questions, the interviewers guided me in the right direction.

**Key Takeaways:**
1. Focus on explaining your thought process clearly
2. Don't hesitate to ask clarifying questions
3. Practice coding on a whiteboard/paper
4. Be honest about what you don't know
5. Show enthusiasm for the role and company

The entire experience reinforced my desire to work at Google, and I'm grateful for the opportunity to join such an innovative team.`,
  rounds: [
    {
      id: "round-1",
      number: 1,
      type: "Online Assessment" as const,
      duration: "90 minutes",
      status: "completed" as const,
      description:
        "The online assessment consisted of 2 coding problems and 1 system design question. The coding problems were of medium difficulty, focusing on arrays and dynamic programming. The system design question asked about designing a URL shortener service.",
      questions: [
        {
          id: "q1",
          question: "Given an array of integers, find the maximum sum of a contiguous subarray (Kadane's Algorithm).",
          category: "Coding" as const,
          difficulty: 3,
          answer:
            "I used Kadane's algorithm with dynamic programming approach. Maintained current_sum and max_sum variables, updating them as I iterate through the array.",
          correctness: "correct" as const,
        },
        {
          id: "q2",
          question:
            "Design a URL shortener service like bit.ly. Discuss the database schema, API design, and scalability considerations.",
          category: "System Design" as const,
          difficulty: 4,
          answer:
            "Proposed a solution using base62 encoding for short URLs, MySQL for metadata storage, Redis for caching, and load balancers for scalability. Discussed rate limiting and analytics tracking.",
          correctness: "correct" as const,
        },
      ],
    },
    {
      id: "round-2",
      number: 2,
      type: "Technical Interview" as const,
      duration: "45 minutes",
      status: "completed" as const,
      description:
        "First technical interview focused on data structures and algorithms. The interviewer was very friendly and encouraged me to think out loud. We discussed time and space complexity for each solution.",
      questions: [
        {
          id: "q3",
          question: "Implement a LRU (Least Recently Used) cache with O(1) get and put operations.",
          category: "Coding" as const,
          difficulty: 4,
          answer:
            "Used a combination of HashMap and Doubly Linked List. HashMap for O(1) access and DLL for maintaining the order of usage.",
          correctness: "correct" as const,
        },
        {
          id: "q4",
          question: "Given a binary tree, find the maximum path sum between any two nodes.",
          category: "Coding" as const,
          difficulty: 5,
          answer:
            "Used recursive approach with post-order traversal. For each node, calculated the maximum path sum including that node and updated the global maximum.",
          correctness: "partial" as const,
        },
      ],
      interviewerNotes:
        "Candidate showed strong problem-solving skills and good communication. Explained the approach clearly before coding.",
    },
    {
      id: "round-3",
      number: 3,
      type: "System Design" as const,
      duration: "60 minutes",
      status: "completed" as const,
      description:
        "Deep dive into system design. Asked to design a chat application like WhatsApp. Covered scalability, real-time messaging, data storage, and mobile considerations.",
      questions: [
        {
          id: "q5",
          question:
            "Design a real-time chat application that can handle millions of users. Discuss the architecture, database design, and how you would handle real-time messaging.",
          category: "System Design" as const,
          difficulty: 5,
          answer:
            "Proposed microservices architecture with WebSocket connections for real-time messaging, message queues for reliability, database sharding for scalability, and CDN for media files.",
          correctness: "correct" as const,
        },
      ],
    },
    {
      id: "round-4",
      number: 4,
      type: "HR Interview" as const,
      duration: "30 minutes",
      status: "completed" as const,
      description:
        "Final round with HR focusing on cultural fit, motivation, and career goals. Discussed my background, why I want to join Google, and my long-term aspirations.",
      questions: [
        {
          id: "q6",
          question: "Why do you want to work at Google?",
          category: "Behavioral" as const,
          difficulty: 2,
          answer:
            "Explained my passion for technology, Google's impact on billions of users, the innovative culture, and opportunities for growth and learning.",
          correctness: "correct" as const,
        },
        {
          id: "q7",
          question: "Describe a challenging project you worked on and how you overcame the difficulties.",
          category: "Behavioral" as const,
          difficulty: 3,
          answer:
            "Discussed my final year project on distributed systems, the technical challenges faced, how I collaborated with team members, and the successful outcome.",
          correctness: "correct" as const,
        },
      ],
    },
  ],
  totalRounds: 4,
  roundsReached: 4,
  helpfulVotes: 47,
  isHelpful: false,
  isBookmarked: false,
  commentsCount: 12,
  createdAt: "2 days ago",
}

const anonymousExperience = {
  ...mockExperience,
  id: "exp-2",
  student: {
    ...mockExperience.student,
    anonymous: true,
  },
  company: {
    name: "Microsoft",
    logo: "M",
    brandColor: "#0078D4",
  },
  result: "rejected" as const,
  roundsReached: 2,
  preview:
    "Unfortunately didn't make it past the second round, but learned a lot from the experience. The technical questions were quite challenging and I struggled with the system design portion.",
  helpfulVotes: 23,
  createdAt: "1 week ago",
}

export default function ExperienceShowcaseAdvanced() {
  const [loading, setLoading] = useState(false)
  const [experiences, setExperiences] = useState([mockExperience, anonymousExperience])

  const handleVoteHelpful = (id: string) => {
    setExperiences((prev) =>
      prev.map((exp) =>
        exp.id === id
          ? {
              ...exp,
              isHelpful: !exp.isHelpful,
              helpfulVotes: exp.isHelpful ? exp.helpfulVotes - 1 : exp.helpfulVotes + 1,
            }
          : exp,
      ),
    )
  }

  const handleBookmark = (id: string) => {
    setExperiences((prev) => prev.map((exp) => (exp.id === id ? { ...exp, isBookmarked: !exp.isBookmarked } : exp)))
  }

  const handleShare = (id: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/experience/${id}`)
    alert("Experience link copied to clipboard!")
  }

  const handleReport = (id: string) => {
    alert("Experience reported for moderation. Thank you for helping keep our community safe.")
  }

  const handleCopyQuestion = (question: string) => {
    console.log("Question copied:", question)
  }

  const loadMoreExperiences = () => {
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Advanced Experience Cards</h1>
          <p className="text-gray-600">Detailed interview experiences with round-by-round breakdown</p>
        </div>

        <div className="space-y-8">
          {experiences.map((experience) => (
            <AdvancedExperienceCard
              key={experience.id}
              experience={experience}
              onVoteHelpful={handleVoteHelpful}
              onBookmark={handleBookmark}
              onShare={handleShare}
              onReport={handleReport}
              onCopyQuestion={handleCopyQuestion}
            />
          ))}

          {loading && (
            <div className="space-y-8">
              <ExperienceCardSkeleton />
              <ExperienceCardSkeleton />
            </div>
          )}

          <div className="text-center">
            <Button onClick={loadMoreExperiences} disabled={loading} variant="outline" className="bg-transparent">
              {loading ? "Loading..." : "Load More Experiences"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
