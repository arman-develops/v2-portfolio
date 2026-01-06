export function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue.js"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Python", "Go", "PostgreSQL", "MongoDB", "Redis"],
    },
    {
      title: "DevOps & Infrastructure",
      skills: ["Kubernetes", "Docker", "CI/CD", "AWS", "GCP", "Terraform"],
    },
    {
      title: "Cybersecurity",
      skills: ["Secure coding", "OWASP", "Authentication", "Encryption", "Penetration testing"],
    },
  ]

  return (
    <section id="skills" className="section-padding">
      <div className="section-max-width">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold mb-2">Skills & Expertise</p>
          <h2 className="text-4xl font-bold max-w-2xl mx-auto text-balance">Tools and technologies I work with</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary/50 transition-colors"
            >
              <h3 className="text-xl font-semibold text-foreground mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
