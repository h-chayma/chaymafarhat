"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MessageSquare, Github, Linkedin, Instagram, Send } from "lucide-react"
import { Spotlight } from "@/components/ui/spotlight"

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormState({
      ...formState,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log(formState)
  }

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(244, 114, 182, 0.15)" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <div className="inline-block rounded-full bg-pink-400/10 px-3 py-1 text-sm text-pink-400 mb-4">
              Get In Touch
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Let's Create Something Amazing
            </h1>
            <p className="text-gray-400 max-w-[600px]">
              Have a project in mind or just want to say hello? I'd love to hear from you. Fill out the form below or
              reach out through any of the contact methods.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 mt-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-gray-300">
                    Name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    className="bg-[#111] border-white/10 focus:border-pink-500 focus:ring-pink-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-gray-300">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Your email address"
                    value={formState.email}
                    onChange={handleChange}
                    className="bg-[#111] border-white/10 focus:border-pink-500 focus:ring-pink-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium text-gray-300">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    placeholder="What's this about?"
                    value={formState.subject}
                    onChange={handleChange}
                    className="bg-[#111] border-white/10 focus:border-pink-500 focus:ring-pink-500/20"
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-gray-300">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Your message"
                    rows={5}
                    value={formState.message}
                    onChange={handleChange}
                    className="bg-[#111] border-white/10 focus:border-pink-500 focus:ring-pink-500/20"
                  />
                </div>
                <Button type="submit" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-full">
                  <Send className="h-4 w-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-8"
            >
              <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-6">
                <h2 className="text-xl font-bold">Contact Information</h2>
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Email</h3>
                      <p className="text-sm text-gray-400">hello@yourname.com</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">Phone</h3>
                      <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                      <MessageSquare className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">WhatsApp</h3>
                      <p className="text-sm text-gray-400">+1 (555) 123-4567</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-6">
                <h2 className="text-xl font-bold">Connect With Me</h2>
                <div className="grid grid-cols-3 gap-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 rounded-lg bg-[#0a0a0a] hover:bg-pink-500/10 transition-colors"
                  >
                    <Github className="h-6 w-6 text-pink-400" />
                    <span className="text-sm">GitHub</span>
                  </a>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 rounded-lg bg-[#0a0a0a] hover:bg-pink-500/10 transition-colors"
                  >
                    <Linkedin className="h-6 w-6 text-pink-400" />
                    <span className="text-sm">LinkedIn</span>
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center gap-2 p-4 rounded-lg bg-[#0a0a0a] hover:bg-pink-500/10 transition-colors"
                  >
                    <Instagram className="h-6 w-6 text-pink-400" />
                    <span className="text-sm">Instagram</span>
                  </a>
                </div>
              </div>

              <div className="bg-[#111] border border-white/10 rounded-xl p-6 space-y-4">
                <h2 className="text-xl font-bold">Office Hours</h2>
                <p className="text-gray-400">
                  Monday - Friday: 9:00 AM - 6:00 PM (EST)
                  <br />
                  Weekend: By appointment only
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
