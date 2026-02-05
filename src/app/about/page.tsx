"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { experiences } from "@/data/experiences";
import { PageWrapper } from "@/components/page-wrapper";
import { PageHeader } from "@/components/page-header";

export default function AboutPage() {
  return (
    <PageWrapper>
      <PageHeader
        badge="About Me"
        title="My Journey"
        subtitle="Building technically excellent applications with market-ready user experiences. I combine coding expertise with marketing insight to create products that users love and businesses need."
      />

      <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="relative"
        >
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-primary to-secondary opacity-75 blur" />
          <div className="relative rounded-xl overflow-hidden aspect-square">
            <Image
              src="/images/image.webp"
              alt="Profile"
              fill
              className="object-cover object-top"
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
              I'm a full-stack developer with a unique perspective: I understand not just
              <strong> how to build applications</strong>, but also <strong>how to make them successful in the market</strong>.
              With 25+ projects spanning web, mobile, and API development, I've honed my ability
              to transform complex requirements into elegant, user-friendly solutions.
            </p>
            <p>
              My recent digital marketing experience adds a crucial layer to my technical work.
              I approach development with questions like: "Will users actually engage with this feature?"
              and "How does this design impact conversion?" This dual perspective helps me build
              products that are technically robust <em>and</em> commercially viable.
            </p>
            <p>
              I specialize in modern full-stack development with Next.js, ASP.NET, and Flutter,
              but what truly excites me is solving real problems. Whether it's automating
              business processes, preserving cultural heritage through technology, or creating
              accessible educational tools, I believe code should serve people first.
            </p>
          </div>
            <div className="flex flex-row gap-4">
            <Button asChild className="w-full">
              <Link href="/work">View My Projects</Link>
            </Button>
            <Button variant="outline" className="w-full pointer-events-none opacity-50 cursor-not-allowed">
              <RefreshCw className="mr-2 animate-spin" />
              Resume Updating
            </Button>
            </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="mb-20"
      >
        <h2 className="text-2xl font-bold mb-8 text-center">Professional Journey</h2>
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
                  <Card className="bg-muted-foreground/10 border-border hover:border-primary/30 transition-colors">
                    <CardContent>
                      <h3 className="font-bold mb-2 text-lg">{exp.company}</h3>
                      <p className="text-muted">{exp.description}</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
              {index < experiences.length - 1 && (
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-primary/0 h-full md:hidden" />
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
          Education & Strategic Learning
        </h2>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="bg-muted-foreground/10 hover:bg-muted-foreground/15 transition-colors">
            <CardHeader>
              <CardTitle>Bachelor of Science in Applied Information Technology</CardTitle>
              <CardDescription>
                University of Technology • 2021-2024
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted">
              Built a strong foundation in software engineering, web development, and system architecture.
              Applied theoretical knowledge through multiple real-world projects, developing the
              problem-solving approach I use in all my technical work today.
            </CardContent>
          </Card>

          <Card className="bg-muted-foreground/10 hover:bg-muted-foreground/15 transition-colors">
            <CardHeader>
              <CardTitle>Digital Marketing Certification (1st Place)</CardTitle>
              <CardDescription>
                Nouvel Essor Jemmel • Feb 2025 - Mar 2025
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted">
              Completed an intensive program covering social media strategy, content creation, and
              user engagement analytics. Earned top honors in the cohort, applying these marketing
              principles directly to my development work to create more user-centric and
              market-responsive applications.
            </CardContent>
          </Card>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.0 }}
        className="mt-20 p-8 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 border border-primary/20"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">My Development Philosophy</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-muted-foreground/10 border-none">
            <CardHeader>
              <CardTitle>Technical Excellence</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted">
                Clean, maintainable code with scalable architecture. I choose technologies
                based on project needs, not personal preference, ensuring optimal performance
                and future flexibility.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-muted-foreground/10 border-none">
            <CardHeader>
              <CardTitle>User-Centric Design</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted">
                Every feature serves a user need. My marketing background helps me design
                interfaces that guide users naturally toward their goals while delivering
                exceptional experiences.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-muted-foreground/10 border-none">
            <CardHeader>
              <CardTitle>Business Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted">
                Technology should drive measurable results. I focus on building solutions
                that solve real business problems, whether that's increasing efficiency,
                reducing costs, or creating new opportunities.
              </p>
            </CardContent>
          </Card>
        </div>
      </motion.div>
    </PageWrapper>
  );
}