import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { experiences } from "@/data/experiences";
import { skills } from "@/data/skills";
import { PageWrapper } from "@/components/page-wrapper";
import { PageHeader } from "@/components/page-header";
import { Section, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";

const principles = [
  ["01", "Make it clear", "I remove friction from complex ideas and make the important path easy to understand."],
  ["02", "Build it well", "Clean architecture, thoughtful interfaces, and performance are part of the work—not polish added later."],
  ["03", "Stay close", "Clear communication keeps decisions moving and gives every project a better chance to succeed."],
];

export default function AboutPage() {
  return (
    <PageWrapper>
      <PageHeader badge="About me" title="A developer with a product mindset." subtitle="I build dependable digital products for people and teams who care about doing the work properly." />

      <Section className="pt-4">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <Reveal className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image src="/images/image.webp" alt="Chayma Farhat, full-stack developer" fill className="object-cover object-top" priority />
          </Reveal>
          <Reveal delay={0.1}>
            <p className="eyebrow">The short version</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">I turn ambitious ideas into useful, considered products.</h2>
            <div className="mt-6 flex flex-col gap-4 leading-8 text-muted-foreground">
              <p>I&apos;m a full-stack developer with a background in digital marketing. That combination shapes how I work: I care about the code, but I also care about whether the result is understood, trusted, and used.</p>
              <p>Across web, mobile, and API projects, I help teams move from a rough idea to a focused experience with solid foundations and a clear reason to exist.</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3"><Button asChild><Link href="/work">See my work <ArrowUpRight data-icon="inline-end" /></Link></Button><Button variant="outline" disabled><RefreshCw data-icon="inline-start" className="animate-spin" />Resume updating</Button></div>
          </Reveal>
        </div>
      </Section>

      <Section className="border-y border-border bg-card/30">
        <SectionHeading eyebrow="How I think" title="Good work is a series of useful decisions." description="The tools change from project to project. The principles stay steady." />
        <div className="mt-12 grid gap-0 border-t border-border md:grid-cols-3 md:divide-x md:divide-border">{principles.map(([number, title, description]) => <div key={number} className="border-b border-border py-7 md:border-b-0 md:px-7 first:md:pl-0 last:md:pr-0"><span className="font-mono text-sm text-primary">{number}</span><h3 className="mt-5 font-medium">{title}</h3><p className="mt-3 text-sm leading-7 text-muted-foreground">{description}</p></div>)}</div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Experience" title="A path shaped by real projects." description="Every role added a different lens to the way I build." />
        <div className="mt-12 flex flex-col gap-4">{experiences.map((experience) => <Card key={`${experience.company}-${experience.period}`} className="bg-card"><CardContent className="grid gap-5 p-6 md:grid-cols-[180px_1fr] md:items-start"><div><p className="font-medium text-primary">{experience.role}</p><p className="mt-1 text-sm text-muted-foreground">{experience.period}</p></div><div><h3 className="font-medium">{experience.company}</h3><p className="mt-2 leading-7 text-muted-foreground">{experience.description}</p></div></CardContent></Card>)}</div>
      </Section>

      <Section className="border-y border-border bg-card/30">
        <SectionHeading eyebrow="Toolkit" title="Technology should support the idea." description="A practical set of tools I use to solve the problem in front of me." />
        <div className="mt-10 flex flex-wrap gap-2">{skills.map((skill) => <Badge key={skill.name} variant="secondary" className="px-3 py-1.5">{skill.name}</Badge>)}</div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Education" title="Learning never really stops." />
        <div className="mt-10 grid gap-5 md:grid-cols-2"><Card><CardHeader><CardTitle>Bachelor of Science in Applied Information Technology</CardTitle><CardDescription>University of Technology · 2021–2024</CardDescription></CardHeader><CardContent className="leading-7 text-muted-foreground">Software engineering, web development, and system architecture grounded in real-world projects.</CardContent></Card><Card><CardHeader><CardTitle>Digital Marketing Certification</CardTitle><CardDescription>Nouvel Essor Jemmel · 2025 · 1st place</CardDescription></CardHeader><CardContent className="leading-7 text-muted-foreground">A practical foundation in content, audience behavior, and engagement that continues to inform my product decisions.</CardContent></Card></div>
      </Section>
    </PageWrapper>
  );
}
