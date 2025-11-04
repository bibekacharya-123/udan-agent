"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Bell, LogOut, Save, User, Shield, Smartphone, Globe, Camera } from "lucide-react"
import { useState } from "react"

export default function SettingsPage() {
  const [activeNavItem, setActiveNavItem] = useState("settings")
  const [personalSettings, setPersonalSettings] = useState({
    firstName: "John",
    lastName: "Doe",
    email: "john.doe@email.com",
    phone: "+977-9841234567",
    location: "Kathmandu, Nepal",
    bio: "Looking for overseas employment opportunities in construction and hospitality sectors.",
    profileImage: null,
  })

  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: true,
    pushNotifications: true,
    jobAlerts: true,
    applicationUpdates: true,
    marketingEmails: false,
  })

  const [privacySettings, setPrivacySettings] = useState({
    profileVisibility: "public",
    showContactInfo: true,
    showApplicationHistory: false,
    dataSharing: false,
  })

  const [preferenceSettings, setPreferenceSettings] = useState({
    language: "en",
    currency: "NPR",
    timezone: "Asia/Kathmandu",
    jobAlertFrequency: "daily",
    preferredCountries: ["UAE", "Qatar", "Saudi Arabia"],
  })

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "jobs") {
      window.location.href = "/jobs"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "profile") {
      window.location.href = "/profile"
    } else if (item === "help") {
      window.location.href = "/help"
    } else if (item === "logout") {
      console.log("Logging out...")
    }
  }

  const handlePersonalSettingsChange = (field: string, value: string) => {
    setPersonalSettings(prev => ({ ...prev, [field]: value }))
  }

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotificationSettings(prev => ({ ...prev, [field]: value }))
  }

  const handlePrivacyChange = (field: string, value: string | boolean) => {
    setPrivacySettings(prev => ({ ...prev, [field]: value }))
  }

  const handlePreferenceChange = (field: string, value: string) => {
    setPreferenceSettings(prev => ({ ...prev, [field]: value }))
  }

  const handleSaveSettings = () => {
    console.log("Saving settings:", {
      personal: personalSettings,
      notifications: notificationSettings,
      privacy: privacySettings,
      preferences: preferenceSettings,
    })
    // Here you would typically save to your backend
    alert("Settings saved successfully!")
  }

  return (
    <div className="flex h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/10">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block">
        <Sidebar activeItem={activeNavItem} onItemClick={handleNavigation} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white border-b border-gray-200 shadow-sm">
          <div className="px-4 sm:px-6 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="min-w-0 flex-1 pr-4">
                <h1 className="text-lg sm:text-2xl font-bold text-primary truncate">Settings</h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                  Manage your account preferences and privacy settings
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
                  <Bell className="h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
                <Avatar className="h-8 w-8 sm:h-10 sm:w-10">
                  <AvatarImage src="/diverse-user-avatars.png" />
                  <AvatarFallback className="text-xs sm:text-sm">UN</AvatarFallback>
                </Avatar>
                <Button variant="ghost" size="sm" onClick={() => handleNavigation("logout")} className="hidden sm:inline-flex">
                  <LogOut className="h-4 w-4 sm:h-5 sm:w-5" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-1 overflow-auto">
          <div className="p-4 sm:p-6 lg:p-8 max-w-4xl mx-auto">
            <div className="space-y-6">
              {/* Personal Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <User className="h-5 w-5" />
                    Personal Information
                  </CardTitle>
                  <CardDescription>
                    Update your personal details and profile information
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src="/diverse-user-avatars.png" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <Button variant="outline" size="sm" className="mb-2">
                        <Camera className="h-4 w-4 mr-2" />
                        Change Photo
                      </Button>
                      <p className="text-sm text-gray-500">JPG, PNG up to 2MB</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName">First Name</Label>
                      <Input
                        id="firstName"
                        value={personalSettings.firstName}
                        onChange={(e) => handlePersonalSettingsChange("firstName", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName">Last Name</Label>
                      <Input
                        id="lastName"
                        value={personalSettings.lastName}
                        onChange={(e) => handlePersonalSettingsChange("lastName", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input
                      id="email"
                      type="email"
                      value={personalSettings.email}
                      onChange={(e) => handlePersonalSettingsChange("email", e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input
                        id="phone"
                        value={personalSettings.phone}
                        onChange={(e) => handlePersonalSettingsChange("phone", e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={personalSettings.location}
                        onChange={(e) => handlePersonalSettingsChange("location", e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea
                      id="bio"
                      placeholder="Tell us about yourself..."
                      value={personalSettings.bio}
                      onChange={(e) => handlePersonalSettingsChange("bio", e.target.value)}
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Notification Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="h-5 w-5" />
                    Notification Preferences
                  </CardTitle>
                  <CardDescription>
                    Choose how you want to receive notifications about jobs and updates
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Email Notifications</Label>
                        <p className="text-sm text-gray-500">Receive notifications via email</p>
                      </div>
                      <Switch
                        checked={notificationSettings.emailNotifications}
                        onCheckedChange={(value) => handleNotificationChange("emailNotifications", value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>SMS Notifications</Label>
                        <p className="text-sm text-gray-500">Receive important updates via SMS</p>
                      </div>
                      <Switch
                        checked={notificationSettings.smsNotifications}
                        onCheckedChange={(value) => handleNotificationChange("smsNotifications", value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Push Notifications</Label>
                        <p className="text-sm text-gray-500">Receive push notifications in browser</p>
                      </div>
                      <Switch
                        checked={notificationSettings.pushNotifications}
                        onCheckedChange={(value) => handleNotificationChange("pushNotifications", value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Job Alerts</Label>
                        <p className="text-sm text-gray-500">Get notified about new job opportunities</p>
                      </div>
                      <Switch
                        checked={notificationSettings.jobAlerts}
                        onCheckedChange={(value) => handleNotificationChange("jobAlerts", value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Application Updates</Label>
                        <p className="text-sm text-gray-500">Updates on your job applications</p>
                      </div>
                      <Switch
                        checked={notificationSettings.applicationUpdates}
                        onCheckedChange={(value) => handleNotificationChange("applicationUpdates", value)}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label>Marketing Emails</Label>
                        <p className="text-sm text-gray-500">Promotional emails and newsletters</p>
                      </div>
                      <Switch
                        checked={notificationSettings.marketingEmails}
                        onCheckedChange={(value) => handleNotificationChange("marketingEmails", value)}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Privacy Settings */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="h-5 w-5" />
                    Privacy & Security
                  </CardTitle>
                  <CardDescription>
                    Control your privacy and data sharing preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Profile Visibility</Label>
                    <Select value={privacySettings.profileVisibility} onValueChange={(value) => handlePrivacyChange("profileVisibility", value)}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public - Visible to all agencies</SelectItem>
                        <SelectItem value="agencies">Agencies Only - Visible to verified agencies</SelectItem>
                        <SelectItem value="private">Private - Not searchable</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Contact Information</Label>
                      <p className="text-sm text-gray-500">Allow agencies to see your contact details</p>
                    </div>
                    <Switch
                      checked={privacySettings.showContactInfo}
                      onCheckedChange={(value) => handlePrivacyChange("showContactInfo", value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Show Application History</Label>
                      <p className="text-sm text-gray-500">Display your past applications to other agencies</p>
                    </div>
                    <Switch
                      checked={privacySettings.showApplicationHistory}
                      onCheckedChange={(value) => handlePrivacyChange("showApplicationHistory", value)}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>Data Sharing with Partners</Label>
                      <p className="text-sm text-gray-500">Share anonymized data to improve services</p>
                    </div>
                    <Switch
                      checked={privacySettings.dataSharing}
                      onCheckedChange={(value) => handlePrivacyChange("dataSharing", value)}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Preferences */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Globe className="h-5 w-5" />
                    Preferences
                  </CardTitle>
                  <CardDescription>
                    Customize your experience and job search preferences
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Language</Label>
                      <Select value={preferenceSettings.language} onValueChange={(value) => handlePreferenceChange("language", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="en">English</SelectItem>
                          <SelectItem value="ne">नेपाली (Nepali)</SelectItem>
                          <SelectItem value="hi">हिन्दी (Hindi)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Currency</Label>
                      <Select value={preferenceSettings.currency} onValueChange={(value) => handlePreferenceChange("currency", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="NPR">NPR (Nepalese Rupee)</SelectItem>
                          <SelectItem value="USD">USD (US Dollar)</SelectItem>
                          <SelectItem value="AED">AED (UAE Dirham)</SelectItem>
                          <SelectItem value="QAR">QAR (Qatari Riyal)</SelectItem>
                          <SelectItem value="SAR">SAR (Saudi Riyal)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Timezone</Label>
                      <Select value={preferenceSettings.timezone} onValueChange={(value) => handlePreferenceChange("timezone", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Asia/Kathmandu">Asia/Kathmandu (UTC+5:45)</SelectItem>
                          <SelectItem value="Asia/Dubai">Asia/Dubai (UTC+4)</SelectItem>
                          <SelectItem value="Asia/Doha">Asia/Doha (UTC+3)</SelectItem>
                          <SelectItem value="Asia/Riyadh">Asia/Riyadh (UTC+3)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label>Job Alert Frequency</Label>
                      <Select value={preferenceSettings.jobAlertFrequency} onValueChange={(value) => handlePreferenceChange("jobAlertFrequency", value)}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="immediate">Immediately</SelectItem>
                          <SelectItem value="daily">Daily</SelectItem>
                          <SelectItem value="weekly">Weekly</SelectItem>
                          <SelectItem value="never">Never</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Save Button */}
              <div className="flex justify-end">
                <Button onClick={handleSaveSettings} className="gap-2">
                  <Save className="h-4 w-4" />
                  Save Settings
                </Button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}