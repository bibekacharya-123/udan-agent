"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { FileUpload } from "@/components/ui/file-upload"
import { Sidebar } from "@/components/dashboard/sidebar"
import { User, Mail, Phone, MapPin, Calendar, FileText, Edit, Save, X, Camera, CheckCircle, Users, Bell, LogOut, Shield, UserCheck, AlertCircle, Home, MapPinIcon } from "lucide-react"

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [activeNavItem, setActiveNavItem] = useState("profile")
  const [profileData, setProfileData] = useState({
    // Personal Information
    name: "John Doe",
    fullNameAsPerCitizenship: "John Michael Doe",
    dateOfBirth: "1990-05-15",
    email: "john.doe@email.com",
    contact: "+977-9841234567",
    isPhoneVerified: true,
    permanentAddress: "Ward 5, Kathmandu Metropolitan City, Bagmati Province, Nepal",
    temporaryAddress: "Thamel, Kathmandu, Nepal",
    gender: "male",
    userType: "agent", // "citizen" or "agent"
    profileImage: null as File | null,

    // Emergency Contact
    emergencyContactName: "Jane Doe",
    emergencyContactPhone: "+977-9812345678",

    // Document Information
    citizenshipNumber: "12-34-56-78901",
    citizenshipIssueDate: "2020-01-15",
    citizenshipImage: null as File | null,
    nationalIdType: "citizenship", // "citizenship" or "national-id"

    // Registration date
    registeredDate: "2024-01-15",

    // Verification status
    isVerified: true, // This would come from backend verification process
  })

  const [editData, setEditData] = useState(profileData)

  const handleEdit = () => {
    setEditData(profileData)
    setIsEditing(true)
  }

  const handleSave = () => {
    setProfileData(editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData(profileData)
    setIsEditing(false)
  }

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "jobs") {
      window.location.href = "/jobs"
    } else if (item === "applications") {
      window.location.href = "/applications"
    } else if (item === "logout") {
      // Handle logout logic
      console.log("Logging out...")
    }
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-6 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-primary">Profile Management</h1>
                <p className="text-sm text-gray-600">Manage your profile information and documents</p>
              </div>

              <div className="flex items-center gap-4">
                {!isEditing ? (
                  <Button onClick={handleEdit} className="flex items-center gap-2">
                    <Edit className="h-4 w-4" />
                    Edit Profile
                  </Button>
                ) : (
                  <div className="flex gap-2">
                    <Button variant="outline" onClick={handleCancel}>
                      <X className="h-4 w-4 mr-2" />
                      Cancel
                    </Button>
                    <Button onClick={handleSave}>
                      <Save className="h-4 w-4 mr-2" />
                      Save Changes
                    </Button>
                  </div>
                )}

                <Button variant="ghost" size="sm">
                  <Bell className="h-5 w-5" />
                </Button>
                <Avatar>
                  <AvatarImage 
                    src={
                      profileData.profileImage
                        ? URL.createObjectURL(profileData.profileImage)
                        : "/placeholder.svg?height=40&width=40"
                    }
                    alt={profileData.name}
                  />
                  <AvatarFallback>
                    {profileData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={() => handleNavigation("logout")}>
                  <LogOut className="h-5 w-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="p-6">
            <div className="max-w-4xl mx-auto">

        {/* Profile Overview Card */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="flex items-center gap-6">
              <div className="relative">
                <Avatar className="h-24 w-24">
                  <AvatarImage
                    src={
                      profileData.profileImage
                        ? URL.createObjectURL(profileData.profileImage)
                        : "/placeholder.svg?height=96&width=96"
                    }
                    alt={profileData.name}
                  />
                  <AvatarFallback className="text-2xl">
                    {profileData.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </AvatarFallback>
                </Avatar>
                {isEditing && (
                  <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center cursor-pointer">
                    <Camera className="h-6 w-6 text-white" />
                  </div>
                )}
              </div>

              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{profileData.name}</h2>
                  <Badge variant={profileData.userType === "agent" ? "default" : "secondary"}>
                    {profileData.userType === "agent" ? "Agent" : "Citizen"}
                  </Badge>
                  {profileData.isVerified ? (
                    <Badge variant="outline" className="text-green-600 border-green-300 bg-green-50">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  ) : (
                    <Badge variant="outline" className="text-orange-600 border-orange-300 bg-orange-50">
                      <AlertCircle className="h-3 w-3 mr-1" />
                      Pending Verification
                    </Badge>
                  )}
                </div>
                <div className="space-y-1 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    <span>{profileData.email}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    <span>{profileData.contact}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    <span>{profileData.permanentAddress}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    <span>Member since {new Date(profileData.registeredDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Details */}
        <Tabs defaultValue="personal" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="personal" className="flex items-center gap-2">
              <User className="h-4 w-4" />
              Personal Information
            </TabsTrigger>
            <TabsTrigger value="documents" className="flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Documents
            </TabsTrigger>
          </TabsList>

          {/* Personal Information Tab */}
          <TabsContent value="personal">
            <Card>
              <CardHeader>
                <CardTitle>Personal Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <Label className="text-sm font-medium flex items-center gap-2">
                        <Camera className="w-4 h-4" />
                        Profile Photo
                      </Label>
                      <FileUpload
                        accept="image/*"
                        onFileSelect={(file) => setEditData({ ...editData, profileImage: file })}
                        placeholder="Upload your profile photo"
                        className="mt-1"
                      />
                      {editData.profileImage && (
                        <p className="text-sm text-muted-foreground mt-1">Selected: {editData.profileImage.name}</p>
                      )}
                    </div>

                    <div>
                      <Label htmlFor="userType" className="text-sm font-medium">
                        User Type
                      </Label>
                      <Select
                        value={editData.userType}
                        onValueChange={(value) => setEditData({ ...editData, userType: value })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="citizen">Citizen</SelectItem>
                          <SelectItem value="agent">Agent</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Display Name</Label>
                        <Input
                          id="name"
                          value={editData.name}
                          onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="fullNameAsPerCitizenship">Full Name (As per Citizenship)</Label>
                        <Input
                          id="fullNameAsPerCitizenship"
                          value={editData.fullNameAsPerCitizenship}
                          onChange={(e) => setEditData({ ...editData, fullNameAsPerCitizenship: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="dateOfBirth">Date of Birth</Label>
                        <Input
                          id="dateOfBirth"
                          type="date"
                          value={editData.dateOfBirth}
                          onChange={(e) => setEditData({ ...editData, dateOfBirth: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={editData.email}
                          onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="contact" className="flex items-center gap-2">
                          Phone Number
                          {editData.isPhoneVerified && (
                            <CheckCircle className="h-4 w-4 text-green-500" />
                          )}
                        </Label>
                        <div className="flex gap-2">
                          <Input
                            id="contact"
                            value={editData.contact}
                            onChange={(e) => setEditData({ ...editData, contact: e.target.value })}
                            className="flex-1"
                          />
                          <Button 
                            type="button" 
                            variant={editData.isPhoneVerified ? "outline" : "default"} 
                            size="sm"
                            className="min-w-[80px]"
                          >
                            {editData.isPhoneVerified ? "Verified" : "Verify OTP"}
                          </Button>
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="gender">Gender</Label>
                        <Select
                          value={editData.gender}
                          onValueChange={(value) => setEditData({ ...editData, gender: value })}
                        >
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                            <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="permanentAddress">Permanent Address</Label>
                      <Textarea
                        id="permanentAddress"
                        value={editData.permanentAddress}
                        onChange={(e) => setEditData({ ...editData, permanentAddress: e.target.value })}
                        className="min-h-[80px]"
                        placeholder="Enter your permanent address as per official documents"
                      />
                    </div>

                    <div>
                      <Label htmlFor="temporaryAddress">Temporary/Current Address</Label>
                      <Textarea
                        id="temporaryAddress"
                        value={editData.temporaryAddress}
                        onChange={(e) => setEditData({ ...editData, temporaryAddress: e.target.value })}
                        className="min-h-[80px]"
                        placeholder="Enter your current residential address"
                      />
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-medium text-lg flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        Emergency Contact Information
                      </h4>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
                          <Input
                            id="emergencyContactName"
                            value={editData.emergencyContactName}
                            onChange={(e) => setEditData({ ...editData, emergencyContactName: e.target.value })}
                            placeholder="Full name of emergency contact"
                          />
                        </div>
                        <div>
                          <Label htmlFor="emergencyContactPhone">Emergency Contact Phone</Label>
                          <Input
                            id="emergencyContactPhone"
                            value={editData.emergencyContactPhone}
                            onChange={(e) => setEditData({ ...editData, emergencyContactPhone: e.target.value })}
                            placeholder="Phone number of emergency contact"
                          />
                        </div>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="space-y-6">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">User Type</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Users className="h-4 w-4 text-muted-foreground" />
                            <span className="capitalize">{profileData.userType}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Verification Status</Label>
                          <div className="flex items-center gap-2 mt-1">
                            {profileData.isVerified ? (
                              <>
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span className="text-green-600 font-medium">Verified</span>
                              </>
                            ) : (
                              <>
                                <AlertCircle className="h-4 w-4 text-orange-500" />
                                <span className="text-orange-600 font-medium">Pending Verification</span>
                              </>
                            )}
                          </div>
                          {!profileData.isVerified && (
                            <p className="text-xs text-muted-foreground mt-1">
                              Your account is under review. You'll be notified once verification is complete.
                            </p>
                          )}
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Display Name</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.name}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Full Name (As per Citizenship)</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <UserCheck className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.fullNameAsPerCitizenship}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Date of Birth</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>{new Date(profileData.dateOfBirth).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Gender</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span className="capitalize">{profileData.gender}</span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Email Address</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Mail className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.email}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Phone Number</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.contact}</span>
                            {profileData.isPhoneVerified && (
                              <Badge variant="outline" className="ml-2 text-green-600 border-green-300">
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Verified
                              </Badge>
                            )}
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Permanent Address</Label>
                          <div className="flex items-start gap-2 mt-1">
                            <Home className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span className="text-sm leading-relaxed">{profileData.permanentAddress}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Temporary Address</Label>
                          <div className="flex items-start gap-2 mt-1">
                            <MapPinIcon className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <span className="text-sm leading-relaxed">{profileData.temporaryAddress}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Member Since</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>{new Date(profileData.registeredDate).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Emergency Contact Section */}
                    <div className="border-t pt-6">
                      <h4 className="font-medium text-lg mb-4 flex items-center gap-2">
                        <AlertCircle className="h-5 w-5" />
                        Emergency Contact Information
                      </h4>
                      <div className="grid grid-cols-2 gap-6">
                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Emergency Contact Name</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <User className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.emergencyContactName}</span>
                          </div>
                        </div>

                        <div>
                          <Label className="text-sm font-medium text-muted-foreground">Emergency Contact Phone</Label>
                          <div className="flex items-center gap-2 mt-1">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span>{profileData.emergencyContactPhone}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Documents Tab */}
          <TabsContent value="documents">
            <Card>
              <CardHeader>
                <CardTitle>Document Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {isEditing ? (
                  <>
                    <div>
                      <Label htmlFor="nationalIdType">Document Type</Label>
                      <Select
                        value={editData.nationalIdType}
                        onValueChange={(value) => setEditData({ ...editData, nationalIdType: value })}
                      >
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="citizenship">Citizenship Certificate</SelectItem>
                          <SelectItem value="national-id">National Identity Card</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="citizenshipNumber">
                          {editData.nationalIdType === "citizenship" ? "Citizenship Number" : "National ID Number"}
                        </Label>
                        <Input
                          id="citizenshipNumber"
                          value={editData.citizenshipNumber}
                          onChange={(e) => setEditData({ ...editData, citizenshipNumber: e.target.value })}
                          placeholder={editData.nationalIdType === "citizenship" ? "e.g., 12-34-56-78901" : "e.g., NID123456789"}
                        />
                      </div>
                      <div>
                        <Label htmlFor="citizenshipIssueDate">Issue Date</Label>
                        <Input
                          id="citizenshipIssueDate"
                          type="date"
                          value={editData.citizenshipIssueDate}
                          onChange={(e) => setEditData({ ...editData, citizenshipIssueDate: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium">
                        {editData.nationalIdType === "citizenship" ? "Citizenship Document" : "National ID Document"}
                      </Label>
                      <FileUpload
                        accept="image/*,.pdf"
                        onFileSelect={(file) => setEditData({ ...editData, citizenshipImage: file })}
                        placeholder={`Upload ${editData.nationalIdType === "citizenship" ? "citizenship certificate" : "national ID"} copy`}
                        className="mt-1"
                      />
                      {editData.citizenshipImage && (
                        <p className="text-sm text-muted-foreground mt-1">Selected: {editData.citizenshipImage.name}</p>
                      )}
                    </div>
                  </>
                ) : (
                  <div className="space-y-4">
                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Document Type</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <Shield className="h-4 w-4 text-muted-foreground" />
                        <span className="capitalize">
                          {profileData.nationalIdType === "citizenship" ? "Citizenship Certificate" : "National Identity Card"}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-6">
                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">
                          {profileData.nationalIdType === "citizenship" ? "Citizenship Number" : "National ID Number"}
                        </Label>
                        <div className="flex items-center gap-2 mt-1">
                          <FileText className="h-4 w-4 text-muted-foreground" />
                          <span>{profileData.citizenshipNumber}</span>
                        </div>
                      </div>

                      <div>
                        <Label className="text-sm font-medium text-muted-foreground">Issue Date</Label>
                        <div className="flex items-center gap-2 mt-1">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span>{new Date(profileData.citizenshipIssueDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label className="text-sm font-medium text-muted-foreground">Document Status</Label>
                      <div className="flex items-center gap-2 mt-1">
                        <CheckCircle className="h-4 w-4 text-green-500" />
                        <span className="text-green-600">
                          {profileData.nationalIdType === "citizenship" ? "Citizenship document" : "National ID document"} uploaded
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
