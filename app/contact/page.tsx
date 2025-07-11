"use client"

import { Github, Linkedin, Mail, MessageCircle, Phone, Globe } from "lucide-react"
import { SiInstagram, SiGitter, SiDiscord } from "react-icons/si"
import { Card } from "@/components/ui/card"
import MeteorCard from "@/components/MeteorCard"
import ProfileCard from "@/components/ProfileCard"

const contactMethods = [
  {
    title: "GitHub",
    description: "Check out my code and open source contributions",
    icon: Github,
    link: "https://github.com/jaranade",
    handle: "@jaranade",
    color: "text-gray-400",
    gradient: "from-gray-500 to-gray-700"
  },
  {
    title: "LinkedIn",
    description: "Connect with me professionally",
    icon: Linkedin,
    link: "https://www.linkedin.com/in/jaranade/",
    handle: "in/jaranade",
    color: "text-blue-400",
    gradient: "from-blue-500 to-blue-700"
  },
  {
    title: "Email",
    description: "Send me a direct message",
    icon: Mail,
    link: "mailto:Joshuaranade18@gmail.com",
    handle: "Joshuaranade18@gmail.com",
    color: "text-green-400",
    gradient: "from-green-500 to-green-700"
  },
  {
    title: "Instagram",
    description: "Follow my journey and updates",
    icon: SiInstagram,
    link: "https://instagram.com/jaranade", // Update with your actual Instagram
    handle: "@jaranade",
    color: "text-pink-400",
    gradient: "from-pink-500 to-purple-600"
  },
  {
    title: "Twitter",
    description: "Follow me for tech insights",
    icon: SiGitter,
    link: "https://twitter.com/jaranade", // Update with your actual Twitter
    handle: "@jaranade",
    color: "text-sky-400",
    gradient: "from-sky-500 to-sky-700"
  },
  {
    title: "Discord",
    description: "Chat with me on Discord",
    icon: SiDiscord,
    link: "https://discord.com/users/jaranade", // Update with your actual Discord
    handle: "jaranade",
    color: "text-indigo-400",
    gradient: "from-indigo-500 to-indigo-700"
  }
]

const handleContactClick = () => {
  // You can customize this action
  window.open("mailto:Joshuaranade18@gmail.com", "_blank")
}

export default function Contact() {
  return (
    <div className="container mx-auto px-4 py-24">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold mb-4">Get In Touch</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            I'm always open to discussing new opportunities, interesting projects, 
            or just having a chat about technology and development.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Profile Card */}
          <div className="flex justify-center">
            <ProfileCard
              avatarUrl="/JoshBGR.png" // Update with your image path
              name="Joshua Ranade"
              title="Software Engineer"
              handle="jaranade"
              status="Available for work"
              contactText="Contact Me"
              onContactClick={handleContactClick}
              enableTilt={true}
              showUserInfo={true}
            />
          </div>

          {/* Contact Methods Grid */}
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold mb-6 text-center lg:text-left">Connect With Me</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactMethods.map((method, index) => {
                  const IconComponent = method.icon
                  return (
                    <a
                      key={index}
                      href={method.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group block"
                    >
                      <Card className="p-6 bg-secondary/50 backdrop-blur-sm border-0 hover:bg-secondary/70 transition-all duration-300 group-hover:scale-105 group-hover:shadow-lg">
                        <div className="flex items-center space-x-4">
                          <div className={`p-3 rounded-full bg-gradient-to-br ${method.gradient} group-hover:scale-110 transition-transform duration-300`}>
                            <IconComponent size={20} className="text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm mb-1">{method.title}</h3>
                            <p className="text-xs text-muted-foreground truncate">{method.handle}</p>
                          </div>
                        </div>
                      </Card>
                    </a>
                  )
                })}
              </div>
            </div>

            {/* Additional Info */}
            <Card className="p-6 bg-secondary/50 backdrop-blur-sm border-0">
              <h3 className="text-lg font-semibold mb-4">What I'm Looking For</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Full-stack development opportunities</li>
                <li>• API development and integration projects</li>
                <li>• Automation and testing consulting</li>
                <li>• Open source collaborations</li>
              </ul>
              
              <div className="mt-6 pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  <strong className="text-primary">Response Time:</strong> Usually within 24 hours via email
                </p>
                <p className="text-sm text-muted-foreground mt-2">
                  <strong className="text-primary">Current Status:</strong> Open to new opportunities
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}