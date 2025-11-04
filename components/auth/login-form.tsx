"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Eye, EyeOff, Mail, Lock } from "lucide-react"

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  })
  const router = useRouter()

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Login attempt:", formData)
    router.push("/dashboard")
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
          Welcome Back
        </h2>
        <p className="text-gray-600 mt-2 text-sm lg:text-base">Sign in to continue your journey</p>
      </div>

      <div className="space-y-6">
        <div className="group">
          <Label htmlFor="email" className="text-sm font-semibold text-gray-700 mb-3 block group-focus-within:text-primary transition-colors">
            Email Address
          </Label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors">
              <Mail className="h-full w-full" />
            </div>
            <Input
              id="email"
              type="email"
              placeholder="Enter your email address"
              className="pl-12 h-14 border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 bg-white/80 backdrop-blur-sm text-gray-900 placeholder:text-gray-400 rounded-xl transition-all duration-300 hover:border-gray-300 group-focus-within:bg-white"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
        </div>

        <div className="group">
          <Label htmlFor="password" className="text-sm font-semibold text-gray-700 mb-3 block group-focus-within:text-primary transition-colors">
            Password
          </Label>
          <div className="relative">
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary transition-colors">
              <Lock className="h-full w-full" />
            </div>
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              className="pl-12 pr-12 h-14 border-2 border-gray-200 focus:border-primary focus:ring-4 focus:ring-primary/10 bg-white/80 backdrop-blur-sm text-gray-900 placeholder:text-gray-400 rounded-xl transition-all duration-300 hover:border-gray-300 group-focus-within:bg-white"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
            <button
              type="button"
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-primary transition-all duration-200 hover:scale-110"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="pt-2">
        <Button
          type="submit"
          className="w-full h-14 bg-gradient-to-r from-primary to-primary/90 hover:from-primary/90 hover:to-primary text-white font-semibold text-base shadow-xl hover:shadow-2xl transform hover:scale-[1.02] transition-all duration-300 rounded-xl relative overflow-hidden group"
        >
          <span className="relative z-10">Sign In</span>
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
        </Button>
      </div>

      <div className="text-center pt-4">
        <Button 
          variant="link" 
          className="text-sm text-gray-500 hover:text-primary transition-all duration-200 font-medium hover:underline hover:scale-105"
        >
          Forgot your password?
        </Button>
      </div>
    </form>
  )
}
