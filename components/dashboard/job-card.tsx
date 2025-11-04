"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MapPin, DollarSign, Clock, Building2, Zap } from "lucide-react"
import { useRouter } from "next/navigation"

interface JobCardProps {
  job: {
    id: number
    title: string
    company: string
    location: string
    salary: string
    type: string
    posted?: string
    match?: string
    logo?: string
    description?: string
    country?: string
    agency?: string
    salaryAmount?: number
    genderRequirement?: string
    isUrgent?: boolean
    isFreeJob?: boolean
    hasFreeTicket?: boolean
  }
  showMatch?: boolean
  onApply?: (jobId: number) => void
}

export function JobCard({ job, showMatch = false, onApply }: JobCardProps) {
  const router = useRouter()

  const handleApply = () => {
    router.push(`/jobs/${job.id}`)
  }

  return (
    <Card
      className={`hover:shadow-md transition-shadow relative ${job.isUrgent ? "ring-2 ring-red-500 ring-opacity-50" : ""}`}
    >
      {job.isUrgent && (
        <div className="absolute -top-2 -right-2 z-10">
          <div className="bg-red-500 text-white px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 shadow-lg">
            <Zap className="h-3 w-3" />
            URGENT
          </div>
        </div>
      )}

      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="flex-shrink-0">
            <img
              src={job.logo || "/placeholder.svg?height=48&width=48"}
              alt={job.company}
              className="h-12 w-12 rounded-lg object-cover border border-gray-200"
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold text-gray-900 text-lg leading-tight">{job.title}</h3>
                <div className="flex items-center gap-1 mt-1">
                  <Building2 className="h-4 w-4 text-gray-500" />
                  <p className="text-gray-600">{job.company}</p>
                  {job.agency && (
                    <>
                      <span className="text-gray-400">•</span>
                      <span className="text-sm text-gray-500">{job.agency}</span>
                    </>
                  )}
                </div>
              </div>

              {showMatch && job.match && (
                <Badge variant="default" className="bg-green-100 text-green-800 ml-2">
                  {job.match} match
                </Badge>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4 mb-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {job.location}
                {job.country && job.country !== job.location && <span className="text-gray-500">({job.country})</span>}
              </span>
              <span className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                {job.salary}
              </span>
              <Badge variant="secondary" className="text-xs">
                {job.type}
              </Badge>
              {job.genderRequirement &&
                job.genderRequirement !== "any" &&
                job.genderRequirement !== "no-preference" && (
                  <Badge variant="outline" className="text-xs">
                    {job.genderRequirement === "male" ? "Male Only" : "Female Only"}
                  </Badge>
                )}
              {job.isFreeJob && (
                <Badge variant="secondary" className="text-xs bg-green-100 text-green-800 border-green-200">
                  Free Job
                </Badge>
              )}
              {job.hasFreeTicket && (
                <Badge variant="secondary" className="text-xs bg-blue-100 text-blue-800 border-blue-200">
                  Free Ticket
                </Badge>
              )}
            </div>

            {job.description && <p className="text-gray-600 text-sm mb-3 line-clamp-2">{job.description}</p>}

            <div className="flex items-center justify-between">
              {job.posted && (
                <div className="flex items-center gap-1 text-sm text-gray-500">
                  <Clock className="h-4 w-4" />
                  {job.posted}
                </div>
              )}

              <Button size="sm" className="bg-primary hover:bg-primary/90" onClick={handleApply}>
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
