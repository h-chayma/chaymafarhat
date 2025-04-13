"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Download } from "lucide-react";

import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";
import { JSX } from "react";

export default function AboutPage(): JSX.Element {
  const experiences: Experience[] = [
    {
      company: "Simesoft Technologies",
      role: "End of Studies Internship",
      period: "Feb 2024 - May 2024",
      description:
        "Developed and implemented a mobile application for managing a vehicle fleet using Flutter for the frontend and ASP.NET Web API for the backend.",
    },
    {
      company: "Dräximaler Group",
      role: "Advanced Training Internship",
      period: "Jan 2023 - Feb 2023",
      description:
        "Developed and implemented a visitor management application using PowerApps.",
    },
    {
      company: "Tunisia Telecom",
      role: "Initiation Internship",
      period: "Jan 2022 - Feb 2022",
      description:
        "Conducted in-depth observation of Tunisia Telecom operations to gain a better understanding of telecommunications.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(244, 114, 182, 0.15)" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-16"
          >
            <div className="inline-block rounded-full bg-pink-400/10 px-3 py-1 text-sm text-pink-400 mb-4">
              About Me
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              My Journey
            </h1>
            <div className="max-w-[600px]">
              <TextGenerateEffect
                words="A passionate full-stack developer with a love for creating impactful web and mobile applications."
                className="text-gray-400"
              />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 opacity-75 blur"></div>
              <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0a] aspect-square">
                <Image
                  src="/image.webp"
                  alt="Profile"
                  width={600}
                  height={600}
                  className="object-cover"
                />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-2xl font-bold">Hello, I'm Chayma Farhat</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  I am a full-stack developer passionate about creating impactful web and mobile applications. I recently completed my degree in Applied Information Technology, and I'm excited to dive into projects that push my skills forward.
                </p>
                <p>
                  My journey in tech started with a fascination for creating things that live on the internet. Fast forward to today, and I've had the privilege of working with agencies, startups, and established companies.
                </p>
                <p>
                  I specialize in building modern web applications using React, Next.js, Node.js, and other cutting-edge technologies. My approach combines technical expertise with a keen eye for design and user experience.
                </p>
              </div>
              <Button asChild className="bg-pink-500 hover:bg-pink-600 text-white rounded-full w-fit">
                <Link href="/files/resume.pdf" download>
                  <Download className="h-4 w-4 mr-2" />
                  Download Resume
                </Link>
              </Button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mb-20"
          >
            <h2 className="text-2xl font-bold mb-8 text-center">Work Experience</h2>
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div key={index} className="relative pl-8 md:pl-0">
                  <div className="md:grid md:grid-cols-5 md:gap-8">
                    <div className="md:col-span-1 mb-4 md:mb-0">
                      <div className="flex md:flex-col md:items-start items-center gap-2 md:gap-1">
                        <h3 className="font-bold text-pink-400">{exp.role}</h3>
                        <span className="text-sm text-gray-400 hidden md:inline">•</span>
                        <span className="text-sm text-gray-400">{exp.period}</span>
                      </div>
                    </div>
                    <div className="md:col-span-4">
                      <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                        <h3 className="font-bold mb-2">{exp.company}</h3>
                        <p className="text-gray-300">{exp.description}</p>
                      </div>
                    </div>
                  </div>
                  {index < experiences.length - 1 && (
                    <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-500 to-pink-500/0 h-full md:hidden"></div>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
          >
            <h2 className="text-2xl font-bold mb-8 text-center">Education & Certifications</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-1">Bachelor of Science in Applied Information Technology</h3>
                <p className="text-sm text-gray-400 mb-4">University of Technology • 2021-2024</p>
                <p className="text-gray-300">
                  Studied applied information technology with a focus on web development and software engineering.
                </p>
              </div>
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-1">Digital Marketing Course</h3>
                <p className="text-sm text-gray-400 mb-4">Nouvel Essor Jemmel • Feb 2025 - Mar 2025</p>
                <p className="text-gray-300">
                  Completed a 2-month intensive course in digital marketing and received first place in the program.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}