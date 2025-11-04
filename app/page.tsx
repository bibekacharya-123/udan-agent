"use client"

import { useState, useEffect } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { HeroSection } from "@/components/auth/hero-section"
import { Sparkles, Globe, Users, Briefcase, ArrowRight, Building2, CheckCircle, Star, TrendingUp, MapPin } from "lucide-react"

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/20 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-secondary/10 to-primary/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-accent/5 to-primary/5 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-2 h-2 bg-primary/30 rounded-full animate-bounce delay-300"></div>
        <div className="absolute top-40 right-32 w-1 h-1 bg-accent/40 rounded-full animate-bounce delay-700"></div>
        <div className="absolute bottom-32 left-16 w-1.5 h-1.5 bg-secondary/30 rounded-full animate-bounce delay-1000"></div>
        <div className="absolute bottom-48 right-20 w-1 h-1 bg-primary/40 rounded-full animate-bounce delay-500"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4 py-6 lg:py-8 flex-1 flex flex-col min-h-screen">
        <HeroSection />

        {/* Stats Section */}
        <div className="flex justify-center mb-12 lg:mb-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-8 max-w-4xl w-full">
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 lg:p-6 text-center border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-primary/70 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Users className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">10K+</div>
              <div className="text-sm text-gray-600">Active Users</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 lg:p-6 text-center border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-accent to-accent/70 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Briefcase className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">5K+</div>
              <div className="text-sm text-gray-600">Job Placements</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 lg:p-6 text-center border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-secondary to-secondary/70 rounded-xl flex items-center justify-center mx-auto mb-3">
                <Globe className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">50+</div>
              <div className="text-sm text-gray-600">Countries</div>
            </div>
            <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-4 lg:p-6 text-center border border-white/20 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center mx-auto mb-3">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-gray-900 mb-1">99%</div>
              <div className="text-sm text-gray-600">Success Rate</div>
            </div>
          </div>
        </div>

        {/* Auth Card */}
        <div className="flex-1 flex items-center justify-center">
          <div className="w-full max-w-3xl mx-auto">
            <Card className="shadow-2xl border-0 bg-white/80 backdrop-blur-xl overflow-hidden relative group hover:shadow-3xl transition-all duration-500">
              {/* Card glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-accent/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-lg blur-xl"></div>
              
              <CardContent className="relative z-10 p-6 sm:p-8 lg:p-10">
                {/* Enhanced Toggle Buttons */}
                <div className="flex mb-8 bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl p-2 shadow-inner relative overflow-hidden">
                  <div 
                    className={`absolute top-2 bottom-2 rounded-xl bg-gradient-to-r from-primary to-primary/90 shadow-lg transition-all duration-300 ease-in-out ${
                      isLogin ? 'left-2 right-1/2 mr-1' : 'left-1/2 right-2 ml-1'
                    }`}
                  ></div>
                  <Button
                    variant="ghost"
                    className={`relative z-10 flex-1 h-12 font-semibold transition-all duration-300 rounded-xl ${
                      isLogin
                        ? "text-white hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                    onClick={() => setIsLogin(true)}
                  >
                    Login
                  </Button>
                  <Button
                    variant="ghost"
                    className={`relative z-10 flex-1 h-12 font-semibold transition-all duration-300 rounded-xl ${
                      !isLogin
                        ? "text-white hover:text-white"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                    onClick={() => setIsLogin(false)}
                  >
                    Register
                  </Button>
                </div>

                {/* Form Container with Animation */}
                <div className="relative overflow-hidden">
                  <div 
                    className={`transition-all duration-500 ease-in-out ${
                      isLogin ? 'translate-x-0 opacity-100' : '-translate-x-full opacity-0 absolute inset-0'
                    }`}
                  >
                    <LoginForm />
                  </div>
                  <div 
                    className={`transition-all duration-500 ease-in-out ${
                      !isLogin ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0 absolute inset-0'
                    }`}
                  >
                    <RegisterForm />
                  </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute top-4 right-4 w-20 h-20 bg-gradient-to-br from-primary/5 to-accent/5 rounded-full blur-2xl"></div>
                <div className="absolute bottom-4 left-4 w-16 h-16 bg-gradient-to-tr from-secondary/5 to-primary/5 rounded-full blur-2xl"></div>
              </CardContent>
            </Card>

            {/* Call to Action */}
            <div className="mt-8 text-center">
              <p className="text-gray-600 mb-4">
                Join thousands of professionals who found their dream opportunities
              </p>
              <div className="flex items-center justify-center gap-2 text-sm text-primary font-medium group cursor-pointer">
                <span>Start your journey today</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
