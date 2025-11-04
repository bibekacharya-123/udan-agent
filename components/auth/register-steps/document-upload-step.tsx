"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { FileUpload } from "@/components/ui/file-upload"
import { ArrowLeft, FileText, Calendar, Hash, Shield } from "lucide-react"

interface DocumentUploadStepProps {
  formData: any
  setFormData: (data: any) => void
  onPrev: () => void
  onSubmit: () => void
}

export function DocumentUploadStep({ formData, setFormData, onPrev, onSubmit }: DocumentUploadStepProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.citizenshipNumber || !formData.citizenshipIssueDate) {
      alert("Please fill in all document details!")
      return
    }
    if (!formData.citizenshipImage) {
      alert("Please upload your identity document!")
      return
    }
    
    // Show verification notice for agents
    if (formData.userType === "agent") {
      alert("Registration submitted! Your agent account will be reviewed and verified within 2-3 business days. You'll receive an email notification once verification is complete.")
    }
    
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-6">
        <FileText className="mx-auto h-12 w-12 text-primary mb-3" />
        <h3 className="text-lg font-semibold text-gray-900">Identity Document Upload</h3>
        <p className="text-sm text-muted-foreground mt-1">
          Please provide your identity document details and upload a clear copy for verification
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <Label htmlFor="nationalIdType" className="text-sm font-medium">
            Document Type
          </Label>
          <div className="relative mt-1">
            <Shield className="absolute left-3 top-3 h-4 w-4 text-muted-foreground z-10" />
            <Select
              value={formData.nationalIdType}
              onValueChange={(value) => setFormData({ ...formData, nationalIdType: value })}
            >
              <SelectTrigger className="pl-10">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="citizenship">Citizenship Certificate</SelectItem>
                <SelectItem value="national-id">National Identity Card</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="citizenshipNumber" className="text-sm font-medium">
              {formData.nationalIdType === "citizenship" ? "Citizenship Number" : "National ID Number"}
            </Label>
            <div className="relative mt-1">
              <Hash className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="citizenshipNumber"
                placeholder={formData.nationalIdType === "citizenship" ? "Enter your citizenship number (e.g., 12-34-56-78901)" : "Enter your national ID number"}
                className="pl-10"
                value={formData.citizenshipNumber}
                onChange={(e) => setFormData({ ...formData, citizenshipNumber: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="citizenshipIssueDate" className="text-sm font-medium">
              Issue Date
            </Label>
            <div className="relative mt-1">
              <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="citizenshipIssueDate"
                type="date"
                className="pl-10"
                value={formData.citizenshipIssueDate}
                onChange={(e) => setFormData({ ...formData, citizenshipIssueDate: e.target.value })}
                required
              />
            </div>
          </div>
        </div>

        <div>
          <Label className="text-sm font-medium">
            {formData.nationalIdType === "citizenship" ? "Citizenship Document Copy" : "National ID Document Copy"}
          </Label>
          <div className="mt-1">
            <FileUpload
              accept="image/*,.pdf"
              onFileSelect={(file) => setFormData({ ...formData, citizenshipImage: file })}
              placeholder={`Upload ${formData.nationalIdType === "citizenship" ? "citizenship certificate" : "national ID"} (Image or PDF)`}
            />
            {formData.citizenshipImage && (
              <p className="text-sm text-muted-foreground mt-1">Selected: {formData.citizenshipImage.name}</p>
            )}
          </div>
          <p className="text-xs text-muted-foreground mt-1">Accepted formats: JPG, PNG, PDF (Max size: 5MB)</p>
        </div>

        {/* Verification Notice for Agents */}
        {formData.userType === "agent" && (
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-blue-600 mt-0.5" />
              <div className="space-y-1">
                <h4 className="font-medium text-blue-900">Agent Verification Process</h4>
                <p className="text-sm text-blue-700">
                  As an agent, your account will undergo verification before approval. This process typically takes 2-3 business days.
                  You'll receive email notifications about your verification status.
                </p>
                <p className="text-xs text-blue-600">
                  <strong>Required:</strong> Valid identity document and completion of agent agreement
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="button" variant="outline" onClick={onPrev} className="flex-1 bg-transparent">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button type="submit" className="flex-1 bg-primary hover:bg-primary/90">
          Complete Registration
        </Button>
      </div>
    </form>
  )
}
