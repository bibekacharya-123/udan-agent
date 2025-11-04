"use client"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { JobsSection } from "@/components/dashboard/jobs-section"
import { AgenciesSection } from "@/components/dashboard/agencies-section"
import { Sidebar } from "@/components/dashboard/sidebar"
import { ProfileCompletion } from "@/components/dashboard/profile-completion"
import { ProfileEditForm } from "@/components/dashboard/profile-edit-form"
import { generateCVTemplate } from "@/components/dashboard/pdf-generator"
import { Bell, LogOut, Clock, Star, Menu, Building2, CheckCircle, Briefcase, TrendingUp, Users, Plane } from "lucide-react"
import { useState, useMemo } from "react"
import { Card, CardContent } from "@/components/ui/card"

export default function DashboardPage() {
  const [activeNavItem, setActiveNavItem] = useState("dashboard")
  const [isEditingProfile, setIsEditingProfile] = useState(false)

  const [profileData, setProfileData] = useState({
    name: "John Doe",
    email: "john.doe@email.com",
    contact: "+977-9841234567",
    address: "Kathmandu, Nepal",
    gender: "male",
    passportNumber: "12345678",
    issueDate: "2020-01-15",
    expiryDate: "2030-01-15",
    passportImage: null,
    educationLevel: "bachelor",
    experiences: [
      {
        company: "Local Construction Co.",
        position: "Construction Worker",
        duration: "2020-2023",
        description: "Worked on residential and commercial construction projects",
      },
    ],
    skills: ["Construction", "Teamwork", "Physical Labor"],
    trainings: [
      {
        name: "Safety Training",
        provider: "Nepal Safety Institute",
        date: "2023-06-15",
        certificate: null,
      },
    ],
    profileImage: null,
    cvPdf: null,
    cvWord: null,
  })

  const latestJobs = [
    {
      id: 1,
      title: "Construction Worker",
      company: "Dubai Construction Co.",
      location: "Dubai",
      country: "UAE",
      agency: "Global Manpower",
      salary: "$2,500/month",
      salaryAmount: 75000, // NPR equivalent
      type: "Full-time",
      posted: "2 hours ago",
      logo: "/construction-company-logo.png",
      description: "Join our team building the future of Dubai. Experience in concrete work preferred.",
      genderRequirement: "male",
      isUrgent: true,
      isFreeJob: false,
      hasFreeTicket: false,
    },
    {
      id: 2,
      title: "Hotel Staff",
      company: "Marriott International",
      location: "Doha",
      country: "Qatar",
      agency: "Elite Recruitment",
      salary: "$2,200/month",
      salaryAmount: 66000,
      type: "Full-time",
      posted: "4 hours ago",
      logo: "/hotel-company-logo.jpg",
      description: "Hospitality professionals needed for luxury hotel operations in Doha.",
      genderRequirement: "any",
      isUrgent: false,
      isFreeJob: true,
      hasFreeTicket: true,
    },
    {
      id: 3,
      title: "Factory Worker",
      company: "Samsung Electronics",
      location: "Seoul",
      country: "South Korea",
      agency: "Asia Pacific Jobs",
      salary: "$2,800/month",
      salaryAmount: 84000,
      type: "Contract",
      posted: "6 hours ago",
      logo: "/electronics-company-logo.png",
      description: "Manufacturing positions available in state-of-the-art electronics facility.",
      genderRequirement: "no-preference",
      isUrgent: true,
      isFreeJob: true,
      hasFreeTicket: false,
    },
    {
      id: 7,
      title: "Security Guard",
      company: "Al Haramain Security",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Gulf Opportunities",
      salary: "$2,300/month",
      salaryAmount: 69000,
      type: "Full-time",
      posted: "8 hours ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Security personnel needed for commercial buildings and residential complexes.",
      genderRequirement: "male",
      isUrgent: false,
      isFreeJob: true,
      hasFreeTicket: false,
    },
    {
      id: 8,
      title: "Housekeeping Staff",
      company: "Shangri-La Hotels",
      location: "Kuala Lumpur",
      country: "Malaysia",
      agency: "International Careers",
      salary: "$1,800/month",
      salaryAmount: 54000,
      type: "Full-time",
      posted: "12 hours ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Join our housekeeping team at luxury hotel chain. Training provided.",
      genderRequirement: "female",
      isUrgent: true,
      isFreeJob: false,
      hasFreeTicket: true,
    },
  ]

  const recommendedJobs = [
    {
      id: 4,
      title: "Restaurant Server",
      company: "International Hotels Group",
      location: "Singapore",
      country: "Singapore",
      agency: "Premier Placements",
      salary: "$2,400/month",
      salaryAmount: 72000,
      type: "Full-time",
      match: "95%",
      logo: "/restaurant-logo.png",
      description: "Fine dining experience required. Excellent English communication skills needed.",
      genderRequirement: "any",
      isUrgent: false,
      isFreeJob: false,
      hasFreeTicket: true,
    },
    {
      id: 5,
      title: "Warehouse Assistant",
      company: "Amazon Logistics",
      location: "Berlin",
      country: "Germany",
      agency: "Worldwide Workforce",
      salary: "$3,200/month",
      salaryAmount: 96000,
      type: "Full-time",
      match: "88%",
      logo: "/logistics-company-logo.png",
      description: "Physical work in modern warehouse facility. Training provided.",
      genderRequirement: "male",
      isUrgent: true,
      isFreeJob: true,
      hasFreeTicket: true,
    },
    {
      id: 6,
      title: "Care Assistant",
      company: "Sunrise Senior Living",
      location: "Toronto",
      country: "Canada",
      agency: "Global Manpower",
      salary: "$2,900/month",
      salaryAmount: 87000,
      type: "Full-time",
      match: "92%",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Compassionate care for elderly residents. Healthcare experience preferred.",
      genderRequirement: "female",
      isUrgent: false,
      isFreeJob: false,
      hasFreeTicket: false,
    },
  ]

  const topAgencies = [
    {
      name: "Global Workforce Solutions",
      rating: 4.8,
      jobs: 342,
      verified: true,
      location: "Kathmandu, Nepal",
      specialties: ["Gulf Countries", "Construction"],
      successRate: "94%",
    },
    {
      name: "International Career Partners",
      rating: 4.6,
      jobs: 298,
      verified: true,
      location: "Lalitpur, Nepal",
      specialties: ["Asia Pacific", "Hospitality"],
      successRate: "91%",
    },
    {
      name: "Overseas Employment Services",
      rating: 4.5,
      jobs: 267,
      verified: false,
      location: "Pokhara, Nepal",
      specialties: ["Middle East", "Manufacturing"],
      successRate: "87%",
    },
    {
      name: "World Job Connect",
      rating: 4.7,
      jobs: 234,
      verified: true,
      location: "Biratnagar, Nepal",
      specialties: ["Europe", "Healthcare"],
      successRate: "92%",
    },
  ]

  // Calculate dashboard statistics
  const dashboardStats = useMemo(() => {
    const totalJobs = topAgencies.reduce((sum, agency) => sum + agency.jobs, 0)
    const verifiedAgencies = topAgencies.filter((agency) => agency.verified).length
    const avgRating = (topAgencies.reduce((sum, agency) => sum + agency.rating, 0) / topAgencies.length).toFixed(1)
    const urgentJobs = [...latestJobs, ...recommendedJobs].filter(job => job.isUrgent).length

    return {
      totalAgencies: topAgencies.length,
      totalJobs,
      verifiedAgencies,
      avgRating,
      urgentJobs,
    }
  }, [topAgencies, latestJobs, recommendedJobs])

  const handleSearch = (query: string, location?: string, jobType?: string) => {
    console.log("Search:", { query, location, jobType })
  }

  const handleApplyJob = (jobId: number) => {
    console.log("Apply to job:", jobId)
  }

  const handleAgencyClick = (agency: any) => {
    console.log("View agency:", agency.name)
  }

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "profile") {
      setIsEditingProfile(false) // Show profile completion view by default
    } else if (item === "logout") {
      // Handle logout logic
      console.log("Logging out...")
    } else {
      console.log("Navigate to:", item)
    }
  }

  const handleEditProfile = () => {
    setIsEditingProfile(true)
  }

  const handleSaveProfile = (updatedData: any) => {
    setProfileData(updatedData)
    setIsEditingProfile(false)
    console.log("Profile updated:", updatedData)
  }

  const handleCancelEdit = () => {
    setIsEditingProfile(false)
  }

  const handleDownloadPDF = () => {
    generateCVTemplate(profileData)
  }

  const renderMainContent = () => {
    if (activeNavItem === "profile") {
      if (isEditingProfile) {
        return <ProfileEditForm initialData={profileData} onSave={handleSaveProfile} onCancel={handleCancelEdit} />
      } else {
        return (
          <div className="max-w-4xl mx-auto">
            <ProfileCompletion profileData={profileData} onEdit={handleEditProfile} onDownloadPDF={handleDownloadPDF} />
          </div>
        )
      }
    }

    // Default dashboard content
    return (
      <>
        {/* Dashboard Stats Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 md:gap-6 mb-6 md:mb-8">
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6 text-center">
              <Building2 className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary mb-1">{dashboardStats.totalAgencies}</div>
              <div className="text-sm text-gray-600">Total Agencies</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-green-600 mb-1">{dashboardStats.verifiedAgencies}</div>
              <div className="text-sm text-gray-600">Verified Agencies</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6 text-center">
              <Briefcase className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-blue-600 mb-1">{dashboardStats.totalJobs}</div>
              <div className="text-sm text-gray-600">Available Jobs</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6 text-center">
              <Star className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-yellow-600 mb-1">{dashboardStats.avgRating}</div>
              <div className="text-sm text-gray-600">Average Rating</div>
            </CardContent>
          </Card>
          
          <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-purple-600 mb-1">{dashboardStats.urgentJobs}</div>
              <div className="text-sm text-gray-600">Urgent Jobs</div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-5 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="xl:col-span-3 lg:col-span-2 space-y-6 md:space-y-8">
            {/* Latest Jobs */}
            <JobsSection
              title="Latest Jobs"
              jobs={latestJobs}
              icon={<Clock className="h-5 w-5 text-primary" />}
              showFilters={false}
              onApply={handleApplyJob}
              onViewAll={() => (window.location.href = "/jobs")}
            />

            {/* Recommended Jobs */}
            <JobsSection
              title="Recommended for You"
              jobs={recommendedJobs}
              icon={<Star className="h-5 w-5 text-primary" />}
              showMatch={true}
              showFilters={false}
              onApply={handleApplyJob}
              onViewAll={() => (window.location.href = "/jobs")}
            />
          </div>

          {/* Right Sidebar - Agencies Section (made larger) */}
          <div className="xl:col-span-2 lg:col-span-1 space-y-6">
            {/* Top Agencies */}
            <AgenciesSection
              agencies={topAgencies}
              onAgencyClick={handleAgencyClick}
              onViewAll={() => console.log("View all agencies")}
            />
          </div>
        </div>
      </>
    )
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
                <h1 className="text-lg sm:text-2xl font-bold text-primary truncate">
                  {activeNavItem === "profile" ? "Profile Management" : "Dashboard"}
                </h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                  {activeNavItem === "profile"
                    ? "Manage your profile and download your CV"
                    : "Welcome back, find your next opportunity abroad"}
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
                {/* Mobile Menu Button */}
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
                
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
          <div className="p-4 sm:p-6 lg:p-8">{renderMainContent()}</div>
        </main>
      </div>
    </div>
  )
}
