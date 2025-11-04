"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { X, User, Building2, Phone, FileText, Briefcase } from "lucide-react"

interface AgentApplicationFormProps {
  jobId: number
  jobTitle: string
  company: string
  country: string
  lotNumber: string
  onClose: () => void
  onSubmit: (applicationData: any) => void
}

export function AgentApplicationForm({
  jobId,
  jobTitle,
  company,
  country,
  lotNumber,
  onClose,
  onSubmit,
}: AgentApplicationFormProps) {
  const [formData, setFormData] = useState({
    // Applicant Personal Information
    fullName: "",
    dateOfBirth: "",
    gender: "",
    phoneNumber: "",
    email: "",
    address: "",

    // Citizenship Information
    citizenshipNumber: "",
    citizenshipIssueDate: "",
    citizenshipIssueDistrict: "",

    // Experience and Skills
    workExperience: "",
    skills: "",
    education: "",

    // Emergency Contact
    emergencyContactName: "",
    emergencyContactPhone: "",
    emergencyContactRelation: "",

    // Agency Information
    agencyName: "",
    agentName: "",
    agentPhone: "",
    agentEmail: "",

    // Additional Information
    medicalConditions: "",
    additionalNotes: "",
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validate required fields
    const requiredFields = [
      "fullName",
      "dateOfBirth",
      "gender",
      "phoneNumber",
      "email",
      "address",
      "citizenshipNumber",
      "citizenshipIssueDate",
      "citizenshipIssueDistrict",
      "agencyName",
      "agentName",
      "agentPhone",
      "agentEmail",
    ]

    const missingFields = requiredFields.filter((field) => !formData[field as keyof typeof formData])

    if (missingFields.length > 0) {
      alert(`Please fill in all required fields: ${missingFields.join(", ")}`)
      return
    }

    // Create application data
    const applicationData = {
      id: `app_${Date.now()}`,
      jobId,
      jobTitle,
      company,
      country,
      lotNumber,
      appliedDate: new Date().toISOString().split("T")[0],
      currentStage: "CV Review",
      applicantData: formData,
      timeline: [
        {
          id: "cv",
          step: "CV Review",
          status: "pending",
          date: new Date().toISOString().split("T")[0],
          notes: "Application submitted by agent, waiting for CV review",
        },
        {
          id: "interview",
          step: "Interview",
          status: "not_started",
        },
        {
          id: "labour_permit",
          step: "Labour Permit",
          status: "not_started",
        },
        {
          id: "medical",
          step: "Medical Examination",
          status: "not_started",
        },
        {
          id: "air_ticket",
          step: "Air Ticket",
          status: "not_started",
        },
        {
          id: "deployment",
          step: "Candidate Deployed",
          status: "not_started",
        },
      ],
    }

    onSubmit(applicationData)
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Apply for Applicant</h2>
            <p className="text-gray-600 mt-1">
              {jobTitle} at {company} ({country})
            </p>
            <p className="text-sm text-gray-500">Lot: {lotNumber}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-5 w-5" />
          </Button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-8">
          {/* Applicant Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Applicant Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={formData.fullName}
                    onChange={(e) => handleInputChange("fullName", e.target.value)}
                    placeholder="Enter applicant's full name"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="dateOfBirth">Date of Birth *</Label>
                  <Input
                    id="dateOfBirth"
                    type="date"
                    value={formData.dateOfBirth}
                    onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="gender">Gender *</Label>
                  <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="phoneNumber">Phone Number *</Label>
                  <Input
                    id="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={(e) => handleInputChange("phoneNumber", e.target.value)}
                    placeholder="+977 98XXXXXXXX"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    placeholder="applicant@email.com"
                    required
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="address">Full Address *</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => handleInputChange("address", e.target.value)}
                  placeholder="Ward, Municipality/VDC, District, Province"
                  required
                />
              </div>
            </CardContent>
          </Card>

          {/* Citizenship Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Citizenship Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="citizenshipNumber">Citizenship Number *</Label>
                  <Input
                    id="citizenshipNumber"
                    value={formData.citizenshipNumber}
                    onChange={(e) => handleInputChange("citizenshipNumber", e.target.value)}
                    placeholder="XX-XX-XX-XXXXX"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="citizenshipIssueDate">Issue Date *</Label>
                  <Input
                    id="citizenshipIssueDate"
                    type="date"
                    value={formData.citizenshipIssueDate}
                    onChange={(e) => handleInputChange("citizenshipIssueDate", e.target.value)}
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="citizenshipIssueDistrict">Issue District *</Label>
                  <Input
                    id="citizenshipIssueDistrict"
                    value={formData.citizenshipIssueDistrict}
                    onChange={(e) => handleInputChange("citizenshipIssueDistrict", e.target.value)}
                    placeholder="e.g., Kathmandu"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Experience and Skills */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Briefcase className="h-5 w-5" />
                Experience and Skills
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="workExperience">Work Experience</Label>
                <Textarea
                  id="workExperience"
                  value={formData.workExperience}
                  onChange={(e) => handleInputChange("workExperience", e.target.value)}
                  placeholder="Describe relevant work experience..."
                />
              </div>
              <div>
                <Label htmlFor="skills">Skills</Label>
                <Textarea
                  id="skills"
                  value={formData.skills}
                  onChange={(e) => handleInputChange("skills", e.target.value)}
                  placeholder="List relevant skills..."
                />
              </div>
              <div>
                <Label htmlFor="education">Education</Label>
                <Input
                  id="education"
                  value={formData.education}
                  onChange={(e) => handleInputChange("education", e.target.value)}
                  placeholder="Highest education level"
                />
              </div>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone className="h-5 w-5" />
                Emergency Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="emergencyContactName">Contact Name</Label>
                  <Input
                    id="emergencyContactName"
                    value={formData.emergencyContactName}
                    onChange={(e) => handleInputChange("emergencyContactName", e.target.value)}
                    placeholder="Emergency contact name"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyContactPhone">Contact Phone</Label>
                  <Input
                    id="emergencyContactPhone"
                    value={formData.emergencyContactPhone}
                    onChange={(e) => handleInputChange("emergencyContactPhone", e.target.value)}
                    placeholder="+977 98XXXXXXXX"
                  />
                </div>
                <div>
                  <Label htmlFor="emergencyContactRelation">Relationship</Label>
                  <Input
                    id="emergencyContactRelation"
                    value={formData.emergencyContactRelation}
                    onChange={(e) => handleInputChange("emergencyContactRelation", e.target.value)}
                    placeholder="e.g., Father, Mother, Spouse"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Agency Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Building2 className="h-5 w-5" />
                Agency Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="agencyName">Agency Name *</Label>
                  <Input
                    id="agencyName"
                    value={formData.agencyName}
                    onChange={(e) => handleInputChange("agencyName", e.target.value)}
                    placeholder="Name of recruitment agency"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="agentName">Agent Name *</Label>
                  <Input
                    id="agentName"
                    value={formData.agentName}
                    onChange={(e) => handleInputChange("agentName", e.target.value)}
                    placeholder="Your name as agent"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="agentPhone">Agent Phone *</Label>
                  <Input
                    id="agentPhone"
                    value={formData.agentPhone}
                    onChange={(e) => handleInputChange("agentPhone", e.target.value)}
                    placeholder="+977 98XXXXXXXX"
                    required
                  />
                </div>
                <div>
                  <Label htmlFor="agentEmail">Agent Email *</Label>
                  <Input
                    id="agentEmail"
                    type="email"
                    value={formData.agentEmail}
                    onChange={(e) => handleInputChange("agentEmail", e.target.value)}
                    placeholder="agent@agency.com"
                    required
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional Information */}
          <Card>
            <CardHeader>
              <CardTitle>Additional Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="medicalConditions">Medical Conditions</Label>
                <Textarea
                  id="medicalConditions"
                  value={formData.medicalConditions}
                  onChange={(e) => handleInputChange("medicalConditions", e.target.value)}
                  placeholder="Any medical conditions or allergies..."
                />
              </div>
              <div>
                <Label htmlFor="additionalNotes">Additional Notes</Label>
                <Textarea
                  id="additionalNotes"
                  value={formData.additionalNotes}
                  onChange={(e) => handleInputChange("additionalNotes", e.target.value)}
                  placeholder="Any additional information..."
                />
              </div>
            </CardContent>
          </Card>

          {/* Form Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t border-gray-200">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" className="bg-primary hover:bg-primary/90">
              Submit Application
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
