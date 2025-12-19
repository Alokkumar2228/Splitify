import { Shield, Users, Zap, Heart } from "lucide-react"

const benefits = [
  {
    icon: Shield,
    title: "Built with Trust",
    description: "Bank-level security with transparent practices. Your data stays private, always."
  },
  {
    icon: Users,
    title: "Made for Gen Z",
    description: "Designed by young people, for young people. We understand your unique financial challenges."
  },
  {
    icon: Zap,
    title: "Actually Simple",
    description: "No financial jargon or complicated interfaces. Just clear, actionable guidance."
  },
  {
    icon: Heart,
    title: "Genuinely Helpful",
    description: "We're not here to sell you products. We're here to help you build financial confidence."
  }
]

const WhyTwiggSection = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Why choose <span className="text-primary">Twigg?</span>
            </h2>
            <p className="text-xl text-muted-foreground">
              We're not just another fintech company. We're your financial best friend, 
              here to make money management feel less scary and more empowering.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex gap-6 p-8 rounded-2xl bg-card border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-1 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="w-16 h-16 bg-gradient-subtle rounded-2xl flex items-center justify-center flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-3">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center bg-gradient-subtle rounded-3xl p-12 animate-fade-in">
            <h3 className="text-2xl font-bold mb-4">
              Ready to take control of your financial future?
            </h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of Gen Z users who are already on their way to financial confidence. 
              Be the first to know when we launch.
            </p>
            <div className="flex items-center justify-center gap-4 text-sm text-muted-foreground">
              <span>✨ Early access perks</span>
              <span>•</span>
              <span>📱 Mobile-first design</span>
              <span>•</span>
              <span>🚀 Launch in 2024</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default WhyTwiggSection