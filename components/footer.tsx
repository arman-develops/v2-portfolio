export function Footer() {
  return (
    <footer className="bg-card border-t border-border py-12">
      <div className="section-max-width px-4 md:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-foreground/60 text-sm">{'\u00a9'} 2026 Software Engineer. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-foreground/60 hover:text-primary text-sm transition-colors">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}