"use client"

import { jsPDF } from "jspdf"

interface ProfileData {
  name: string
  email: string
  contact: string
  address: string
  gender: string
  passportNumber: string
  educationLevel: string
  experiences: Array<{
    company: string
    position: string
    duration: string
    description: string
  }>
  skills: string[]
  trainings: Array<{
    name: string
    provider: string
    date: string
  }>
}

export const generateProfilePDF = (profileData: ProfileData) => {
  const doc = new jsPDF()
  let yPosition = 20

  // Helper function to add text with automatic line wrapping
  const addText = (text: string, x: number, y: number, maxWidth?: number, fontSize?: number) => {
    if (fontSize) doc.setFontSize(fontSize)
    if (maxWidth) {
      const lines = doc.splitTextToSize(text, maxWidth)
      doc.text(lines, x, y)
      return y + lines.length * (fontSize || 12) * 0.4
    } else {
      doc.text(text, x, y)
      return y + (fontSize || 12) * 0.4
    }
  }

  // Header
  doc.setFontSize(24)
  doc.setFont("helvetica", "bold")
  yPosition = addText(profileData.name || "Professional Profile", 20, yPosition, undefined, 24)

  doc.setFontSize(12)
  doc.setFont("helvetica", "normal")
  yPosition = addText(`Email: ${profileData.email || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Contact: ${profileData.contact || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Address: ${profileData.address || "N/A"}`, 20, yPosition + 5, 170)

  // Add line separator
  yPosition += 10
  doc.line(20, yPosition, 190, yPosition)
  yPosition += 15

  // Personal Information Section
  doc.setFontSize(16)
  doc.setFont("helvetica", "bold")
  yPosition = addText("PERSONAL INFORMATION", 20, yPosition, undefined, 16)
  yPosition += 5

  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  yPosition = addText(`Gender: ${profileData.gender || "N/A"}`, 20, yPosition)
  yPosition = addText(`Passport Number: ${profileData.passportNumber || "N/A"}`, 20, yPosition + 5)
  yPosition = addText(`Education Level: ${profileData.educationLevel || "N/A"}`, 20, yPosition + 5)
  yPosition += 15

  // Work Experience Section
  if (profileData.experiences && profileData.experiences.length > 0 && profileData.experiences[0].company) {
    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    yPosition = addText("WORK EXPERIENCE", 20, yPosition, undefined, 16)
    yPosition += 5

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")

    profileData.experiences.forEach((exp, index) => {
      if (exp.company) {
        // Check if we need a new page
        if (yPosition > 250) {
          doc.addPage()
          yPosition = 20
        }

        doc.setFont("helvetica", "bold")
        yPosition = addText(`${exp.position || "Position"} at ${exp.company}`, 20, yPosition, 170, 12)

        doc.setFont("helvetica", "italic")
        yPosition = addText(`Duration: ${exp.duration || "N/A"}`, 20, yPosition + 3, undefined, 10)

        doc.setFont("helvetica", "normal")
        if (exp.description) {
          yPosition = addText(exp.description, 20, yPosition + 5, 170, 10)
        }
        yPosition += 10
      }
    })
    yPosition += 5
  }

  // Skills Section
  if (profileData.skills && profileData.skills.length > 0 && profileData.skills[0]) {
    // Check if we need a new page
    if (yPosition > 240) {
      doc.addPage()
      yPosition = 20
    }

    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    yPosition = addText("SKILLS", 20, yPosition, undefined, 16)
    yPosition += 5

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    const skillsText = profileData.skills.filter((skill) => skill.trim()).join(" • ")
    yPosition = addText(skillsText, 20, yPosition, 170)
    yPosition += 15
  }

  // Training & Certificates Section
  if (profileData.trainings && profileData.trainings.length > 0 && profileData.trainings[0].name) {
    // Check if we need a new page
    if (yPosition > 240) {
      doc.addPage()
      yPosition = 20
    }

    doc.setFontSize(16)
    doc.setFont("helvetica", "bold")
    yPosition = addText("TRAINING & CERTIFICATES", 20, yPosition, undefined, 16)
    yPosition += 5

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")

    profileData.trainings.forEach((training) => {
      if (training.name) {
        // Check if we need a new page
        if (yPosition > 250) {
          doc.addPage()
          yPosition = 20
        }

        doc.setFont("helvetica", "bold")
        yPosition = addText(training.name, 20, yPosition, 170, 11)

        doc.setFont("helvetica", "normal")
        yPosition = addText(`Provider: ${training.provider || "N/A"}`, 20, yPosition + 3, undefined, 10)
        yPosition = addText(`Date: ${training.date || "N/A"}`, 20, yPosition + 3, undefined, 10)
        yPosition += 8
      }
    })
  }

  // Footer
  const pageCount = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(8)
    doc.setFont("helvetica", "normal")
    doc.text(`Generated by Udaan Nepal - Page ${i} of ${pageCount}`, 20, 285)
    doc.text(new Date().toLocaleDateString(), 150, 285)
  }

  // Save the PDF
  const fileName = `${profileData.name?.replace(/\s+/g, "_") || "Profile"}_CV.pdf`
  doc.save(fileName)
}

export const generateCVTemplate = (profileData: ProfileData) => {
  const doc = new jsPDF()
  let yPosition = 25

  // Modern CV Header with colored background
  doc.setFillColor(41, 128, 185) // Professional blue
  doc.rect(0, 0, 210, 45, "F")

  // Name in white
  doc.setTextColor(255, 255, 255)
  doc.setFontSize(28)
  doc.setFont("helvetica", "bold")
  doc.text(profileData.name || "Your Name", 20, 25)

  // Contact info in white
  doc.setFontSize(11)
  doc.setFont("helvetica", "normal")
  doc.text(`${profileData.email || "email@example.com"} | ${profileData.contact || "+977-XXXXXXXXX"}`, 20, 35)

  // Reset text color to black
  doc.setTextColor(0, 0, 0)
  yPosition = 60

  // Professional Summary Section
  doc.setFontSize(14)
  doc.setFont("helvetica", "bold")
  doc.setTextColor(41, 128, 185)
  doc.text("PROFESSIONAL SUMMARY", 20, yPosition)

  // Line under heading
  doc.setDrawColor(41, 128, 185)
  doc.line(20, yPosition + 2, 190, yPosition + 2)

  doc.setTextColor(0, 0, 0)
  doc.setFontSize(10)
  doc.setFont("helvetica", "normal")
  yPosition += 10

  const summaryText = `Experienced professional from Nepal seeking international employment opportunities. ${profileData.educationLevel ? `${profileData.educationLevel} graduate` : "Qualified candidate"} with strong work ethic and adaptability. Committed to contributing skills and expertise in a global work environment.`
  const summaryLines = doc.splitTextToSize(summaryText, 170)
  doc.text(summaryLines, 20, yPosition)
  yPosition += summaryLines.length * 4 + 10

  // Work Experience
  if (profileData.experiences && profileData.experiences.length > 0 && profileData.experiences[0].company) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("WORK EXPERIENCE", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    profileData.experiences.forEach((exp) => {
      if (exp.company && yPosition < 250) {
        doc.setFontSize(12)
        doc.setFont("helvetica", "bold")
        doc.text(exp.position || "Position", 20, yPosition)

        doc.setFont("helvetica", "normal")
        doc.text(exp.company, 20, yPosition + 5)

        doc.setFontSize(9)
        doc.setFont("helvetica", "italic")
        doc.text(exp.duration || "Duration", 150, yPosition + 5)

        if (exp.description) {
          doc.setFontSize(10)
          doc.setFont("helvetica", "normal")
          const descLines = doc.splitTextToSize(exp.description, 170)
          doc.text(descLines, 20, yPosition + 12)
          yPosition += descLines.length * 4 + 15
        } else {
          yPosition += 15
        }
      }
    })
    yPosition += 5
  }

  // Education
  if (yPosition < 240) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("EDUCATION", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(11)
    doc.setFont("helvetica", "normal")
    doc.text(profileData.educationLevel || "Education Level", 20, yPosition)
    yPosition += 15
  }

  // Skills
  if (profileData.skills && profileData.skills.length > 0 && profileData.skills[0] && yPosition < 230) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("SKILLS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    const validSkills = profileData.skills.filter((skill) => skill.trim())
    const skillsPerRow = 3

    for (let i = 0; i < validSkills.length; i += skillsPerRow) {
      const rowSkills = validSkills.slice(i, i + skillsPerRow)
      doc.text(`• ${rowSkills.join("  • ")}`, 20, yPosition)
      yPosition += 5
    }
    yPosition += 10
  }

  // Training & Certifications
  if (profileData.trainings && profileData.trainings.length > 0 && profileData.trainings[0].name && yPosition < 220) {
    doc.setFontSize(14)
    doc.setFont("helvetica", "bold")
    doc.setTextColor(41, 128, 185)
    doc.text("CERTIFICATIONS", 20, yPosition)
    doc.line(20, yPosition + 2, 190, yPosition + 2)
    doc.setTextColor(0, 0, 0)
    yPosition += 12

    doc.setFontSize(10)
    doc.setFont("helvetica", "normal")
    profileData.trainings.forEach((training) => {
      if (training.name && yPosition < 270) {
        doc.text(`• ${training.name}`, 20, yPosition)
        if (training.provider) {
          doc.text(`${training.provider}`, 25, yPosition + 4)
        }
        yPosition += training.provider ? 12 : 8
      }
    })
  }

  // Footer
  doc.setFontSize(8)
  doc.setTextColor(128, 128, 128)
  doc.text("Generated by Udaan Nepal Job Portal", 20, 285)
  doc.text(new Date().toLocaleDateString(), 150, 285)

  // Save
  const fileName = `${profileData.name?.replace(/\s+/g, "_") || "Professional"}_CV.pdf`
  doc.save(fileName)
}
