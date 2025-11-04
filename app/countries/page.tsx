"use client"
import { useState, useMemo, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/dashboard/sidebar"
import { JobCard } from "@/components/dashboard/job-card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, LogOut, Search, MapPin, TrendingUp, DollarSign, Users, ArrowLeft, Filter } from "lucide-react"

export default function CountriesPage() {
  const [activeNavItem, setActiveNavItem] = useState("countries")
  const [selectedCountry, setSelectedCountry] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // All countries data with expanded information
  const allCountries = [
    {
      name: "UAE",
      jobs: 1250,
      flag: "🇦🇪",
      growth: "+12%",
      avgSalary: "$2,800/month",
      popularJobs: ["Construction", "Hospitality", "Retail", "Security", "Healthcare"],
      description: "Leading destination for Nepali workers with excellent infrastructure and opportunities.",
      requirements: "Valid passport, medical certificate, police clearance",
      processingTime: "45-60 days",
      livingCost: "Medium to High",
    },
    {
      name: "Qatar",
      jobs: 890,
      flag: "🇶🇦",
      growth: "+8%",
      avgSalary: "$2,600/month",
      popularJobs: ["Construction", "Security", "Cleaning", "Hospitality"],
      description: "Growing opportunities especially in construction and hospitality sectors.",
      requirements: "Valid passport, medical certificate, NOC from previous employer",
      processingTime: "30-45 days",
      livingCost: "Medium to High",
    },
    {
      name: "Saudi Arabia",
      jobs: 756,
      flag: "🇸🇦",
      growth: "+15%",
      avgSalary: "$2,400/month",
      popularJobs: ["Healthcare", "Education", "Construction", "Manufacturing"],
      description: "Expanding job market with Vision 2030 creating new opportunities.",
      requirements: "Valid passport, medical certificate, educational certificates",
      processingTime: "60-90 days",
      livingCost: "Medium",
    },
    {
      name: "South Korea",
      jobs: 634,
      flag: "🇰🇷",
      growth: "+6%",
      avgSalary: "$3,100/month",
      popularJobs: ["Manufacturing", "Agriculture", "Caregiving", "Construction"],
      description: "High-paying opportunities with excellent working conditions and benefits.",
      requirements: "Valid passport, medical certificate, Korean language basic knowledge preferred",
      processingTime: "90-120 days",
      livingCost: "Medium to High",
    },
    {
      name: "Singapore",
      jobs: 523,
      flag: "🇸🇬",
      growth: "+10%",
      avgSalary: "$2,900/month",
      popularJobs: ["Hospitality", "Retail", "Food Service", "Healthcare"],
      description: "Premium destination with excellent working conditions and career growth.",
      requirements: "Valid passport, medical certificate, relevant work experience",
      processingTime: "45-60 days",
      livingCost: "High",
    },
    {
      name: "Malaysia",
      jobs: 445,
      flag: "🇲🇾",
      growth: "+7%",
      avgSalary: "$1,800/month",
      popularJobs: ["Manufacturing", "Plantation", "Construction", "Hospitality"],
      description: "Affordable living costs with diverse job opportunities across sectors.",
      requirements: "Valid passport, medical certificate, police clearance",
      processingTime: "30-45 days",
      livingCost: "Low to Medium",
    },
    {
      name: "Kuwait",
      jobs: 387,
      flag: "🇰🇼",
      growth: "+5%",
      avgSalary: "$2,300/month",
      popularJobs: ["Construction", "Healthcare", "Retail", "Security"],
      description: "Stable job market with good compensation packages.",
      requirements: "Valid passport, medical certificate, police clearance",
      processingTime: "45-60 days",
      livingCost: "Medium",
    },
    {
      name: "Oman",
      jobs: 298,
      flag: "🇴🇲",
      growth: "+4%",
      avgSalary: "$2,100/month",
      popularJobs: ["Construction", "Hospitality", "Manufacturing", "Agriculture"],
      description: "Growing opportunities with friendly work environment.",
      requirements: "Valid passport, medical certificate, relevant experience",
      processingTime: "45-60 days",
      livingCost: "Medium",
    },
    {
      name: "Bahrain",
      jobs: 234,
      flag: "🇧🇭",
      growth: "+3%",
      avgSalary: "$2,200/month",
      popularJobs: ["Construction", "Hospitality", "Retail", "Healthcare"],
      description: "Small but stable job market with good working conditions.",
      requirements: "Valid passport, medical certificate, police clearance",
      processingTime: "30-45 days",
      livingCost: "Medium",
    },
    {
      name: "Japan",
      jobs: 189,
      flag: "🇯🇵",
      growth: "+8%",
      avgSalary: "$3,500/month",
      popularJobs: ["Manufacturing", "Agriculture", "Caregiving", "Construction"],
      description: "High-paying opportunities with excellent benefits and work culture.",
      requirements: "Valid passport, medical certificate, Japanese language proficiency preferred",
      processingTime: "120-180 days",
      livingCost: "High",
    },
    {
      name: "Canada",
      jobs: 156,
      flag: "🇨🇦",
      growth: "+12%",
      avgSalary: "$3,800/month",
      popularJobs: ["Healthcare", "Agriculture", "Construction", "Hospitality"],
      description: "Premium destination with pathway to permanent residency.",
      requirements: "Valid passport, medical certificate, IELTS, relevant experience",
      processingTime: "180-365 days",
      livingCost: "High",
    },
    {
      name: "Australia",
      jobs: 134,
      flag: "🇦🇺",
      growth: "+9%",
      avgSalary: "$4,200/month",
      popularJobs: ["Agriculture", "Construction", "Healthcare", "Hospitality"],
      description: "Excellent opportunities with high wages and quality of life.",
      requirements: "Valid passport, medical certificate, IELTS, skills assessment",
      processingTime: "180-365 days",
      livingCost: "High",
    },
  ]

  // All jobs data organized by country
  const allJobs = [
    {
      id: 1,
      title: "Construction Worker",
      company: "Dubai Construction Co.",
      location: "Dubai",
      country: "UAE",
      agency: "Global Manpower",
      salary: "$2,500/month",
      salaryAmount: 75000,
      type: "Full-time",
      posted: "2 hours ago",
      logo: "/construction-company-logo.png",
      description: "Join our team building the future of Dubai. Experience in concrete work preferred.",
      genderRequirement: "male",
      isUrgent: true,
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
    },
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
      posted: "8 hours ago",
      logo: "/restaurant-logo.png",
      description: "Fine dining experience required. Excellent English communication skills needed.",
      genderRequirement: "any",
      isUrgent: false,
    },
    {
      id: 5,
      title: "Security Guard",
      company: "Al Haramain Security",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Gulf Opportunities",
      salary: "$2,300/month",
      salaryAmount: 69000,
      type: "Full-time",
      posted: "12 hours ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Security personnel needed for commercial buildings and residential complexes.",
      genderRequirement: "male",
      isUrgent: false,
    },
    {
      id: 6,
      title: "Housekeeping Staff",
      company: "Shangri-La Hotels",
      location: "Kuala Lumpur",
      country: "Malaysia",
      agency: "International Careers",
      salary: "$1,800/month",
      salaryAmount: 54000,
      type: "Full-time",
      posted: "1 day ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Join our housekeeping team at luxury hotel chain. Training provided.",
      genderRequirement: "female",
      isUrgent: true,
    },
    // Additional jobs for other countries
    {
      id: 7,
      title: "Retail Assistant",
      company: "Emirates Mall",
      location: "Dubai",
      country: "UAE",
      agency: "Retail Experts",
      salary: "$2,000/month",
      salaryAmount: 60000,
      type: "Full-time",
      posted: "1 day ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Customer service role in premium shopping mall environment.",
      genderRequirement: "any",
      isUrgent: false,
    },
    {
      id: 8,
      title: "Nurse",
      company: "King Faisal Hospital",
      location: "Riyadh",
      country: "Saudi Arabia",
      agency: "Healthcare Professionals",
      salary: "$3,200/month",
      salaryAmount: 96000,
      type: "Full-time",
      posted: "2 days ago",
      logo: "/placeholder.svg?height=48&width=48",
      description: "Registered nurses needed for leading healthcare facility.",
      genderRequirement: "female",
      isUrgent: true,
    },
  ]

  // Filter countries based on search query
  const filteredCountries = useMemo(() => {
    return allCountries.filter(
      (country) =>
        country.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        country.popularJobs.some((job) => job.toLowerCase().includes(searchQuery.toLowerCase())),
    )
  }, [searchQuery])

  // Get jobs for selected country
  const countryJobs = useMemo(() => {
    if (!selectedCountry) return []
    return allJobs.filter((job) => job.country === selectedCountry)
  }, [selectedCountry])

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search)
    const countryParam = urlParams.get("country")
    if (countryParam) {
      setSelectedCountry(countryParam)
    }
  }, [])

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "logout") {
      console.log("Logging out...")
    } else {
      console.log("Navigate to:", item)
    }
  }

  const handleApplyJob = (jobId: number) => {
    console.log("Apply to job:", jobId)
  }

  const handleCountrySelect = (country: any) => {
    setSelectedCountry(country.name)
  }

  const handleBackToCountries = () => {
    setSelectedCountry(null)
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
                <h1 className="text-2xl font-bold text-primary">
                  {selectedCountry ? `Jobs in ${selectedCountry}` : "Countries"}
                </h1>
                <p className="text-sm text-gray-600">
                  {selectedCountry
                    ? `Explore job opportunities in ${selectedCountry}`
                    : "Discover job opportunities across different countries"}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm">
                  <Bell className="h-5 w-5" />
                </Button>
                <Avatar>
                  <AvatarImage src="/diverse-user-avatars.png" />
                  <AvatarFallback>UN</AvatarFallback>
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
            {!selectedCountry ? (
              // Countries List View
              <>
                {/* Search and Filters */}
                <div className="mb-6 space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                      <Input
                        placeholder="Search countries or job types..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Button variant="outline" onClick={() => setShowFilters(!showFilters)}>
                      <Filter className="h-4 w-4 mr-2" />
                      Filters
                    </Button>
                  </div>
                </div>

                {/* Countries Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredCountries.map((country) => (
                    <Card
                      key={country.name}
                      className="hover:shadow-lg transition-all duration-200 cursor-pointer group"
                      onClick={() => handleCountrySelect(country)}
                    >
                      <CardHeader className="pb-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">{country.flag}</span>
                            <div>
                              <CardTitle className="text-lg group-hover:text-primary transition-colors">
                                {country.name}
                              </CardTitle>
                              <p className="text-sm text-gray-600">{country.jobs} jobs available</p>
                            </div>
                          </div>
                          <Badge variant="secondary" className="text-green-600 bg-green-50">
                            {country.growth}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-gray-400" />
                            <span className="font-medium">{country.avgSalary}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="h-4 w-4 text-gray-400" />
                            <span>{country.growth} growth</span>
                          </div>
                        </div>

                        <div>
                          <p className="text-sm text-gray-600 mb-2">Popular Jobs:</p>
                          <div className="flex flex-wrap gap-1">
                            {country.popularJobs.slice(0, 3).map((job) => (
                              <Badge key={job} variant="outline" className="text-xs">
                                {job}
                              </Badge>
                            ))}
                            {country.popularJobs.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{country.popularJobs.length - 3} more
                              </Badge>
                            )}
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 line-clamp-2">{country.description}</p>

                        <div className="grid grid-cols-2 gap-2 text-xs text-gray-500">
                          <div>Processing: {country.processingTime}</div>
                          <div>Living Cost: {country.livingCost}</div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredCountries.length === 0 && (
                  <div className="text-center py-12">
                    <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No countries found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria</p>
                  </div>
                )}
              </>
            ) : (
              // Country Jobs View
              <>
                {/* Back Button and Country Info */}
                <div className="mb-6">
                  <Button variant="ghost" onClick={handleBackToCountries} className="mb-4">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Back to Countries
                  </Button>

                  {/* Country Details Card */}
                  {(() => {
                    const country = allCountries.find((c) => c.name === selectedCountry)
                    return country ? (
                      <Card className="mb-6">
                        <CardContent className="p-6">
                          <div className="flex items-start gap-4">
                            <span className="text-4xl">{country.flag}</span>
                            <div className="flex-1">
                              <div className="flex items-center gap-4 mb-2">
                                <h2 className="text-2xl font-bold">{country.name}</h2>
                                <Badge variant="secondary" className="text-green-600 bg-green-50">
                                  {country.growth} growth
                                </Badge>
                              </div>
                              <p className="text-gray-600 mb-4">{country.description}</p>

                              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                                <div className="flex items-center gap-2">
                                  <Users className="h-4 w-4 text-gray-400" />
                                  <span className="font-medium">{country.jobs} jobs</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <DollarSign className="h-4 w-4 text-gray-400" />
                                  <span className="font-medium">{country.avgSalary}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <TrendingUp className="h-4 w-4 text-gray-400" />
                                  <span>{country.growth} growth</span>
                                </div>
                              </div>

                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div>
                                  <span className="font-medium">Requirements:</span>
                                  <p className="text-gray-600">{country.requirements}</p>
                                </div>
                                <div>
                                  <span className="font-medium">Processing Time:</span>
                                  <p className="text-gray-600">{country.processingTime}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ) : null
                  })()}
                </div>

                {/* Jobs List */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold">Available Jobs ({countryJobs.length})</h3>
                  </div>

                  {countryJobs.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      {countryJobs.map((job) => (
                        <JobCard key={job.id} job={job} onApply={handleApplyJob} showMatch={false} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Users className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                      <h3 className="text-lg font-medium text-gray-900 mb-2">No jobs available</h3>
                      <p className="text-gray-600">Check back later for new opportunities in {selectedCountry}</p>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
