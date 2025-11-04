"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, Filter, MapPin } from "lucide-react"
import { useState } from "react"

interface SearchBarProps {
  onSearch?: (query: string, location?: string, jobType?: string) => void
}

export function SearchBar({ onSearch }: SearchBarProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [location, setLocation] = useState("")
  const [jobType, setJobType] = useState("")

  const handleSearch = () => {
    onSearch?.(searchQuery, location, jobType)
  }

  return (
    <div className="mb-8">
      <div className="p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="md:col-span-2 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Search for jobs, companies..."
              className="pl-10 h-12"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <Input
              placeholder="Location"
              className="pl-10 h-12"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" className="h-12 flex-1 bg-transparent">
              <Filter className="h-5 w-5 mr-2" />
              Filter
            </Button>
            <Button className="h-12 px-8 bg-primary hover:bg-primary/90" onClick={handleSearch}>
              Search
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
