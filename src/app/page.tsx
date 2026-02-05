"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, Star } from "lucide-react";
import { ProjectCard } from "@/components/project-card";
import { TechBadge } from "@/components/tech-badge";
import { TextGenerateEffect } from "@/components/ui/text-generate-effect";
import { SparklesCore } from "@/components/ui/sparkles";
import { testimonials } from "@/data/testimonials";
import { skills } from "@/data/skills";
import { featuredProjects } from "@/data/projects";

const StarRating = ({ rating }: { rating: number }) => {
  return Array.from({ length: 5 }, (_, index) => (
    <Star
      key={index}
      className={`h-4 w-4 ${index < rating ? "fill-primary text-primary" : "fill-muted text-muted"
        }`}
    />
  ));
};

const HeroSection = () => (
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
        className="flex flex-col items-center gap-4 mb-16"
      >
        <div className="flex gap-2 mb-4">
          <Badge className="px-3 py-1 text-sm bg-primary/20 text-primary-foreground">
            Full-Stack Developer
          </Badge>
          <Badge className="px-3 py-1 text-sm bg-secondary/20 text-secondary-foreground">
            Digital Strategist
          </Badge>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-4 bg-clip-text text-transparent bg-gradient-to-b from-foreground to-muted-foreground">
          Code Meets Strategy
        </h1>

        <div className="max-w-[700px] mb-8">
          <TextGenerateEffect
            words="I build technically excellent applications with market-ready user experiences. With expertise in both development and digital marketing, I create products that are not just functional, but strategically designed for success."
            className="text-lg md:text-xl text-muted-foreground"
          />
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Button asChild size="lg" className="rounded-full">
            <Link href="/work">View My Work</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="rounded-full">
            <Link href="/contact">Start a Project</Link>
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="grid grid-cols-3 gap-8 text-center max-w-2xl"
      >
        <div>
          <div className="text-2xl font-bold text-primary">28+</div>
          <div className="text-sm text-muted-foreground">Projects Built</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-primary">Full-Stack</div>
          <div className="text-sm text-muted-foreground">Web & Mobile</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-primary">Marketing</div>
          <div className="text-sm text-muted-foreground">+ Development</div>
        </div>
      </motion.div>
    </div>

    <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2">
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="flex flex-col items-center gap-2"
      >
        <div className="text-sm text-muted-foreground">Scroll Down</div>
        <div className="h-10 w-[1px] bg-gradient-to-b from-primary to-transparent" />
      </motion.div>
    </div>
  </section>
);

const ProjectsSection = () => (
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
            Selected projects that demonstrate my unique combination of technical development and user-focused strategy.
          </p>
        </motion.div>
      </div>

      <div className="grid gap-12">
        {featuredProjects.map((project, index) => (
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
);

const SkillsSection = () => (
  <section className="py-20 md:py-32 bg-[#0f0f0f]">
    <div className="container mx-auto px-4 md:px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="flex flex-col gap-2 mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold">Technical & Strategic Toolkit</h2>
        <p className="text-muted-foreground max-w-[600px]">
          Combining cutting-edge development technologies with strategic marketing insights for comprehensive solutions.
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
);

const AboutSection = () => (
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
          <div className="absolute -inset-0.5 rounded-xl bg-gradient-to-r from-primary to-secondary opacity-75 blur" />
          <div className="relative rounded-xl overflow-hidden aspect-square">
            <Image
              src="/images/image.webp"
              alt="Chayma Farhat - Full-Stack Developer"
              fill
              className="object-cover object-top"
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
          <h2 className="text-3xl md:text-4xl font-bold">My Dual Perspective</h2>
          <div className="space-y-4 text-muted-foreground">
            <p>
              I'm a full-stack developer with a unique advantage: <strong>I understand both how to build applications AND how to make them successful in the market.</strong>
            </p>
            <p>
              With 25+ projects spanning web, mobile, and API development, I've honed my ability to transform complex requirements into elegant, user-friendly solutions. My recent digital marketing certification adds a crucial strategic layer to my technical work.
            </p>
            <p>
              This dual perspective means I approach development with questions like: "Will users actually engage with this feature?" and "How does this design impact business goals?" The result: products that are technically robust <em>and</em> commercially viable.
            </p>
          </div>
          <div className="flex gap-4 mt-4">
            <Button asChild className="rounded-full">
              <Link href="/about">Learn My Story</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/work">See My Work</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const TestimonialCard = ({ testimonial, index }: { testimonial: typeof testimonials[0]; index: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: index * 0.1 }}
    viewport={{ once: true }}
  >
    <Card className="h-full w-full">
      <CardContent className="flex flex-col flex-grow gap-4">
        <div className="flex gap-1">
          <StarRating rating={testimonial.rating} />
        </div>

        <blockquote className="text-muted leading-relaxed">
          "{testimonial.content}"
        </blockquote>

        <div className="bg-primary/10 rounded-lg p-3">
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
);

const CTACard = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay: 0.2 }}
    viewport={{ once: true }}
  >
    <Card className="h-full w-full bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/20">
      <CardContent className="p-6 text-center h-full flex flex-col justify-center">
        <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-primary-foreground text-2xl font-bold mx-auto mb-4">
          ?
        </div>
        <div className="space-y-3 mb-4">
          <h3 className="text-xl font-bold">Your Project Could Be Next!</h3>
          <p className="text-muted text-sm leading-relaxed">
            Get both technical excellence AND strategic thinking in one package. Let's create something amazing together.
          </p>
        </div>

        <Card className="mb-4 bg-background/80">
          <CardContent>
            <p className="text-accent text-sm font-medium mb-2">What Makes My Approach Different:</p>
            <ul className="text-muted text-sm space-y-1 text-left">
              <li>• Technical development + market strategy</li>
              <li>• User-focused design from day one</li>
              <li>• Measurable business impact</li>
            </ul>
          </CardContent>
        </Card>

        <Button asChild className="rounded-full w-full">
          <Link href="/contact">Start Your Project</Link>
        </Button>
      </CardContent>
    </Card>
  </motion.div>
);

const TestimonialsSection = () => (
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
          What clients say about working with a developer who understands both technology AND strategy.
        </p>
      </motion.div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
            index={index}
          />
        ))}
        <CTACard />
      </div>
    </div>
  </section>
);

const ContactSection = () => (
  <section className="py-20 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-50" />
    <div className="container mx-auto px-4 md:px-6 relative z-10">
      <div className="max-w-3xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Ready to Build Something Meaningful?</h2>
          <p className="text-muted">
            Whether you need a complete application built from scratch, strategic improvements to an existing product,
            or a technical partner who understands business goals - I'm here to help. Let's combine technical excellence
            with strategic thinking for exceptional results.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-6">
            <Button asChild size="lg" className="rounded-full">
              <Link href="/contact">Start a Conversation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full">
              <Link href="/work">See Proof of Work</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <ProjectsSection />
      <SkillsSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </div>
  );
}