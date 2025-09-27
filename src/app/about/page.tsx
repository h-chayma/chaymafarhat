"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { RefreshCw } from "lucide-react";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { JSX } from "react";
import { experiences } from "@/data/data";
import { Badge } from "@/components/ui/badge";

export default function AboutPage(): JSX.Element {
  return (
    <div className="min-h-screen pt-24 pb-16 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center text-center space-y-4 mb-12"
          >
            <Badge className="px-3 py-1 mb-4 text-sm">
              About Me
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
              My Journey
            </h1>
            <div className="max-w-[600px]">
              <TextGenerateEffect
                words="A passionate full-stack developer with a love for creating impactful web and mobile applications."
              />
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-primary to-secondary opacity-75 blur"></div>
              <div className="relative rounded-xl overflow-hidden aspect-square">
                <Image
                  src="/images/image.webp"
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
              <div className="space-y-4 text-muted">
                <p>
                  I am a full-stack developer passionate about creating
                  impactful web and mobile applications. I recently completed my
                  degree in Applied Information Technology, and I'm excited to
                  dive into projects that push my skills forward.
                </p>
                <p>
                  My journey in tech started with a fascination for creating
                  things that live on the internet. Fast forward to today, and
                  I've had the privilege of working with agencies, startups, and
                  established companies.
                </p>
                <p>
                  I specialize in building modern web applications using React,
                  Next.js, Node.js, and other cutting-edge technologies. My
                  approach combines technical expertise with a keen eye for
                  design and user experience.
                </p>
              </div>
              <Button asChild className="pointer-events-none opacity-60 cursor-not-allowed">
                <Link href="#">
                  <RefreshCw className="mr-2 animate-spin" />
                  Resume Under Updates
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
                        <h3 className="font-bold text-accent">{exp.role}</h3>
                        <span className="text-sm text-muted-foreground hidden md:inline">•</span>
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                      </div>
                    </div>
                    <div className="md:col-span-4">
                      <Card className="bg-muted-foreground/10 border border-foreground/10">
                        <CardContent>
                          <h3 className="font-bold mb-2">{exp.company}</h3>
                          <p className="text-muted">{exp.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                  {index < experiences.length && (
                    <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/0 h-full md:hidden"></div>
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
            <h2 className="text-2xl font-bold mb-8 text-center">
              Education & Certifications
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-muted-foreground/10 border border-white/10">
                <CardHeader>
                  <CardTitle>
                    Bachelor of Science in Applied Information Technology
                  </CardTitle>
                  <CardDescription>
                    University of Technology • 2021-2024
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-muted">
                  Studied applied information technology with a focus on web
                  development and software engineering.
                </CardContent>
              </Card>

              <Card className="bg-muted-foreground/10 border border-white/10">
                <CardHeader>
                  <CardTitle>Digital Marketing Course</CardTitle>
                  <CardDescription>
                    Nouvel Essor Jemmel • Feb 2025 - Mar 2025
                  </CardDescription>
                </CardHeader>
                <CardContent className="text-muted">
                  Completed a 2-month intensive course in digital marketing
                  and received first place in the program.
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}