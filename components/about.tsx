export function About() {
  return (
    <section id="about" className="section-padding bg-card/30">
      <div className="section-max-width">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div>
              <p className="text-primary font-semibold mb-2">About Me</p>
              <h2 className="text-4xl font-bold">Expertise across the full stack</h2>
            </div>

            <p className="text-foreground/70 leading-relaxed">
              I'm a software engineer with deep expertise in building secure, scalable systems. With a focus on
              cybersecurity best practices, I design and implement solutions that protect data while delivering
              exceptional performance.
            </p>

            <p className="text-foreground/70 leading-relaxed">
              My experience spans from frontend interfaces to backend infrastructure, DevOps pipelines, and cloud
              architecture. I believe that security should be built in from the ground up, not added as an afterthought.
            </p>

            <p className="text-foreground/70 leading-relaxed">
              When I'm not coding, you'll find me exploring the latest security vulnerabilities, contributing to
              open-source projects, or sharing knowledge about secure development practices.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-background border border-border rounded-lg p-6 space-y-3">
              <h3 className="font-semibold text-primary">Core Focus Areas</h3>
              <ul className="space-y-2 text-foreground/70">
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Secure system design and architecture</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Backend API development and optimization</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Cloud infrastructure and DevOps</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Frontend applications with React & Next.js</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary mt-1">→</span>
                  <span>Database design and optimization</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
