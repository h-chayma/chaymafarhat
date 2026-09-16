import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ContactItem } from "@/components/contact-item";
import { SocialLink } from "@/components/social-link";
import { contactItems } from "@/constants/contact-items";
import { socialLinks } from "@/constants/social-links";
import { PageWrapper } from "@/components/page-wrapper";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { ContactForm } from "@/components/contact-form";

export default function ContactPage() {
  return <PageWrapper><PageHeader badge="Let&apos;s collaborate" title="Tell me what you&apos;re building." subtitle="Share the challenge, the context, or even the rough idea. I&apos;ll help you find the clearest next step." /><Section className="pt-4"><div className="grid gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:items-start"><div><p className="eyebrow">Project details</p><h2 className="mt-4 text-3xl font-semibold tracking-tight">A good conversation starts with the right context.</h2><p className="mt-4 max-w-lg leading-7 text-muted-foreground">Tell me what you want to make, who it is for, and where you are today. There is no need to have everything figured out.</p><div className="mt-8"><ContactForm /></div></div><div className="flex flex-col gap-5"><Card><CardHeader><CardTitle>Why work with me?</CardTitle></CardHeader><CardContent className="flex flex-col gap-5">{[["Technical + strategic", "Development grounded in user needs and business goals."],["28+ projects delivered", "Experience across web, mobile, APIs, and AI tools."],["Clear communication", "A transparent process with regular, useful updates."]].map(([title, description]) => <div key={title}><h3 className="font-medium text-primary">{title}</h3><p className="mt-1 text-sm leading-6 text-muted-foreground">{description}</p></div>)}</CardContent></Card><Card><CardHeader><CardTitle>Contact information</CardTitle></CardHeader><CardContent className="flex flex-col gap-4">{contactItems.map((item) => <ContactItem key={item.label} {...item} />)}</CardContent></Card><Card><CardHeader><CardTitle>Connect & explore</CardTitle></CardHeader><CardContent><div className="grid grid-cols-3 gap-3">{socialLinks.map((link) => <SocialLink key={link.label} {...link} />)}</div></CardContent></Card></div></div></Section></PageWrapper>;
}
