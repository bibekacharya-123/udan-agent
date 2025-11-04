"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/ui/file-upload"
import { Checkbox } from "@/components/ui/checkbox"
import { Eye, EyeOff, User, Mail, Lock, Phone, MapPin, Users, Camera, Calendar, UserCheck, Home, AlertCircle, FileText, Shield } from "lucide-react"
import { useState } from "react"

interface PersonalInfoStepProps {
  formData: any
  setFormData: (data: any) => void
  onNext: () => void
}

export function PersonalInfoStep({ formData, setFormData, onNext }: PersonalInfoStepProps) {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords don't match!")
      return
    }
    if (!formData.userType) {
      alert("Please select whether you are a citizen or agent!")
      return
    }
    if (formData.userType === "agent" && !formData.agentAgreement) {
      alert("Please accept the Agent Agreement to continue!")
      return
    }
    if (!formData.fullNameAsPerCitizenship || !formData.dateOfBirth || !formData.permanentAddress || 
        !formData.emergencyContactName || !formData.emergencyContactPhone) {
      alert("Please fill in all required fields!")
      return
    }
    onNext()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <Label htmlFor="userType" className="text-sm font-medium">
          I am registering as
        </Label>
        <div className="relative mt-1">
          <Users className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Select value={formData.userType} onValueChange={(value) => setFormData({ ...formData, userType: value })}>
            <SelectTrigger className="pl-10">
              <SelectValue placeholder="Select your role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="citizen">Citizen (Looking for work opportunities)</SelectItem>
              <SelectItem value="agent">Agent (Facilitating opportunities)</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div>
        <Label className="text-sm font-medium flex items-center gap-2">
          <Camera className="w-4 h-4" />
          Profile Photo
        </Label>
        <FileUpload
          accept="image/*"
          onFileSelect={(file) => setFormData({ ...formData, profileImage: file })}
          placeholder="Upload your profile photo (JPG, PNG, GIF)"
          className="mt-1"
        />
        {formData.profileImage && (
          <p className="text-sm text-muted-foreground mt-1">Selected: {formData.profileImage.name}</p>
        )}
        <p className="text-xs text-muted-foreground mt-1">💡 A professional photo increases your profile visibility</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="name" className="text-sm font-medium">
            Display Name
          </Label>
          <div className="relative mt-1">
            <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="name"
              placeholder="Enter your display name"
              className="pl-10"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />
          </div>
        </div>

        <div>
          <Label htmlFor="fullNameAsPerCitizenship" className="text-sm font-medium">
            Full Name (As per Citizenship) *
          </Label>
          <div className="relative mt-1">
            <UserCheck className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="fullNameAsPerCitizenship"
              placeholder="Full name as per official documents"
              className="pl-10"
              value={formData.fullNameAsPerCitizenship}
              onChange={(e) => setFormData({ ...formData, fullNameAsPerCitizenship: e.target.value })}
              required
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="dateOfBirth" className="text-sm font-medium">
          Date of Birth *
        </Label>
        <div className="relative mt-1">
          <Calendar className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="dateOfBirth"
            type="date"
            className="pl-10"
            value={formData.dateOfBirth}
            onChange={(e) => setFormData({ ...formData, dateOfBirth: e.target.value })}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="email" className="text-sm font-medium">
          Email Address
        </Label>
        <div className="relative mt-1">
          <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="pl-10"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Create password"
              className="pl-10 pr-10"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>

        <div>
          <Label htmlFor="confirmPassword" className="text-sm font-medium">
            Confirm Password
          </Label>
          <div className="relative mt-1">
            <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm password"
              className="pl-10 pr-10"
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
            />
            <button
              type="button"
              className="absolute right-3 top-3 text-muted-foreground hover:text-foreground"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <Label htmlFor="gender" className="text-sm font-medium">
            Gender
          </Label>
          <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
            <SelectTrigger className="mt-1">
              <SelectValue placeholder="Select gender" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="male">Male</SelectItem>
              <SelectItem value="female">Female</SelectItem>
              <SelectItem value="other">Other</SelectItem>
              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div>
          <Label htmlFor="contact" className="text-sm font-medium">
            Contact Number
          </Label>
          <div className="relative mt-1">
            <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              id="contact"
              type="tel"
              placeholder="Enter your phone number"
              className="pl-10"
              value={formData.contact}
              onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
              required
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="permanentAddress" className="text-sm font-medium">
          Permanent Address *
        </Label>
        <div className="relative mt-1">
          <Home className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Textarea
            id="permanentAddress"
            placeholder="Enter permanent address as per official documents"
            className="pl-10 min-h-[80px]"
            value={formData.permanentAddress}
            onChange={(e) => setFormData({ ...formData, permanentAddress: e.target.value })}
            required
          />
        </div>
      </div>

      <div>
        <Label htmlFor="temporaryAddress" className="text-sm font-medium">
          Temporary/Current Address
        </Label>
        <div className="relative mt-1">
          <MapPin className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Textarea
            id="temporaryAddress"
            placeholder="Enter current residential address (if different from permanent)"
            className="pl-10 min-h-[80px]"
            value={formData.temporaryAddress}
            onChange={(e) => setFormData({ ...formData, temporaryAddress: e.target.value })}
          />
        </div>
      </div>

      {/* Emergency Contact Section */}
      <div className="space-y-4 pt-4 border-t">
        <h4 className="font-medium text-lg flex items-center gap-2">
          <AlertCircle className="h-5 w-5" />
          Emergency Contact Information *
        </h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <Label htmlFor="emergencyContactName" className="text-sm font-medium">
              Emergency Contact Name
            </Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="emergencyContactName"
                placeholder="Full name of emergency contact"
                className="pl-10"
                value={formData.emergencyContactName}
                onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="emergencyContactPhone" className="text-sm font-medium">
              Emergency Contact Phone
            </Label>
            <div className="relative mt-1">
              <Phone className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                id="emergencyContactPhone"
                type="tel"
                placeholder="Emergency contact phone number"
                className="pl-10"
                value={formData.emergencyContactPhone}
                onChange={(e) => setFormData({ ...formData, emergencyContactPhone: e.target.value })}
                required
              />
            </div>
          </div>
        </div>
      </div>

      {/* Agent Agreement */}
      {formData.userType === "agent" && (
        <div className="space-y-4 pt-4 border-t">
          <h4 className="font-medium text-lg flex items-center gap-2">
            <Shield className="h-5 w-5" />
            Agent Agreement
          </h4>
          
          <div className="bg-gray-50 p-4 rounded-lg space-y-3">
            <h5 className="font-medium text-gray-900">Agent Terms and Conditions</h5>
            <div className="text-sm text-gray-700 space-y-2 max-h-32 overflow-y-auto">
              <p>• I understand that I will be facilitating job opportunities for citizens seeking overseas employment.</p>
              <p>• I agree to provide accurate information about job opportunities and maintain professional standards.</p>
              <p>• I will comply with all applicable laws and regulations regarding employment facilitation.</p>
              <p>• I understand that my profile will be subject to verification and approval by the platform administrators.</p>
              <p>• I agree to maintain confidentiality of applicant information and use it solely for employment facilitation purposes.</p>
              <p>• I will not charge excessive fees or engage in fraudulent practices.</p>
            </div>
            
            <div className="flex items-start space-x-3 pt-2">
              <Checkbox
                id="agentAgreement"
                checked={formData.agentAgreement}
                onCheckedChange={(checked) => setFormData({ ...formData, agentAgreement: !!checked })}
                className="mt-0.5"
              />
              <Label htmlFor="agentAgreement" className="text-sm leading-relaxed">
                I have read and agree to the <strong>Agent Terms and Conditions</strong> and understand my responsibilities as a facilitating agent on this platform.
              </Label>
            </div>
          </div>
        </div>
      )}

      <Button type="submit" className="w-full bg-primary hover:bg-primary/90">
        Continue to Document Upload
      </Button>
    </form>
  )
}
