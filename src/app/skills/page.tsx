import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function SkillsPage() {
  const skills = {
    frontend: [
      { name: "React", icon: "⚛️", level: 95 },
      { name: "Next.js", icon: "▲", level: 90 },
      { name: "TypeScript", icon: "TS", level: 85 },
      { name: "Tailwind CSS", icon: "🌊", level: 90 },
      { name: "Vue.js", icon: "🟢", level: 75 },
      { name: "Svelte", icon: "🔥", level: 70 },
      { name: "JavaScript", icon: "JS", level: 95 },
      { name: "HTML/CSS", icon: "🎨", level: 95 },
    ],
    backend: [
      { name: "Node.js", icon: "🟢", level: 90 },
      { name: "Express", icon: "🚂", level: 85 },
      { name: "Prisma", icon: "◆", level: 80 },
      { name: "PostgreSQL", icon: "🐘", level: 75 },
      { name: "MongoDB", icon: "🍃", level: 80 },
      { name: "Firebase", icon: "🔥", level: 85 },
      { name: "GraphQL", icon: "◯", level: 70 },
      { name: "REST API", icon: "🔄", level: 90 },
    ],
    mobile: [
      { name: "React Native", icon: "📱", level: 80 },
      { name: "Expo", icon: "🔮", level: 75 },
    ],
    tools: [
      { name: "Git", icon: "🔄", level: 90 },
      { name: "GitHub", icon: "🐙", level: 90 },
      { name: "VS Code", icon: "📝", level: 95 },
      { name: "Figma", icon: "🎨", level: 85 },
      { name: "Docker", icon: "🐳", level: 70 },
      { name: "Vercel", icon: "▲", level: 90 },
      { name: "AWS", icon: "☁️", level: 65 },
    ],
    languages: [
      { name: "JavaScript", icon: "JS", level: 95 },
      { name: "TypeScript", icon: "TS", level: 85 },
      { name: "Python", icon: "🐍", level: 70 },
      { name: "Java", icon: "☕", level: 60 },
      { name: "C#", icon: "C#", level: 65 },
    ],
  }

  return (
    <div className="container mx-auto py-12">
      <div className="flex flex-col items-center text-center space-y-4 mb-12">
        <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl">My Skills 🚀</h1>
        <p className="text-muted-foreground max-w-[600px]">
          A comprehensive overview of my technical skills and proficiency levels across various technologies and tools.
        </p>
      </div>

      <div className="grid gap-8">
        <Card className="border-pink-200 dark:border-pink-800/30">
          <CardHeader>
            <CardTitle>Frontend</CardTitle>
            <CardDescription>Technologies and frameworks I use to build beautiful user interfaces</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {skills.frontend.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-pink-100 dark:bg-pink-950/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-pink-200 dark:border-pink-800/30">
          <CardHeader>
            <CardTitle>Backend</CardTitle>
            <CardDescription>Server-side technologies and databases I work with</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {skills.backend.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-pink-100 dark:bg-pink-950/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-8 md:grid-cols-2">
          <Card className="border-pink-200 dark:border-pink-800/30">
            <CardHeader>
              <CardTitle>Mobile Development</CardTitle>
              <CardDescription>Technologies I use for mobile app development</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {skills.mobile.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{skill.icon}</span>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-pink-100 dark:bg-pink-950/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-pink-200 dark:border-pink-800/30">
            <CardHeader>
              <CardTitle>Tools & Platforms</CardTitle>
              <CardDescription>Development tools and platforms I'm proficient with</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4">
                {skills.tools.map((skill, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-lg">{skill.icon}</span>
                        <span className="font-medium">{skill.name}</span>
                      </div>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-pink-100 dark:bg-pink-950/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-pink-200 dark:border-pink-800/30">
          <CardHeader>
            <CardTitle>Programming Languages</CardTitle>
            <CardDescription>Languages I'm proficient in</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {skills.languages.map((skill, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{skill.icon}</span>
                      <span className="font-medium">{skill.name}</span>
                    </div>
                    <span className="text-sm text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="h-2 w-full bg-pink-100 dark:bg-pink-950/30 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-pink-400 to-pink-600 rounded-full"
                      style={{ width: `${skill.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
