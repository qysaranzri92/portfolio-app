"use client";

import { useState } from "react";

// Data
const navLinks = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Education", href: "#education" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

const educationData = [
  {
    institution: "UiTM",
    degree: "Bachelor of Information Systems (Hons)",
    cgpa: "3.54",
    achievement: "Dean's List: 2 semesters",
    year: "2023–Present",
  },
  {
    institution: "Matriculation",
    degree: "Pre-University Programme",
    cgpa: "3.46",
    achievement: "",
    year: "2021–2023",
  },
  {
    institution: "SMK Seri Rompin",
    degree: "SPM",
    cgpa: "6A 2B 1C",
    achievement: "",
    year: "2016–2020",
  },
];

const skillsData = [
  {
    category: "Requirements Engineering",
    items: ["SRS", "SDD", "STD", "STR"],
  },
  {
    category: "Web Development",
    items: ["HTML", "CSS", "Java", "C++"],
  },
  {
    category: "Database Design",
    items: ["Oracle SQL"],
  },
  {
    category: "Microsoft Office",
    items: ["Advanced"],
  },
];

const certifications = [
  "CPRE Certification — Requirements Engineering",
  "Dean's List Award",
];

const languages = [
  { name: "English", level: "Proficient" },
  { name: "Bahasa Melayu", level: "Proficient" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/80 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="text-xl font-bold text-white">Qaisara</div>
            <div className="hidden md:flex space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                >
                  {link.name}
                </a>
              ))}
            </div>
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-md border-t border-white/10">
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-300 hover:text-cyan-400 transition-colors duration-200"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16 relative overflow-hidden"
      >
        {/* Decorative background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-white via-cyan-100 to-violet-200 bg-clip-text text-transparent">
            NURUL QAISARA MOHD NAZRI
          </h1>
          <h2 className="text-xl sm:text-2xl md:text-3xl text-cyan-400 mb-6">
            Information Systems Engineering Student
          </h2>
          <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            A proactive and motivated student seeking internship opportunities
            in system development and requirements engineering.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="#projects"
              className="w-full sm:w-auto px-8 py-3 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg font-semibold transition-all duration-200 hover:-translate-y-1 shadow-lg hover:shadow-cyan-500/50"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-3 bg-white/5 hover:bg-white/10 text-white border border-white/20 hover:border-cyan-400/50 rounded-lg font-semibold transition-all duration-200 hover:-translate-y-1"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
            About Me
          </h2>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-cyan-400/30 transition-all duration-300">
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a proactive and motivated Bachelor of Information System
              Engineering student at UiTM seeking internship opportunities in
              system development and requirements engineering. I aim to gain
              hands-on experience and improve my technical and communication
              skills.
            </p>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Education
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {edu.institution}
                </h3>
                <p className="text-cyan-400 mb-3">{edu.degree}</p>
                <p className="text-gray-300 mb-2">
                  <span className="font-semibold">CGPA/Result:</span> {edu.cgpa}
                </p>
                {edu.achievement && (
                  <p className="text-gray-300 mb-2">{edu.achievement}</p>
                )}
                <p className="text-gray-400 text-sm">{edu.year}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Experience
          </h2>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300">
            <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Assistant Clerk
                </h3>
                <p className="text-cyan-400 text-lg">Dua Jati Enterprise</p>
              </div>
            </div>
            <div className="mt-4">
              <p className="text-gray-300 font-semibold mb-2">
                Key Responsibilities:
              </p>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>Document handling</li>
                <li>Data entry</li>
                <li>Invoicing</li>
                <li>Office support</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Projects
          </h2>
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300">
            <h3 className="text-2xl font-bold text-white mb-3">
              Employee Leave Management System
            </h3>
            <p className="text-gray-300 text-lg mb-4 leading-relaxed">
              A team project focused on requirements engineering, system
              documentation, UI design, and database planning.
            </p>
            <div className="mt-4">
              <p className="text-gray-300 font-semibold mb-3">Key Features:</p>
              <ul className="list-disc list-inside space-y-2 text-gray-300">
                <li>SRS and SDD documentation</li>
                <li>UI design for employee and admin users</li>
                <li>Oracle database concept</li>
                <li>Team project using requirements engineering</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Skills
          </h2>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {skillsData.map((skill, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-cyan-400 mb-4">
                  {skill.category}
                </h3>
                <ul className="space-y-2">
                  {skill.items.map((item, idx) => (
                    <li key={idx} className="text-gray-300">
                      • {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Certifications & Awards
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300 text-center"
              >
                <div className="text-4xl mb-4">🏆</div>
                <p className="text-gray-200 text-lg font-medium">{cert}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages Section */}
      <section id="languages" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Languages
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {languages.map((lang, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-white mb-2">
                  {lang.name}
                </h3>
                <p className="text-cyan-400">{lang.level}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-white/[0.02]">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            Contact
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <a
              href="mailto:qysaranzri92@gmail.com"
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                📧
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email</h3>
              <p className="text-cyan-400">qysaranzri92@gmail.com</p>
            </a>
            <a
              href="tel:+60195803925"
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-8 hover:border-cyan-400/50 hover:-translate-y-1 transition-all duration-300 text-center group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                📱
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
              <p className="text-cyan-400">019-5803925</p>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-400">
            © 2026 NURUL QAISARA MOHD NAZRI. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
