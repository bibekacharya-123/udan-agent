"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Filter, X, MapPin, Building2, Users, Clock, DollarSign, Settings2, ChevronDown, ChevronUp, Gift, Plane } from "lucide-react"

interface FilterState {
  country: string
  agency: string
  salaryRange: [number, number]
  genderRequirement: string
  urgentOnly: boolean
  freeJobsOnly: boolean
  freeTicketsOnly: boolean
}

interface JobFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  isOpen: boolean
  onToggle: () => void
}

const countries = [
  "All Countries",
  "UAE",
  "Saudi Arabia",
  "Qatar",
  "Kuwait",
  "Oman",
  "Bahrain",
  "Malaysia",
  "Singapore",
  "South Korea",
  "Japan",
  "Australia",
  "Canada",
]

const agencies = [
  "All Agencies",
  "Global Manpower",
  "Elite Recruitment",
  "Prime Jobs",
  "International Careers",
  "Gulf Opportunities",
  "Asia Pacific Jobs",
  "Premier Placements",
  "Worldwide Workforce",
]

const genderOptions = [
  { value: "any", label: "Any Gender" },
  { value: "male", label: "Male Only" },
  { value: "female", label: "Female Only" },
  { value: "no-preference", label: "No Preference" },
]

export function JobFilters({ onFiltersChange, isOpen, onToggle }: JobFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    country: "All Countries",
    agency: "All Agencies",
    salaryRange: [20000, 150000],
    genderRequirement: "any",
    urgentOnly: false,
    freeJobsOnly: false,
    freeTicketsOnly: false,
  })

  const handleFilterChange = (key: keyof FilterState, value: any) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFiltersChange(newFilters)
  }

  const clearFilters = () => {
    const defaultFilters: FilterState = {
      country: "All Countries",
      agency: "All Agencies",
      salaryRange: [20000, 150000],
      genderRequirement: "any",
      urgentOnly: false,
      freeJobsOnly: false,
      freeTicketsOnly: false,
    }
    setFilters(defaultFilters)
    onFiltersChange(defaultFilters)
  }

  // Count active filters
  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.country !== "All Countries") count++
    if (filters.agency !== "All Agencies") count++
    if (filters.genderRequirement !== "any") count++
    if (filters.urgentOnly) count++
    if (filters.freeJobsOnly) count++
    if (filters.freeTicketsOnly) count++
    if (filters.salaryRange[0] !== 20000 || filters.salaryRange[1] !== 150000) count++
    return count
  }

  const activeFiltersCount = getActiveFiltersCount()

  if (!isOpen) {
    return (
      <div className="flex items-center gap-3 mb-4">
        <Button 
          variant="outline" 
          onClick={onToggle} 
          className="bg-white border-gray-200 hover:bg-gray-50 shadow-sm transition-all duration-200 hover:shadow-md"
        >
          <Settings2 className="h-4 w-4 mr-2" />
          Advanced Filters
          {isOpen ? <ChevronUp className="h-4 w-4 ml-2" /> : <ChevronDown className="h-4 w-4 ml-2" />}
        </Button>
        {activeFiltersCount > 0 && (
          <>
            <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
              {activeFiltersCount} active filter{activeFiltersCount > 1 ? 's' : ''}
            </Badge>
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-gray-700">
              Clear all
            </Button>
          </>
        )}
      </div>
    )
  }

  return (
    <Card className="mb-6 border-0 shadow-lg bg-gradient-to-r from-white to-gray-50/50">
      <CardHeader className="pb-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-t-lg border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg">
              <Settings2 className="h-5 w-5 text-primary" />
            </div>
            <div>
              <CardTitle className="text-lg font-semibold text-gray-900">
                Advanced Filters
              </CardTitle>
              <p className="text-sm text-gray-600 mt-1">
                Refine your job search with detailed criteria
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {activeFiltersCount > 0 && (
              <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                {activeFiltersCount} active
              </Badge>
            )}
            <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-gray-700">
              <X className="h-4 w-4 mr-1" />
              Clear All
            </Button>
            <Button variant="ghost" size="sm" onClick={onToggle}>
              <ChevronUp className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-6 space-y-8">
        {/* Location & Company Filters */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <MapPin className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-gray-900">Location & Company</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Country Filter */}
            <div className="space-y-3">
              <Label htmlFor="country" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5" />
                Destination Country
              </Label>
              <Select value={filters.country} onValueChange={(value) => handleFilterChange("country", value)}>
                <SelectTrigger className="h-11 bg-white border-gray-200 hover:border-gray-300 focus:border-primary">
                  <SelectValue placeholder="Select destination country" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country} className="py-2">
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Agency Filter */}
            <div className="space-y-3">
              <Label htmlFor="agency" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Building2 className="h-3.5 w-3.5" />
                Recruitment Agency
              </Label>
              <Select value={filters.agency} onValueChange={(value) => handleFilterChange("agency", value)}>
                <SelectTrigger className="h-11 bg-white border-gray-200 hover:border-gray-300 focus:border-primary">
                  <SelectValue placeholder="Select recruitment agency" />
                </SelectTrigger>
                <SelectContent>
                  {agencies.map((agency) => (
                    <SelectItem key={agency} value={agency} className="py-2">
                      {agency}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        <Separator />

        {/* Job Requirements */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <Users className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-gray-900">Job Requirements</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Gender Requirement Filter */}
            <div className="space-y-3">
              <Label htmlFor="gender" className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Users className="h-3.5 w-3.5" />
                Gender Preference
              </Label>
              <Select
                value={filters.genderRequirement}
                onValueChange={(value) => handleFilterChange("genderRequirement", value)}
              >
                <SelectTrigger className="h-11 bg-white border-gray-200 hover:border-gray-300 focus:border-primary">
                  <SelectValue placeholder="Select gender preference" />
                </SelectTrigger>
                <SelectContent>
                  {genderOptions.map((option) => (
                    <SelectItem key={option.value} value={option.value} className="py-2">
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Job Priority */}
            <div className="space-y-3">
              <Label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                <Clock className="h-3.5 w-3.5" />
                Job Priority & Benefits
              </Label>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <Checkbox
                    id="urgent"
                    checked={filters.urgentOnly}
                    onCheckedChange={(checked) => handleFilterChange("urgentOnly", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Label htmlFor="urgent" className="text-sm font-medium text-gray-700 cursor-pointer">
                    Show urgent jobs only
                  </Label>
                  {filters.urgentOnly && (
                    <Badge variant="destructive" className="ml-auto">
                      Urgent
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <Checkbox
                    id="freeJobs"
                    checked={filters.freeJobsOnly}
                    onCheckedChange={(checked) => handleFilterChange("freeJobsOnly", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Gift className="h-4 w-4 text-green-600" />
                  <Label htmlFor="freeJobs" className="text-sm font-medium text-gray-700 cursor-pointer">
                    Show free jobs only
                  </Label>
                  {filters.freeJobsOnly && (
                    <Badge variant="secondary" className="ml-auto bg-green-100 text-green-800">
                      Free Job
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg border border-gray-200">
                  <Checkbox
                    id="freeTickets"
                    checked={filters.freeTicketsOnly}
                    onCheckedChange={(checked) => handleFilterChange("freeTicketsOnly", checked)}
                    className="data-[state=checked]:bg-primary data-[state=checked]:border-primary"
                  />
                  <Plane className="h-4 w-4 text-blue-600" />
                  <Label htmlFor="freeTickets" className="text-sm font-medium text-gray-700 cursor-pointer">
                    Show jobs with free tickets only
                  </Label>
                  {filters.freeTicketsOnly && (
                    <Badge variant="secondary" className="ml-auto bg-blue-100 text-blue-800">
                      Free Ticket
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <Separator />

        {/* Salary Range Filter */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 mb-4">
            <DollarSign className="h-4 w-4 text-primary" />
            <h3 className="font-medium text-gray-900">Salary Range</h3>
          </div>
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <Label className="text-sm font-medium text-gray-700 mb-4 block">
              Monthly Salary (NPR)
            </Label>
            <div className="px-2 space-y-4">
              <Slider
                value={filters.salaryRange}
                onValueChange={(value) => handleFilterChange("salaryRange", value as [number, number])}
                max={200000}
                min={15000}
                step={5000}
                className="w-full"
              />
              <div className="flex justify-between items-center">
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Minimum</div>
                  <Badge variant="outline" className="bg-white">
                    NPR {filters.salaryRange[0].toLocaleString()}
                  </Badge>
                </div>
                <div className="text-center">
                  <div className="text-xs text-gray-500 mb-1">Maximum</div>
                  <Badge variant="outline" className="bg-white">
                    NPR {filters.salaryRange[1].toLocaleString()}
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Apply Filters Action */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            {activeFiltersCount > 0 ? (
              <>
                <span className="font-medium text-primary">{activeFiltersCount}</span> filter{activeFiltersCount > 1 ? 's' : ''} applied
              </>
            ) : (
              "No filters applied"
            )}
          </div>
          <div className="flex gap-3">
            {activeFiltersCount > 0 && (
              <Button variant="outline" onClick={clearFilters} className="text-gray-600 hover:text-gray-800">
                Reset Filters
              </Button>
            )}
            <Button onClick={onToggle} className="bg-primary hover:bg-primary/90 text-white shadow-md">
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
