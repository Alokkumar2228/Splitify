import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Brain, Target, FileText, Gamepad2, ArrowRight } from "lucide-react"
import featuresImage from "@/assets/features-icons.jpg"

const features = [
  {
    icon: Brain,
    title: "Personalized Money Insights",
    description: "AI-powered analysis of your spending patterns with actionable recommendations tailored to your lifestyle.",
    details: "Get smart alerts when you're overspending, discover hidden subscription costs, and receive personalized tips to optimize your money habits."
  },
  {
    icon: Target,
    title: "Smart Investing Nudges", 
    description: "Gentle guidance to start investing with confidence, even if you've never bought a stock before.",
    details: "Learn investing basics through interactive lessons, get personalized portfolio suggestions, and start with as little as $1."
  },
  {
    icon: FileText,
    title: "Tax & Insurance Explainers",
    description: "Complex financial topics broken down into simple, digestible content that actually makes sense.",
    details: "Step-by-step tax preparation guides, insurance comparison tools, and clear explanations of financial jargon."
  },
  {
    icon: Gamepad2,
    title: "Money Personality Quiz",
    description: "Discover your unique money personality and get customized advice based on your financial behavior.",
    details: "Take our fun quiz to understand your spending triggers, saving style, and investment comfort level for personalized recommendations."
  }
]

const FeaturesSection = () => {
  const [selectedFeature, setSelectedFeature] = useState(0)

  return (
    <section id="features" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Finance that <span className="bg-gradient-hero bg-clip-text text-transparent">gets you</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're building tools that speak your language and adapt to your lifestyle. 
            No more one-size-fits-all financial advice.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 ${
                  selectedFeature === index
                    ? 'bg-card border-2 border-primary shadow-soft'
                    : 'bg-card/50 border border-border hover:bg-card hover:shadow-card'
                }`}
                onClick={() => setSelectedFeature(index)}
              >
                <div className="flex items-start gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                    selectedFeature === index 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-secondary text-secondary-foreground'
                  }`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                    <p className="text-muted-foreground mb-4">{feature.description}</p>
                    {selectedFeature === index && (
                      <div className="animate-fade-in">
                        <p className="text-sm text-muted-foreground mb-4">{feature.details}</p>
                        <Button variant="subtle" size="sm" className="group">
                          Learn More
                          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative animate-scale-in">
            <div className="relative z-10">
              <img
                src={featuresImage}
                alt="Financial features illustration"
                className="w-full max-w-md mx-auto rounded-3xl shadow-soft"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 w-full h-full bg-gradient-coral rounded-3xl opacity-20 -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection