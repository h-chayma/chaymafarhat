"use client";
import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useTransform, useInView } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { FeaturedProjects, skills, Testimonials } from "@/data/data";
import { SparklesCore } from "@/components/ui/sparkles";

export default function Home() {
  const ref = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(ref, { once: true });
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${index < rating ? "fill-primary text-primary" : "fill-muted text-muted"}`}
      />
    ))
  }

  return (
    <div className="flex flex-col">
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={100}
            className="w-full h-full"
          />
        </div>
        <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center gap-4"
          >
            <Badge className="px-3 py-1 mb-4 text-sm">
              Full Stack Developer
            </Badge>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
              Crafting Digital Experiences
            </h1>

            <div className="max-w-[600px] mb-8">
              <TextGenerateEffect
                words="I build innovative web applications with cutting-edge technologies, focusing on performance, accessibility, and stunning user experiences."
                className="text-lg md:text-xl text-muted-foreground"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="rounded-full">
                <Link href="/work">View My Work</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link href="/contact">Get In Touch</Link>
              </Button>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 2 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="text-sm text-muted-foreground">Scroll Down</div>
            <div className="h-10 w-[1px] bg-gradient-to-b from-primary to-transparent"></div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 md:py-32">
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
              <p className="text-muted-foreground max-w-[600px]">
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
            <Button asChild variant="outline" className="group rounded-full">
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
            <p className="text-muted-foreground max-w-[600px]">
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

      <section className="py-20 md:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-primary to-secondary opacity-75 blur"></div>
              <div className="relative rounded-xl overflow-hidden aspect-square">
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
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I am a full-stack developer passionate about creating impactful web and mobile applications.
                  I recently completed my degree in Applied Information Technology, and I'm excited to dive into
                  projects that push my skills forward.
                </p>
                <p>
                  My journey in tech started with a fascination for creating things that live on the internet.
                  Fast forward to today, and I've had the privilege of working with agencies, startups, and
                  established companies.
                </p>
                <p>
                  When I'm not coding, you'll find me exploring new technologies, blogging about my experiences,
                  or enhancing my skills through courses like my recent certification in digital marketing.
                </p>
              </div>
              <div className="flex gap-4 mt-4">
                <Button asChild className="rounded-full">
                  <Link href="/about">More About Me</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full">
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
            <p className="text-muted-foreground max-w-[600px] mx-auto">
              What my clients say about working with me
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <Card className="h-full w-full">
                  <CardContent className="flex flex-col flex-grow gap-4">
                    <div className="flex gap-1">{renderStars(testimonial.rating)}</div>

                    <blockquote className="text-muted leading-relaxed">
                      "{testimonial.testimonial}"
                    </blockquote>

                    <div className="bg-primary/10 rounded-lg p-3 border border-primary/20">
                      <p className="text-accent text-xs font-medium mb-1">Project:</p>
                      <p className="text-muted text-sm">{testimonial.project}</p>
                    </div>
                  </CardContent>

                  <CardFooter className="flex items-center gap-3 pt-3 border-t border-muted-foreground/30">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-foreground font-bold">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">Client</p>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <Card className="h-full w-full">
                <CardContent className="p-6 text-center h-full flex flex-col justify-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4">
                    ?
                  </div>
                  <div className="space-y-3 mb-4">
                    <h3 className="text-xl font-bold">Your Project Could Be Next!</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      Ready to join these satisfied clients? Let's create something amazing together.
                    </p>
                  </div>

                  <Card className="mb-4 bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/20">
                    <CardContent>
                      <p className="text-accent text-sm font-medium mb-2">What You'll Get:</p>
                      <ul className="text-muted text-sm space-y-1 text-left">
                        <li>• Professional development</li>
                        <li>• Responsive communication</li>
                        <li>• Quality results on time</li>
                      </ul>
                    </CardContent>
                  </Card>

                  <Button asChild className="rounded-full w-full">
                    <Link href="/contact">Start Your Project</Link>
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-50"></div>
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
              <p className="text-muted">
                I'm currently available for freelance projects, collaborations, and full-time opportunities.
                Let's create something amazing together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
                <Button asChild size="lg" className="rounded-full">
                  <Link href="/contact">Get In Touch</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full">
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