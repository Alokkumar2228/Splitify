import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ArrowRight, Mail } from "lucide-react"
import { useState } from "react"

const CtaSection = () => {
  const [email, setEmail] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle waitlist signup
    console.log("Waitlist signup:", email)
    setEmail("")
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center">
          <div className="animate-fade-in">
            <h2 className="text-5xl lg:text-6xl font-bold mb-8 leading-tight">
              Money,
              <br />
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Made Simple.
              </span>
            </h2>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
              Stop letting money stress control your life. Join the waitlist and be among the first 
              to experience financial clarity designed for your generation.
            </p>
          </div>

          <div className="bg-gradient-subtle rounded-3xl p-12 mb-12 animate-scale-in">
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10 h-12 rounded-xl border-2 focus:border-primary"
                  required
                />
              </div>
              <Button variant="hero" size="xl" type="submit" className="group">
                Join Waitlist
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
            <p className="text-sm text-muted-foreground mt-4">
              No spam, ever. Just updates on our launch and exclusive early access.
            </p>
          </div>

          <div className="grid sm:grid-cols-3 gap-8 text-center">
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <div className="text-3xl font-bold text-primary mb-2">Free</div>
              <div className="text-muted-foreground">Always will be</div>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl font-bold text-coral mb-2">2024</div>
              <div className="text-muted-foreground">Launch year</div>
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <div className="text-3xl font-bold text-primary mb-2">Simple</div>
              <div className="text-muted-foreground">By design</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default CtaSection