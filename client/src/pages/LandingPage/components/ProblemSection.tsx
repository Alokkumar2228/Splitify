import { AlertCircle, CreditCard, TrendingDown, FileX } from "lucide-react"

const problems = [
  {
    icon: CreditCard,
    title: "Budgeting is confusing",
    description: "Complex spreadsheets and boring apps make tracking money feel like homework."
  },
  {
    icon: TrendingDown,
    title: "Investing feels scary",
    description: "Stock market jargon and fear of losing money keep you from growing your wealth."
  },
  {
    icon: FileX,
    title: "Taxes are overwhelming",
    description: "Forms, deadlines, and deductions—tax season feels impossible to navigate."
  },
  {
    icon: AlertCircle,
    title: "No financial guidance",
    description: "You're making money decisions blind without personalized advice for your situation."
  }
]

const ProblemSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Money stress is <span className="text-coral">real</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We get it. Personal finance feels overwhelming when you're just starting out. 
            You're not alone in feeling confused about money management.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {problems.map((problem, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-card border border-border hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 bg-gradient-subtle rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <problem.icon className="w-7 h-7 text-coral" />
              </div>
              <h3 className="text-xl font-semibold mb-4">{problem.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{problem.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProblemSection