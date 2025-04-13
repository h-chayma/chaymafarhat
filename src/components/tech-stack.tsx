import { Badge } from "@/components/ui/badge"

export default function TechStack() {
  const techStack = {
    frontend: [
      { name: "React", icon: "⚛️" },
      { name: "Next.js", icon: "▲" },
      { name: "TypeScript", icon: "TS" },
      { name: "Tailwind", icon: "🌊" },
    ],
    backend: [
      { name: "Node.js", icon: "🟢" },
      { name: "Prisma", icon: "◆" },
      { name: "PostgreSQL", icon: "🐘" },
    ],
    tools: [
      { name: "Vercel", icon: "▲" },
      { name: "GitHub", icon: "🐙" },
      { name: "Figma", icon: "🎨" },
    ],
  }

  return (
    <div className="grid gap-6">
      <div>
        <h3 className="text-lg font-medium mb-3">Frontend</h3>
        <div className="flex flex-wrap gap-2">
          {techStack.frontend.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-3 py-1 bg-pink-50 dark:bg-pink-950/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800"
            >
              <span className="mr-1">{tech.icon}</span> {tech.name}
            </Badge>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-medium mb-3">Backend</h3>
        <div className="flex flex-wrap gap-2">
          {techStack.backend.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-3 py-1 bg-pink-50 dark:bg-pink-950/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800"
            >
              <span className="mr-1">{tech.icon}</span> {tech.name}
            </Badge>
          ))}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-medium mb-3">Tools</h3>
        <div className="flex flex-wrap gap-2">
          {techStack.tools.map((tech, index) => (
            <Badge
              key={index}
              variant="outline"
              className="px-3 py-1 bg-pink-50 dark:bg-pink-950/20 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800"
            >
              <span className="mr-1">{tech.icon}</span> {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </div>
  )
}
