import { Button } from "@/components/ui/button"
import { ArrowUpRight } from "lucide-react"

export function Projects() {
  const projects = [
    {
      title: "Zaph Touring Webisite",
      description:
        "Built Zaph Tours - a modern and responsive travel and tours website built with React and Material UI. It offers users a seamless experience to explore destinations, view packages, read testimonials, and get in touch.",
      technologies: ["React", "Material UI", "Typescript", "React Router"],
      impact: "Improved page load performance and mobile responsiveness",
      link: "https://mui-zaph-tours.vercel.app/",
    },
    {
      title: "Urban Havens Landing Page",
      description:
        "A simple, aesthetic and responsive landing page for Urban Haven Apartments built with raw HTML and CSS.",
      technologies: ["HTML", "CSS"],
      impact: "Designed a fast-loading, conversion-focused landing page",
      link: "https://urban-haven-landing-page-virid.vercel.app/",
    },
    {
      title: "Study Bay Order & Online Status Monitor",
      description:
        "A custom Chrome extension that monitors auction orders and customer online status on StudyBay in real time. The extension detects dynamic page changes and delivers instant browser notifications, enabling faster responses to new opportunities and active customers.",
      technologies: ["JavaScript", "Chrome Extensions API", "Browser Notifications API", "DOM Manipulation & MutationObserver"],
      impact: "Reduced manual monitoring by enabling real-time auction alerts",
      link: "https://github.com/arman-develops/study-bay-dom-alert",
    },
    {
      title: "Deriv Pip Probability Analyzer",
      description:
        "A probability-based analysis tool designed to assist traders on the Deriv platform by evaluating historical and real-time price movement patterns. The system provides data-driven insights to support informed decision-making, without guaranteeing outcomes.",
      technologies: ["Deriv API", "React", "Docker", "Web Sockets"],
      impact: "Enabled probability-based, data-driven trading insights",
      link: "https://github.com/arman-develops/deriv-pip-analysis-tool",
    },
  ]

  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="section-max-width">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-2">Proof of Competence</p>
          <h2 className="text-4xl font-bold max-w-2xl mx-auto text-balance">Featured projects and achievements</h2>
        </div>

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="bg-background border border-border rounded-lg p-8 hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="grid md:grid-cols-3 gap-8 items-start">
                <div className="md:col-span-2 space-y-4">
                  <div className="flex items-start justify-between">
                    <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                    <Button variant="ghost" size="icon" className="text-primary hover:bg-primary/10">
                      <ArrowUpRight className="w-5 h-5" />
                    </Button>
                  </div>

                  <p className="text-foreground/70 leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 space-y-2">
                  <p className="text-xs text-foreground/50 uppercase font-semibold">Impact</p>
                  <p className="text-xl font-bold text-primary">{project.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
