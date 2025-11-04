"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PersonalInfoStep } from "./register-steps/personal-info-step"
import { DocumentUploadStep } from "./register-steps/document-upload-step"
import { Progress } from "@/components/ui/progress"

export function RegisterForm() {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    // Step 1: Personal Info
    name: "",
    fullNameAsPerCitizenship: "",
    dateOfBirth: "",
    email: "",
    password: "",
    confirmPassword: "",
    gender: "",
    permanentAddress: "",
    temporaryAddress: "",
    contact: "",
    userType: "", // "citizen" or "agent"
    profileImage: null as File | null,

    // Emergency Contact
    emergencyContactName: "",
    emergencyContactPhone: "",

    // Step 2: Document Upload
    nationalIdType: "citizenship", // "citizenship" or "national-id"
    citizenshipNumber: "",
    citizenshipIssueDate: "",
    citizenshipImage: null as File | null,

    // Agent Agreement
    agentAgreement: false,
  })

  const router = useRouter()
  const totalSteps = 2
  const progress = (currentStep / totalSteps) * 100

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Registration data:", formData)
    router.push("/dashboard")
  }

  return (
    <div className="space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          Create Account
        </h2>
        <p className="text-gray-600 mt-2 text-sm lg:text-base">
          Step {currentStep} of {totalSteps}: {currentStep === 1 ? "Personal Information" : "Document Upload"}
        </p>
      </div>

      <div className="space-y-6 mb-10">
        <div className="relative">
          <Progress value={progress} className="h-3 bg-gradient-to-r from-gray-100 to-gray-200 rounded-full overflow-hidden" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary via-accent to-secondary rounded-full transition-all duration-500 ease-out"
               style={{ width: `${progress}%` }}>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full animate-shimmer"></div>
          </div>
        </div>
        
        <div className="flex justify-between items-center max-w-md mx-auto">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              currentStep >= 1 
                ? "bg-gradient-to-r from-primary to-primary/80 text-white shadow-lg scale-110" 
                : "bg-gray-200 text-gray-500"
            }`}>
              1
            </div>
            <span className={`font-medium transition-colors ${currentStep >= 1 ? "text-primary" : "text-gray-400"}`}>
              Personal Info
            </span>
          </div>
          
          <div className="flex-1 mx-6 h-0.5 bg-gray-200 rounded-full overflow-hidden">
            <div className={`h-full bg-gradient-to-r from-primary to-accent transition-all duration-500 ${
              currentStep >= 2 ? "w-full" : "w-0"
            }`}></div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
              currentStep >= 2 
                ? "bg-gradient-to-r from-accent to-secondary text-white shadow-lg scale-110" 
                : "bg-gray-200 text-gray-500"
            }`}>
              2
            </div>
            <span className={`font-medium transition-colors ${currentStep >= 2 ? "text-primary" : "text-gray-400"}`}>
              Documents
            </span>
          </div>
        </div>
      </div>

      {/* Step Content with Animation */}
      <div className="relative overflow-hidden">
        <div className={`transition-all duration-500 ease-in-out ${
          currentStep === 1 ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 absolute inset-0'
        }`}>
          <PersonalInfoStep formData={formData} setFormData={setFormData} onNext={nextStep} />
        </div>
        
        <div className={`transition-all duration-500 ease-in-out ${
          currentStep === 2 ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 absolute inset-0'
        }`}>
          <DocumentUploadStep formData={formData} setFormData={setFormData} onPrev={prevStep} onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  )
}
