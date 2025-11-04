"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Building2, Star, Shield, MapPin, Users } from "lucide-react"

interface Agency {
  name: string
  rating: number
  jobs: number
  verified: boolean
  location?: string
  specialties?: string[]
  logo?: string
  description?: string
  successRate?: string
}

interface AgenciesSectionProps {
  agencies: Agency[]
  onViewAll?: () => void
  onAgencyClick?: (agency: Agency) => void
}

export function AgenciesSection({ agencies, onViewAll, onAgencyClick }: AgenciesSectionProps) {
  return (
    <Card className="h-fit">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Building2 className="h-6 w-6 text-primary" />
          Top Agencies
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-5">
        {agencies.map((agency, index) => (
          <div
            key={agency.name}
            className="p-5 border border-gray-200 rounded-lg hover:shadow-md hover:border-primary/30 transition-all cursor-pointer bg-gradient-to-r from-white to-gray-50/50"
            onClick={() => onAgencyClick?.(agency)}
          >
            <div className="flex items-start gap-4">
              <Avatar className="h-14 w-14 ring-2 ring-primary/10">
                <AvatarImage src={agency.logo || "/placeholder.svg"} />
                <AvatarFallback className="bg-primary/10 text-primary font-semibold text-sm">
                  {agency.name
                    .split(" ")
                    .map((word) => word[0])
                    .join("")
                    .slice(0, 2)}
                </AvatarFallback>
              </Avatar>

              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-gray-900 text-base leading-tight pr-2">{agency.name}</h4>
                  {agency.verified && (
                    <Badge variant="default" className="bg-blue-100 text-blue-800 text-xs flex-shrink-0">
                      <Shield className="h-3 w-3 mr-1" />
                      Verified
                    </Badge>
                  )}
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-1.5">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium text-sm">{agency.rating}</span>
                    <span className="text-gray-500 text-sm">rating</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-sm text-gray-600">
                    <Users className="h-4 w-4" />
                    <span className="font-medium">{agency.jobs}</span>
                    <span>jobs</span>
                  </div>
                </div>

                {agency.location && (
                  <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
                    <MapPin className="h-4 w-4" />
                    <span>{agency.location}</span>
                  </div>
                )}

                {agency.specialties && (
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {agency.specialties.slice(0, 2).map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="text-xs px-2 py-1">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                )}

                {agency.successRate && (
                  <div className="bg-green-50 px-3 py-2 rounded-md">
                    <p className="text-sm text-green-700 font-medium">{agency.successRate} success rate</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
        {onViewAll && (
          <Button variant="outline" className="w-full bg-transparent hover:bg-primary/5 mt-6" size="default" onClick={onViewAll}>
            View All Agencies
          </Button>
        )}
      </CardContent>
    </Card>
  )
}
