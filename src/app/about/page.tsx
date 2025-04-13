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
      company: "TechVision",
      role: "Senior Frontend Developer",
      period: "2022 - Present",
      description:
        "Led the development of multiple web applications using React, Next.js, and TypeScript. Implemented design systems and improved performance across projects.",
    },
    {
      company: "CreativeMinds",
      role: "Full Stack Developer",
      period: "2020 - 2022",
      description:
        "Developed and maintained full-stack applications using React, Node.js, and PostgreSQL. Collaborated with designers to implement responsive UI/UX designs.",
    },
    {
      company: "WebSolutions",
      role: "Junior Developer",
      period: "2018 - 2020",
      description:
        "Started my career building websites and web applications. Gained experience with JavaScript, HTML, CSS, and various frontend frameworks.",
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
                words="A passionate developer with a love for creating beautiful, functional web experiences."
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
                  src="/placeholder.svg?height=600&width=600"
                  alt="Profile"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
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
                  I'm a passionate full stack developer with 5+ years of experience building web applications that
                  combine beautiful design with powerful functionality.
                </p>
                <p>
                  My journey in tech started with a fascination for creating things that live on the internet.
                  Fast forward to today, and I've had the privilege of working with agencies, startups, and established
                  companies.
                </p>
                <p>
                  I specialize in building modern web applications using React, Next.js, Node.js, and other cutting-edge
                  technologies. My approach combines technical expertise with a keen eye for design and user experience.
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
                        <h3 className="font-bold text-pink-400">{exp.company}</h3>
                        <span className="text-sm text-gray-400 hidden md:inline">•</span>
                        <span className="text-sm text-gray-400">{exp.period}</span>
                      </div>
                    </div>
                    <div className="md:col-span-4">
                      <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                        <h3 className="font-bold mb-2">{exp.role}</h3>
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
                <h3 className="font-bold mb-1">Bachelor of Science in Computer Science</h3>
                <p className="text-sm text-gray-400 mb-4">University of Technology • 2014-2018</p>
                <p className="text-gray-300">
                  Studied computer science with a focus on web development and software engineering.
                </p>
              </div>
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-1">Advanced Frontend Development</h3>
                <p className="text-sm text-gray-400 mb-4">Tech Academy • 2019</p>
                <p className="text-gray-300">
                  Completed an intensive course on modern frontend development techniques and frameworks.
                </p>
              </div>
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-1">AWS Certified Developer</h3>
                <p className="text-sm text-gray-400 mb-4">Amazon Web Services • 2021</p>
                <p className="text-gray-300">
                  Certified in developing, deploying, and debugging cloud-based applications using AWS.
                </p>
              </div>
              <div className="bg-[#111] border border-white/10 rounded-xl p-6">
                <h3 className="font-bold mb-1">UI/UX Design Fundamentals</h3>
                <p className="text-sm text-gray-400 mb-4">Design Institute • 2020</p>
                <p className="text-gray-300">
                  Learned principles of user interface and experience design to complement development skills.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}