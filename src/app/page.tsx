import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { Section, SectionHeading } from "@/components/section";
import { featuredProjects } from "@/data/projects";
import { skills } from "@/data/skills";
import { testimonials } from "@/data/testimonials";

const strengths = ["Product-minded engineering", "Clear, accessible interfaces", "Reliable delivery"];
const process = [
  ["01", "Understand", "We define the real problem, audience, and outcome before choosing a stack."],
  ["02", "Build", "I turn the direction into a focused, responsive product with clean foundations."],
  ["03", "Refine", "We test the details, remove friction, and ship something you can be proud of."],
];

export default function Home() {
  return (
    <div>
      <section className="border-b border-border pt-36 pb-24 md:pt-48 md:pb-32">
        <div className="container-shell grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <Reveal>
            <Badge variant="outline" className="mb-7">Independent developer · Tunisia</Badge>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] md:text-7xl lg:text-8xl">
              Digital products that feel <span className="text-primary underline decoration-primary/30 underline-offset-8">obvious</span> to use.
            </h1>
          </Reveal>
          <Reveal delay={0.12} className="max-w-md lg:justify-self-end">
            <p className="text-lg leading-8 text-muted-foreground">
              I help ambitious teams turn complex ideas into clear, dependable web and mobile experiences.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg"><Link href="/work">See selected work <ArrowUpRight data-icon="inline-end" /></Link></Button>
              <Button asChild size="lg" variant="outline"><Link href="/contact">Start a conversation</Link></Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Section className="border-b border-border py-8 md:py-10">
        <div className="grid gap-4 md:grid-cols-3">
          {strengths.map((strength) => <div key={strength} className="flex items-center gap-3 text-sm text-muted-foreground"><Check className="size-4 text-primary" />{strength}</div>)}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Selected work" title="A few things I’ve helped bring to life." description="From education and culture to operational tools, each project starts with a real need and ends with a useful product." />
        <div className="mt-14 grid gap-16">{featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}</div>
        <div className="mt-14"><Button asChild variant="outline"><Link href="/work">View all projects <ArrowUpRight data-icon="inline-end" /></Link></Button></div>
      </Section>

      <Section className="border-y border-border bg-card/30">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading eyebrow="How I work" title="Good work is thoughtful before it is technical." description="The best outcomes come from a shared understanding of the problem, an honest process, and care for the last ten percent." />
          <div className="grid gap-0 border-t border-border">{process.map(([number, title, description]) => <div key={number} className="grid gap-4 border-b border-border py-7 sm:grid-cols-[70px_150px_1fr]"><span className="font-mono text-sm text-primary">{number}</span><h3 className="font-medium">{title}</h3><p className="text-sm leading-7 text-muted-foreground">{description}</p></div>)}</div>
        </div>
      </Section>

      <Section>
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal className="relative aspect-square max-w-md overflow-hidden rounded-2xl bg-muted"><Image src="/images/image.webp" alt="Chayma Farhat, full-stack developer" fill className="object-cover object-top" /></Reveal>
          <Reveal delay={0.1}><p className="eyebrow">A little context</p><h2 className="mt-4 max-w-xl text-3xl font-semibold tracking-tight md:text-5xl">I care about the space where engineering meets judgment.</h2><p className="mt-6 max-w-xl leading-8 text-muted-foreground">My background in development and digital marketing helps me think beyond the feature list. I care about what gets built, why it matters, and how the finished experience makes people feel.</p><Button asChild className="mt-8" variant="outline"><Link href="/about">More about me <ArrowUpRight data-icon="inline-end" /></Link></Button></Reveal>
        </div>
      </Section>

      <Section className="border-y border-border bg-card/30">
        <SectionHeading eyebrow="Capabilities" title="A practical toolkit, chosen for the problem." description="I work across the stack, keeping the technology quiet so the product can do the talking." />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["frontend", "backend", "programming", "data"].map((category) => (
            <div key={category} className="rounded-xl border border-border bg-background p-5">
              <h3 className="capitalize font-medium">{category === "data" ? "Data & databases" : category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {skills.filter((skill) => skill.category === category).map((skill) => <Badge key={skill.name} variant="secondary">{skill.name}</Badge>)}
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Client perspective" title="Good work should make the next conversation easier." description="A few words from people I have built with." />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {testimonials.map((testimonial, index) => (
            <figure key={testimonial.id} className="group flex min-h-56 flex-col justify-between rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/40 md:p-8">
              <div><span className="font-serif text-4xl leading-none text-primary/70">“</span><blockquote className="mt-2 text-lg leading-8 tracking-tight">{testimonial.content}</blockquote></div>
              <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-border pt-4 text-sm"><div><p className="font-medium text-foreground">{testimonial.name}</p><p className="mt-1 text-muted-foreground">{testimonial.project}</p></div><span className="shrink-0 font-mono text-xs text-primary">{String(testimonial.rating).padStart(2, "0")}/05</span></figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section className="border-t border-border">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end"><div><p className="eyebrow">Let’s make something useful</p><h2 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight md:text-6xl">Have a product in mind?</h2></div><Button asChild size="lg"><Link href="/contact">Tell me about it <ArrowUpRight data-icon="inline-end" /></Link></Button></div>
      </Section>
    </div>
  );
}

export function SkillsPreview() { return <div>{skills.map((skill) => skill.name).join(" · ")}</div>; }

// Homepage content is intentionally server-rendered; only project details and reveal-on-scroll behavior hydrate.
