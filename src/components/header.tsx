import { Button } from '@/components/ui/button'

export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-6 py-4">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" className="inline-flex items-center shrink-0 py-1">
            <img
              src="/thndr_logo.png"
              alt="Thndr logo"
              width={120}
              height={32}
              className="h-8 w-auto max-w-[min(120px,40vw)] object-contain object-left"
            />
          </a>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-medium text-foreground hover:text-muted-foreground transition-colors">
              Home
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Product
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Solution
            </a>
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Resources
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-4">
            <a href="#" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
              Login
            </a>
            <Button variant="ghost" className="text-sm font-medium text-muted-foreground hover:text-foreground">
              Sign Up
            </Button>
          </div>
        </nav>
      </div>
    </header>
  )
}
