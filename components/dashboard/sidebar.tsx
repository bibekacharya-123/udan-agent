"use client"
import { Button } from "@/components/ui/button"
import { Home, Search, Briefcase, Building2, User, Settings, HelpCircle, LogOut } from "lucide-react"
import { useState } from "react"

interface SidebarProps {
  activeItem?: string
  onItemClick?: (item: string) => void
}

export function Sidebar({ activeItem = "dashboard", onItemClick }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)

  const navigationItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "jobs", label: "Jobs", icon: Search },
    { id: "applications", label: "My Applicants", icon: Briefcase },
    { id: "agencies", label: "Agencies", icon: Building2 },
    { id: "profile", label: "Profile", icon: User },
  ]

  const bottomItems = [
    { id: "settings", label: "Settings", icon: Settings },
    { id: "help", label: "Help & Support", icon: HelpCircle },
  ]

  const handleItemClick = (itemId: string) => {
    if (itemId === "dashboard") {
      window.location.href = "/dashboard"
    } else if (itemId === "agencies") {
      window.location.href = "/agencies"
    } else if (itemId === "jobs") {
      window.location.href = "/jobs"
    } else if (itemId === "applications") {
      window.location.href = "/applications"
    } else if (itemId === "profile") {
      window.location.href = "/profile"
    } else if (itemId === "settings") {
      window.location.href = "/settings"
    } else if (itemId === "help") {
      window.location.href = "/help"
    }
    onItemClick?.(itemId)
  }

  return (
    <div
      className={`bg-white border-r border-gray-200 shadow-sm transition-all duration-300 ${
        collapsed ? "w-16" : "w-64"
      } flex flex-col h-screen`}
    >
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <img src="/udaan-logo.png" alt="Udaan Nepal" className="h-8 w-auto" />
          {!collapsed && <h1 className="text-xl font-bold text-primary">Udaan Nepal</h1>}
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-3 ${
                collapsed ? "px-2" : "px-3"
              } ${isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}
      </nav>

      {/* Bottom Items */}
      <div className="p-4 border-t border-gray-200 space-y-2">
        {bottomItems.map((item) => {
          const Icon = item.icon
          const isActive = activeItem === item.id

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start gap-3 ${
                collapsed ? "px-2" : "px-3"
              } ${isActive ? "bg-primary text-white" : "text-gray-700 hover:bg-gray-100"}`}
              onClick={() => handleItemClick(item.id)}
            >
              <Icon className="h-5 w-5 flex-shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Button>
          )
        })}

        <Button
          variant="ghost"
          className={`w-full justify-start gap-3 text-red-600 hover:bg-red-50 ${collapsed ? "px-2" : "px-3"}`}
          onClick={() => handleItemClick("logout")}
        >
          <LogOut className="h-5 w-5 flex-shrink-0" />
          {!collapsed && <span className="truncate">Logout</span>}
        </Button>
      </div>

      {/* Collapse Toggle */}
      <div className="p-2 border-t border-gray-200">
        <Button
          variant="ghost"
          size="sm"
          className="w-full text-gray-700 hover:bg-gray-100 hover:text-gray-900"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? "→" : "←"}
        </Button>
      </div>
    </div>
  )
}
