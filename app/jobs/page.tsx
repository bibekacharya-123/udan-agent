"use client"
import { useState, useMemo } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Sidebar } from "@/components/dashboard/sidebar"
import { JobCard } from "@/components/dashboard/job-card"
import { JobFilters } from "@/components/dashboard/job-filters"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Bell, LogOut, Search, Briefcase, Filter, X } from "lucide-react"

interface FilterState {
  country: string
  agency: string
  salaryRange: [number, number]
  genderRequirement: string
  urgentOnly: boolean
  freeJobsOnly: boolean
  freeTicketsOnly: boolean
}

export default function JobsPage() {
  const [activeNavItem, setActiveNavItem] = useState("jobs")
  const [searchQuery, setSearchQuery] = useState("")
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [filters, setFilters] = useState<FilterState>({
    country: "All Countries",
    agency: "All Agencies",
    salaryRange: [20000, 150000],
    genderRequirement: "any",
    urgentOnly: false,
    freeJobsOnly: false,
    freeTicketsOnly: false,
  })

  // All jobs data combined from latest and recommended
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
    {
      id: 9,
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
      isFreeJob: true,
      hasFreeTicket: true,
    },
    {
      id: 10,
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
      isFreeJob: false,
      hasFreeTicket: false,
    },
  ]

  // Filter jobs based on search query and filters
  const filteredJobs = useMemo(() => {
    let filtered = allJobs

    // Search query filter
    if (searchQuery) {
      filtered = filtered.filter(
        (job) =>
          job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
          job.description?.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    // Apply other filters
    filtered = filtered.filter((job) => {
      // Country filter
      if (filters.country !== "All Countries" && job.country !== filters.country) {
        return false
      }

      // Agency filter
      if (filters.agency !== "All Agencies" && job.agency !== filters.agency) {
        return false
      }

      // Salary range filter
      if (
        job.salaryAmount &&
        (job.salaryAmount < filters.salaryRange[0] || job.salaryAmount > filters.salaryRange[1])
      ) {
        return false
      }

      // Gender requirement filter
      if (filters.genderRequirement !== "any" && job.genderRequirement !== filters.genderRequirement) {
        return false
      }

      // Urgent only filter
      if (filters.urgentOnly && !job.isUrgent) {
        return false
      }

      // Free jobs only filter
      if (filters.freeJobsOnly && !job.isFreeJob) {
        return false
      }

      // Free tickets only filter
      if (filters.freeTicketsOnly && !job.hasFreeTicket) {
        return false
      }

      return true
    })

    return filtered
  }, [allJobs, searchQuery, filters])

  const handleNavigation = (item: string) => {
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "logout") {
      console.log("Logging out...")
    } else {
      console.log("Navigate to:", item)
    }
  }

  const handleSearch = () => {
    // Search is handled by the useMemo filter
    console.log("Search triggered:", searchQuery)
  }

  const clearFilters = () => {
    setFilters({
      country: "All Countries",
      agency: "All Agencies",
      salaryRange: [20000, 150000],
      genderRequirement: "any",
      urgentOnly: false,
      freeJobsOnly: false,
      freeTicketsOnly: false,
    })
    setSearchQuery("")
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
                <h1 className="text-2xl font-bold text-primary">Jobs</h1>
                <p className="text-sm text-gray-600">Discover {filteredJobs.length} job opportunities abroad</p>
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
            {/* Search Section */}
            <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-white to-primary/5">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* Search Bar */}
                  <div className="flex flex-col lg:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                      <Input
                        placeholder="Search for jobs, companies, locations, or job titles..."
                        className="pl-12 h-14 text-base bg-white border-gray-200 focus:border-primary shadow-sm"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                      />
                    </div>
                    <div className="flex gap-3">
                      <Button 
                        className="h-14 px-8 text-base shadow-md bg-primary hover:bg-primary/90" 
                        onClick={handleSearch}
                      >
                        <Search className="h-5 w-5 mr-2" />
                        Search Jobs
                      </Button>
                      <Button 
                        variant="outline" 
                        className="h-14 px-6 bg-white border-gray-200 hover:bg-gray-50" 
                        onClick={clearFilters}
                      >
                        Reset All
                      </Button>
                    </div>
                  </div>

                  {/* Filters */}
                  <JobFilters
                    onFiltersChange={setFilters}
                    isOpen={filtersOpen}
                    onToggle={() => setFiltersOpen(!filtersOpen)}
                  />
                </div>
              </CardContent>
            </Card>

            {/* Jobs Results */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="bg-gradient-to-r from-gray-50 to-white border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Briefcase className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <div className="text-xl font-semibold text-gray-900">Job Opportunities</div>
                      <div className="text-sm text-gray-600 font-normal">
                        {filteredJobs.length === 0 
                          ? "No jobs match your criteria"
                          : `Showing ${filteredJobs.length} ${filteredJobs.length === 1 ? "job" : "jobs"} matching your search`
                        }
                      </div>
                    </div>
                  </CardTitle>
                  {filteredJobs.length > 0 && (
                    <div className="text-right">
                      <div className="text-sm text-gray-500">Updated recently</div>
                      <div className="text-xs text-gray-400">Live job listings</div>
                    </div>
                  )}
                </div>
              </CardHeader>
              <CardContent className="p-6">
                {filteredJobs.length > 0 ? (
                  <div className="space-y-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-2 gap-6">
                      {filteredJobs.map((job) => (
                        <JobCard key={job.id} job={job} showMatch={!!job.match} />
                      ))}
                    </div>
                    
                    {/* Load More or Pagination could go here */}
                    {filteredJobs.length > 8 && (
                      <div className="text-center pt-4 border-t border-gray-100">
                        <Button variant="outline" className="text-gray-600 hover:text-gray-800">
                          Load More Jobs
                        </Button>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="text-center py-16">
                    <div className="p-4 bg-gray-50 rounded-full w-20 h-20 mx-auto mb-6 flex items-center justify-center">
                      <Briefcase className="h-10 w-10 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">No jobs found</h3>
                    <p className="text-gray-600 mb-6 max-w-md mx-auto">
                      We couldn't find any jobs matching your search criteria. Try adjusting your filters or search terms to discover more opportunities.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button variant="outline" onClick={clearFilters} className="bg-white">
                        <X className="h-4 w-4 mr-2" />
                        Clear all filters
                      </Button>
                      <Button onClick={() => setFiltersOpen(true)} className="bg-primary hover:bg-primary/90">
                        <Filter className="h-4 w-4 mr-2" />
                        Adjust filters
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
