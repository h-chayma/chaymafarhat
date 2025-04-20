"use client";
import { JSX, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import { Spotlight } from "@/components/ui/spotlight";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SparklesCore } from "@/components/ui/sparkles";
import { GlowingStarsBackgroundCard } from "@/components/ui/glowing-stars";
import { FeaturedProjects, skills } from "@/data/data";

export default function Home(): JSX.Element {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  return (
    <div className="flex flex-col">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="rgba(244, 114, 182, 0.15)" />
        <div className="absolute inset-0 w-full h-full">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="w-full h-full"
            particleColor="#f472b6"
          />
        </div>
        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <div className="inline-block rounded-full bg-pink-400/10 px-3 py-1 text-sm text-pink-400 mb-4">
              Full Stack Developer
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-gray-500">
              Crafting Digital Experiences
            </h1>
            <div className="max-w-[600px] mb-8">
              <TextGenerateEffect
                words="I build innovative web applications with cutting-edge technologies, focusing on performance, accessibility, and stunning user experiences."
                className="text-lg md:text-xl text-gray-400"
              />
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-8">
                <Link href="/work">View My Work</Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full px-8"
              >
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-sm text-gray-400">Scroll Down</div>
            <div className="h-10 w-[1px] bg-gradient-to-b from-pink-400 to-transparent"></div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col gap-4 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col gap-2"
            >
              <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
              <p className="text-gray-400 max-w-[600px]">
                A selection of my recent work. Each project represents a unique challenge and solution.
              </p>
            </motion.div>
          </div>
          <div className="grid gap-12">
            {FeaturedProjects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <Button
              asChild
              variant="outline"
              className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full group"
            >
              <Link href="/work" className="flex items-center gap-2">
                View All Projects
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#0f0f0f]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2 mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold">My Toolkit</h2>
            <p className="text-gray-400 max-w-[600px]">
              Technologies and frameworks I use to bring ideas to life.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                viewport={{ once: true }}
              >
                <TechBadge name={skill.name} category={skill.category} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-0.5 rounded-2xl bg-gradient-to-r from-pink-500 to-purple-500 opacity-75 blur"></div>
              <div className="relative rounded-2xl overflow-hidden bg-[#0a0a0a] aspect-square">
                <Image
                  src="/images/image.webp"
                  alt="Profile"
                  width={600}
                  height={600}
                  className="object-cover w-full"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
              <div className="space-y-4 text-gray-300">
                <p>
                  I am a full-stack developer passionate about creating impactful web and mobile applications. I recently completed my degree in Applied Information Technology, and I'm excited to dive into projects that push my skills forward.
                </p>
                <p>
                  My journey in tech started with a fascination for creating things that live on the internet. Fast forward to today, and I've had the privilege of working with agencies, startups, and established companies.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, blogging about my experiences, or enhancing my skills through courses like my recent certification in digital marketing.
                </p>
              </div>
              <div className="flex gap-4 mt-4">
                <Button asChild className="bg-pink-500 hover:bg-pink-600 text-white rounded-full">
                  <Link href="/about">More About Me</Link>
                </Button>
                <Button
                  asChild
                  variant="outline"
                  className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full"
                >
                  <Link href="/contact">Get In Touch</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 bg-[#0f0f0f]">
        <div className="container mx-auto px-4 md:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col gap-2 mb-16 text-center"
          >
            <h2 className="text-3xl md:text-4xl font-bold">Client Feedback</h2>
            <p className="text-gray-400 max-w-[600px] mx-auto">
              Testimonials from my professional collaborations
            </p>
          </motion.div>
          <div className="flex justify-center">
            <div className="max-w-2xl text-center p-8 rounded-xl border border-dashed border-pink-500/30">
              <h3 className="text-xl font-medium mb-2">Testimonials Coming Soon</h3>
              <p className="text-gray-400">
                I'm currently collecting feedback from recent collaborations.
                Check back soon or <Link href="/contact" className="text-pink-400 hover:underline">contact me</Link> to be one of my first featured testimonials!
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-pink-500/10 to-transparent opacity-50"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="flex flex-col gap-6"
            >
              <h2 className="text-3xl md:text-4xl font-bold">Ready to bring your ideas to life?</h2>
              <p className="text-gray-300">
                I'm currently available for freelance projects, collaborations, and full-time opportunities. Let's
                create something amazing together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                <Button asChild size="lg" className="bg-pink-500 hover:bg-pink-600 text-white rounded-full px-8">
                  <Link href="/contact">Get In Touch</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-pink-500/20 text-white hover:bg-pink-500/10 rounded-full px-8"
                >
                  <Link href="/work">View My Work</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}