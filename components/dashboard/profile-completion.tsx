"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, AlertCircle, Edit, Download } from "lucide-react"

interface ProfileData {
  name: string
  email: string
  contact: string
  address: string
  gender: string
  passportNumber: string
  passportImage: File | null
  educationLevel: string
  experiences: Array<{
    company: string
    position: string
    duration: string
    description: string
  }>
  skills: string[]
  trainings: Array<{
    name: string
    provider: string
    date: string
    certificate: File | null
  }>
  profileImage: File | null
  cvPdf: File | null
  cvWord: File | null
}

interface ProfileCompletionProps {
  profileData: ProfileData
  onEdit: () => void
  onDownloadPDF: () => void
}

export function ProfileCompletion({ profileData, onEdit, onDownloadPDF }: ProfileCompletionProps) {
  // Calculate completion percentage and missing fields
  const calculateCompletion = () => {
    const fields = [
      {
        name: "Personal Information",
        completed: !!(
          profileData.name &&
          profileData.email &&
          profileData.contact &&
          profileData.address &&
          profileData.gender
        ),
      },
      { name: "Passport Details", completed: !!(profileData.passportNumber && profileData.passportImage) },
      { name: "Education Level", completed: !!profileData.educationLevel },
      { name: "Work Experience", completed: profileData.experiences.length > 0 && profileData.experiences[0].company },
      { name: "Skills", completed: profileData.skills.length > 0 && profileData.skills[0] },
      { name: "Profile Image", completed: !!profileData.profileImage },
      { name: "CV Documents", completed: !!(profileData.cvPdf || profileData.cvWord) },
      { name: "Training/Certificates", completed: profileData.trainings.length > 0 && profileData.trainings[0].name },
    ]

    const completedFields = fields.filter((field) => field.completed)
    const percentage = Math.round((completedFields.length / fields.length) * 100)
    const missingFields = fields.filter((field) => !field.completed)

    return { percentage, completedFields, missingFields, totalFields: fields.length }
  }

  const { percentage, completedFields, missingFields, totalFields } = calculateCompletion()

  const getCompletionColor = () => {
    if (percentage >= 90) return "text-green-600"
    if (percentage >= 70) return "text-yellow-600"
    return "text-red-600"
  }

  const getCompletionBadgeColor = () => {
    if (percentage >= 90) return "bg-green-100 text-green-800"
    if (percentage >= 70) return "bg-yellow-100 text-yellow-800"
    return "bg-red-100 text-red-800"
  }

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-semibold">Profile Completion</CardTitle>
          <Badge className={getCompletionBadgeColor()}>{percentage}% Complete</Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Overall Progress</span>
            <span className={`font-medium ${getCompletionColor()}`}>
              {completedFields.length} of {totalFields} sections completed
            </span>
          </div>
          <Progress value={percentage} className="h-3" />
        </div>

        {/* Completion Status */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Completed Sections */}
          <div className="space-y-3">
            <h4 className="font-medium text-green-700 flex items-center gap-2">
              <CheckCircle className="h-4 w-4" />
              Completed Sections
            </h4>
            <div className="space-y-2">
              {completedFields.map((field, index) => (
                <div key={index} className="flex items-center gap-2 text-sm">
                  <CheckCircle className="h-3 w-3 text-green-500" />
                  <span className="text-gray-700">{field.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Missing Sections */}
          {missingFields.length > 0 && (
            <div className="space-y-3">
              <h4 className="font-medium text-red-700 flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Missing Information
              </h4>
              <div className="space-y-2">
                {missingFields.map((field, index) => (
                  <div key={index} className="flex items-center gap-2 text-sm">
                    <AlertCircle className="h-3 w-3 text-red-500" />
                    <span className="text-gray-700">{field.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Suggestions */}
        {percentage < 100 && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h4 className="font-medium text-blue-800 mb-2">💡 Profile Strength Tips</h4>
            <ul className="text-sm text-blue-700 space-y-1">
              {percentage < 70 && <li>• Complete your basic information to improve visibility</li>}
              {!profileData.profileImage && <li>• Add a professional profile photo</li>}
              {!profileData.cvPdf && !profileData.cvWord && <li>• Upload your CV to attract employers</li>}
              {profileData.experiences.length === 0 && <li>• Add work experience to showcase your skills</li>}
              {profileData.skills.length === 0 && <li>• List your skills to match with relevant jobs</li>}
              {profileData.trainings.length === 0 && <li>• Include training certificates to stand out</li>}
            </ul>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button onClick={onEdit} className="flex-1 bg-transparent" variant="outline">
            <Edit className="h-4 w-4 mr-2" />
            Edit Profile
          </Button>
          <Button onClick={onDownloadPDF} className="flex-1">
            <Download className="h-4 w-4 mr-2" />
            Download CV
          </Button>
        </div>

        {/* Profile Strength Indicator */}
        <div className="text-center pt-2">
          <p className="text-sm text-gray-600">
            Profile Strength:
            <span className={`font-semibold ml-1 ${getCompletionColor()}`}>
              {percentage >= 90 ? "Excellent" : percentage >= 70 ? "Good" : "Needs Improvement"}
            </span>
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
