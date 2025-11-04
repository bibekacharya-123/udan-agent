import Image from "next/image"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Shield, Globe, Zap, Users, CheckCircle } from "lucide-react"

export function HeroSection() {
  return (
    <div className="text-center py-8 lg:py-16">
      {/* Logo Section with Enhanced Animation */}
      <div className="flex justify-center mb-8 lg:mb-12">
        <div className="relative group">
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/20 to-secondary/20 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 scale-150"></div>
          
          {/* Logo container */}
          <div className="relative bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-2xl border border-white/20 group-hover:scale-105 transition-all duration-300">
            <Image
              src="/udaan-logo.png"
              alt="Udaan Logo"
              width={100}
              height={100}
              className="drop-shadow-lg sm:w-[120px] sm:h-[120px] relative z-10"
            />
            
            {/* Floating particles */}
            <div className="absolute -top-2 -right-2 w-3 h-3 bg-gradient-to-r from-primary to-accent rounded-full animate-bounce delay-300"></div>
            <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-gradient-to-r from-accent to-secondary rounded-full animate-bounce delay-700"></div>
          </div>
        </div>
      </div>

      {/* Main Heading with Gradient Text */}
      <div className="mb-6 lg:mb-8">
        <Badge variant="secondary" className="mb-4 px-4 py-2 bg-gradient-to-r from-primary/10 to-accent/10 text-primary border-primary/20">
          <Sparkles className="w-4 h-4 mr-2" />
          Trusted by 10,000+ Professionals
        </Badge>
        
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-balance mb-6">
          Welcome to{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-pulse">
            Udaan
          </span>
        </h1>
        
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="h-1 w-12 bg-gradient-to-r from-primary to-accent rounded-full"></div>
          <Zap className="w-5 h-5 text-accent" />
          <div className="h-1 w-12 bg-gradient-to-r from-accent to-secondary rounded-full"></div>
        </div>
      </div>

      {/* Enhanced Description */}
      <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 text-balance mb-8 lg:mb-12 max-w-4xl mx-auto leading-relaxed px-4 font-light">
        Your gateway to <span className="text-primary font-semibold">global opportunities</span>. 
        Whether you're a citizen seeking work abroad or an agent facilitating opportunities, 
        build your profile and connect with the <span className="text-accent font-semibold">right opportunities</span>.
      </p>

      {/* Enhanced Feature Pills */}
      <div className="flex flex-wrap gap-4 justify-center items-center px-4 mb-8">
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="w-10 h-10 bg-gradient-to-r from-primary to-primary/80 rounded-full flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-700">Citizen & Agent Profiles</span>
        </div>
        
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="w-10 h-10 bg-gradient-to-r from-accent to-accent/80 rounded-full flex items-center justify-center">
            <Shield className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-700">Document Management</span>
        </div>
        
        <div className="flex items-center gap-3 bg-white/70 backdrop-blur-sm px-6 py-3 rounded-full shadow-lg border border-white/20 hover:shadow-xl transition-all duration-300 hover:scale-105">
          <div className="w-10 h-10 bg-gradient-to-r from-secondary to-secondary/80 rounded-full flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm font-semibold text-gray-700">Global Opportunities</span>
        </div>
      </div>

      {/* Trust Indicators */}
      <div className="flex items-center justify-center gap-6 text-sm text-gray-500">
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>Verified Platform</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>Secure & Private</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-green-500" />
          <span>24/7 Support</span>
        </div>
      </div>
    </div>
  )
}
