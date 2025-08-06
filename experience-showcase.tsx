import ExperienceCard from "./experience-card"

export default function ExperienceShowcase() {
  const experiences = [
    {
      company: "Google",
      role: "Software Engineer",
      date: "2 days ago",
      status: "selected" as const,
      experience:
        "The interview process was comprehensive and well-structured. Started with a phone screening focusing on data structures and algorithms. The onsite included 4 rounds: 2 coding rounds with medium-level problems, 1 system design round discussing scalable web services, and 1 behavioral round. The interviewers were friendly and provided hints when needed. Overall, a positive experience that tested both technical skills and cultural fit.",
      difficulty: 4,
      helpfulVotes: 23,
      tags: ["Coding", "System Design", "Behavioral", "Onsite"],
    },
    {
      company: "Microsoft",
      role: "Product Manager",
      date: "1 week ago",
      status: "rejected" as const,
      experience:
        "Applied for the PM role and went through 3 rounds. First round was with a senior PM discussing product strategy and market analysis. Second round involved a case study about improving Microsoft Teams. Final round was with the hiring manager focusing on leadership experiences and stakeholder management. Despite good discussions, didn't make it through. Feedback was to gain more technical product experience.",
      difficulty: 3,
      helpfulVotes: 18,
      tags: ["Product Strategy", "Case Study", "Leadership", "Virtual"],
    },
    {
      company: "Amazon",
      role: "Data Scientist",
      date: "3 days ago",
      status: "pending" as const,
      experience:
        "Currently in the interview process for Data Scientist role. Had the initial phone screen last week which went well - covered statistics, machine learning concepts, and SQL queries. Now waiting for the next round which should be a technical deep-dive with coding in Python and discussing ML model deployment. The recruiter mentioned they're looking for candidates with strong analytical thinking and customer obsession mindset.",
      difficulty: 4,
      helpfulVotes: 12,
      tags: ["Statistics", "Machine Learning", "Python", "SQL"],
    },
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">Interview Experience Cards</h1>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
          {experiences.map((exp, index) => (
            <ExperienceCard
              key={index}
              company={exp.company}
              role={exp.role}
              date={exp.date}
              status={exp.status}
              experience={exp.experience}
              difficulty={exp.difficulty}
              helpfulVotes={exp.helpfulVotes}
              tags={exp.tags}
            />
          ))}
        </div>

        {/* Additional Examples */}
        <div className="mt-12">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6 text-center">More Examples</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
            <ExperienceCard
              company="Meta"
              role="Frontend Engineer"
              date="5 days ago"
              status="selected"
              experience="Great experience with Meta's interview process. The focus was heavily on React, JavaScript fundamentals, and building scalable UI components. Had to solve a live coding challenge building a mini social media feed with real-time updates."
              difficulty={5}
              helpfulVotes={31}
              tags={["React", "JavaScript", "Live Coding", "UI/UX"]}
            />

            <ExperienceCard
              company="Netflix"
              role="Backend Engineer"
              date="1 month ago"
              status="rejected"
              experience="Applied for backend role focusing on microservices architecture. The technical rounds were challenging with emphasis on distributed systems, database design, and API development. Unfortunately didn't clear the system design round."
              difficulty={5}
              helpfulVotes={15}
              tags={["Microservices", "Distributed Systems", "APIs"]}
            />

            <ExperienceCard
              company="Spotify"
              role="Mobile Developer"
              date="2 weeks ago"
              status="pending"
              experience="Currently interviewing for iOS developer position. First round covered Swift programming, iOS frameworks, and mobile app architecture. Waiting for the final round which will include a take-home project."
              difficulty={3}
              helpfulVotes={8}
              tags={["iOS", "Swift", "Mobile", "Take-home"]}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
