"use client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sidebar } from "@/components/dashboard/sidebar"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { 
  Bell, 
  LogOut, 
  Send, 
  Phone, 
  Mail, 
  MessageCircle, 
  FileText, 
  HelpCircle, 
  Book, 
  Video, 
  Download,
  ExternalLink,
  Clock,
  CheckCircle
} from "lucide-react"
import { useState } from "react"

export default function HelpSupportPage() {
  const [activeNavItem, setActiveNavItem] = useState("help")
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
    category: "general"
  })

  const handleNavigation = (item: string) => {
    setActiveNavItem(item)
    if (item === "dashboard") {
      window.location.href = "/dashboard"
    } else if (item === "countries") {
      window.location.href = "/countries"
    } else if (item === "jobs") {
      window.location.href = "/jobs"
    } else if (item === "agencies") {
      window.location.href = "/agencies"
    } else if (item === "profile") {
      window.location.href = "/profile"
    } else if (item === "settings") {
      window.location.href = "/settings"
    } else if (item === "logout") {
      console.log("Logging out...")
    }
  }

  const handleContactFormChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }))
  }

  const handleSubmitContact = () => {
    console.log("Submitting contact form:", contactForm)
    // Here you would typically submit to your backend
    alert("Your message has been sent! We'll get back to you within 24 hours.")
    setContactForm({
      name: "",
      email: "",
      subject: "",
      message: "",
      category: "general"
    })
  }

  const faqData = [
    {
      question: "How do I create a profile on Udaan Nepal?",
      answer: "To create a profile, click on 'Register' on the homepage, fill in your personal details, upload necessary documents like passport copy, educational certificates, and complete your profile information. Make sure to add your work experience and skills to attract potential employers."
    },
    {
      question: "What documents do I need for overseas employment?",
      answer: "You typically need: Valid passport (minimum 6 months validity), Educational certificates, Work experience certificates, Medical fitness certificate, Police clearance certificate, Passport-size photos, and sometimes specific training certificates depending on the job type."
    },
    {
      question: "How do I apply for jobs?",
      answer: "Browse jobs on our platform, click on jobs that match your skills and preferences, review the job requirements carefully, and click 'Apply Now'. Make sure your profile is complete before applying as employers will review your profile information."
    },
    {
      question: "What are the fees involved?",
      answer: "Udaan Nepal is free for job seekers to use. However, once you get selected for a job, there may be processing fees charged by recruitment agencies for visa processing, medical tests, and other formalities. Always verify fees with official agencies and avoid advance payments."
    },
    {
      question: "How long does the process take?",
      answer: "The entire process typically takes 2-6 months depending on the country and job type. This includes application review, interview process, medical checkups, visa processing, and final departure preparations."
    },
    {
      question: "Is my personal information safe?",
      answer: "Yes, we take data security seriously. Your personal information is encrypted and stored securely. We only share your profile with verified recruitment agencies when you apply for jobs. You can control your privacy settings in your account."
    },
    {
      question: "Can I cancel my application?",
      answer: "Yes, you can withdraw your application at any time before the final contract signing. However, if you withdraw after certain stages (like medical tests), you may be liable for costs incurred by the agency."
    },
    {
      question: "What if I face problems abroad?",
      answer: "Contact the Nepalese embassy or consulate in that country immediately. Also inform us and the recruitment agency. We maintain a list of emergency contacts and can help coordinate with authorities for assistance."
    }
  ]

  const resources = [
    {
      title: "Pre-Departure Training Guide",
      description: "Essential preparation guide for overseas workers",
      type: "PDF Guide",
      icon: <FileText className="h-5 w-5" />,
      downloadUrl: "#"
    },
    {
      title: "Country-wise Job Market Overview",
      description: "Detailed information about job markets in different countries",
      type: "Resource",
      icon: <Book className="h-5 w-5" />,
      downloadUrl: "#"
    },
    {
      title: "How to Create a Winning CV",
      description: "Video tutorial on creating an effective CV for overseas jobs",
      type: "Video Tutorial",
      icon: <Video className="h-5 w-5" />,
      downloadUrl: "#"
    },
    {
      title: "Interview Preparation Tips",
      description: "Complete guide for acing your job interviews",
      type: "PDF Guide",
      icon: <FileText className="h-5 w-5" />,
      downloadUrl: "#"
    }
  ]

  const supportChannels = [
    {
      title: "Phone Support",
      description: "Call us for immediate assistance",
      contact: "+977-1-4444444",
      hours: "9:00 AM - 6:00 PM (Mon-Fri)",
      icon: <Phone className="h-6 w-6" />,
      available: true
    },
    {
      title: "Email Support",
      description: "Send us your queries via email",
      contact: "support@udaannepal.com",
      hours: "Response within 24 hours",
      icon: <Mail className="h-6 w-6" />,
      available: true
    },
    {
      title: "Live Chat",
      description: "Chat with our support team",
      contact: "Available on website",
      hours: "9:00 AM - 8:00 PM (Mon-Sat)",
      icon: <MessageCircle className="h-6 w-6" />,
      available: false
    }
  ]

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
                <h1 className="text-lg sm:text-2xl font-bold text-primary truncate">Help & Support</h1>
                <p className="text-xs sm:text-sm text-gray-600 hidden sm:block">
                  Get help and find answers to common questions
                </p>
              </div>

              <div className="flex items-center gap-2 sm:gap-4">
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
          <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
            <div className="space-y-8">
              {/* Support Channels */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Get in Touch</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {supportChannels.map((channel, index) => (
                    <Card key={index} className="relative">
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className={`p-3 rounded-full ${channel.available ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'}`}>
                            {channel.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 mb-1">{channel.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{channel.description}</p>
                            <p className="text-sm font-medium text-primary mb-1">{channel.contact}</p>
                            <div className="flex items-center gap-1">
                              {channel.available ? (
                                <Clock className="h-4 w-4 text-green-500" />
                              ) : (
                                <Clock className="h-4 w-4 text-gray-400" />
                              )}
                              <span className="text-xs text-gray-500">{channel.hours}</span>
                            </div>
                          </div>
                        </div>
                        {channel.available && (
                          <Badge variant="secondary" className="absolute top-4 right-4 bg-green-100 text-green-800">
                            Available
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* FAQ Section */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
                <Card>
                  <CardContent className="pt-6">
                    <Accordion type="single" collapsible className="w-full">
                      {faqData.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`}>
                          <AccordionTrigger className="text-left">
                            {faq.question}
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </CardContent>
                </Card>
              </section>

              {/* Resources Section */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Helpful Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {resources.map((resource, index) => (
                    <Card key={index}>
                      <CardContent className="pt-6">
                        <div className="flex items-start gap-4">
                          <div className="p-2 bg-primary/10 rounded-lg">
                            {resource.icon}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                            <Badge variant="outline" className="mb-3">{resource.type}</Badge>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="gap-2">
                                <Download className="h-4 w-4" />
                                Download
                              </Button>
                              <Button size="sm" variant="ghost" className="gap-2">
                                <ExternalLink className="h-4 w-4" />
                                View
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              {/* Contact Form */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Send us a Message</h2>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageCircle className="h-5 w-5" />
                      Contact Form
                    </CardTitle>
                    <CardDescription>
                      Can't find what you're looking for? Send us a message and we'll get back to you within 24 hours.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          placeholder="Enter your full name"
                          value={contactForm.name}
                          onChange={(e) => handleContactFormChange("name", e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="Enter your email"
                          value={contactForm.email}
                          onChange={(e) => handleContactFormChange("email", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        placeholder="What can we help you with?"
                        value={contactForm.subject}
                        onChange={(e) => handleContactFormChange("subject", e.target.value)}
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Describe your issue or question in detail..."
                        value={contactForm.message}
                        onChange={(e) => handleContactFormChange("message", e.target.value)}
                        rows={5}
                      />
                    </div>

                    <Button onClick={handleSubmitContact} className="gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </Button>
                  </CardContent>
                </Card>
              </section>

              {/* Quick Tips */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Quick Tips</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <Card className="border-l-4 border-l-blue-500">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-blue-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium mb-1">Complete Your Profile</h4>
                          <p className="text-sm text-gray-600">A complete profile increases your chances of getting hired by 80%.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-green-500">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium mb-1">Verify Documents</h4>
                          <p className="text-sm text-gray-600">Keep all your documents updated and verified to avoid delays.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-l-4 border-l-purple-500">
                    <CardContent className="pt-4">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="h-5 w-5 text-purple-500 mt-0.5" />
                        <div>
                          <h4 className="font-medium mb-1">Stay Active</h4>
                          <p className="text-sm text-gray-600">Regular activity on the platform improves your visibility to employers.</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </section>

              {/* Emergency Contacts */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Emergency Contacts</h2>
                <Card className="bg-red-50 border-red-200">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-red-100 rounded-full">
                          <Phone className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-red-900">Emergency Hotline</h4>
                          <p className="text-red-700">+977-1-4444444 (24/7 for workers abroad)</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-red-100 rounded-full">
                          <Mail className="h-5 w-5 text-red-600" />
                        </div>
                        <div>
                          <h4 className="font-medium text-red-900">Emergency Email</h4>
                          <p className="text-red-700">emergency@udaannepal.com</p>
                        </div>
                      </div>
                      <p className="text-sm text-red-600 mt-4">
                        <strong>Note:</strong> For immediate emergencies, contact local authorities first, then reach out to us.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}