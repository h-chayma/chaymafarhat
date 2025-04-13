import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github } from "lucide-react"

export default function ProjectsPage() {
  const projects = [
    {
      id: 1,
      title: "StyleSync",
      description:
        "An AI-powered design management platform that lets you easily track and manage your data, connecting everything with API.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["design", "management", "utility"],
      link: "https://example.com/stylesync",
      github: "https://github.com/yourusername/stylesync",
      color: "from-pink-200 to-purple-200",
    },
    {
      id: 2,
      title: "Light AI 2.0",
      description:
        "A premium UI/UX creativity tool that helps you create stunning designs with our built-in AI features, including over 50,000+ users and growing.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["design", "ai", "integration"],
      link: "https://example.com/lightai",
      github: "https://github.com/yourusername/lightai",
      color: "from-pink-200 to-orange-200",
    },
    {
      id: 3,
      title: "Type AI",
      description:
        "Seamlessly integrate AI into your workflow with Type AI, a web-based AI text generator that revolutionizes your content creation.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["ai", "text", "generator"],
      link: "https://example.com/typeai",
      github: "https://github.com/yourusername/typeai",
      color: "from-pink-200 to-blue-200",
    },
    {
      id: 4,
      title: "Mango Hook",
      description:
        "Easy tool to manage hooks with our built-in editor, making it simple to create, publish, and share your custom React hooks.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["react", "hooks", "utility"],
      link: "https://example.com/mangohook",
      github: "https://github.com/yourusername/mangohook",
      color: "from-pink-200 to-yellow-200",
    },
    {
      id: 5,
      title: "Portfolio Website",
      description: "My personal portfolio website built with Next.js, Tailwind CSS, and shadcn/ui components.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["portfolio", "nextjs", "tailwind"],
      link: "https://example.com",
      github: "https://github.com/yourusername/portfolio",
      color: "from-pink-200 to-pink-300",
    },
    {
      id: 6,
      title: "E-commerce Dashboard",
      description:
        "A comprehensive dashboard for e-commerce businesses with analytics, inventory management, and order processing.",
      image: "/placeholder.svg?height=400&width=600",
      tags: ["dashboard", "e-commerce", "analytics"],
      link: "https://example.com/dashboard",
      github: "https://github.com/yourusername/dashboard",
      color: "from-pink-200 to-green-200",
    },
  ]

  return (
    <div className="container mx-auto py-12">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">My Projects ✨</h1>
        <p className="text-muted-foreground max-w-[600px]">
          A showcase of my work, side projects, and experiments. Each project represents a unique challenge and learning
          experience.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <Card key={project.id} className="overflow-hidden group border-none shadow-lg">
            <CardContent className="p-0">
              <div className={`relative h-48 w-full bg-gradient-to-r ${project.color}`}>
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover mix-blend-overlay opacity-90 group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                  <h3 className="text-xl font-bold">{project.title}</h3>
                  <div className="flex gap-2">
                    {project.github && (
                      <Link
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github className="h-5 w-5" />
                        <span className="sr-only">GitHub</span>
                      </Link>
                    )}
                    {project.link && (
                      <Link
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <ExternalLink className="h-5 w-5" />
                        <span className="sr-only">Visit</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300"
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">{project.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
