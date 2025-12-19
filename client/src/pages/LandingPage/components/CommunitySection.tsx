import { Users, MessageCircle, Star, TrendingUp } from "lucide-react"
import { useState, useEffect } from "react"

const stats = [
  {
    icon: Users,
    number: "10,000+",
    label: "Waitlist Members"
  },
  {
    icon: MessageCircle,
    number: "500+",
    label: "Community Discussions"
  },
  {
    icon: Star,
    number: "4.9",
    label: "Beta Rating"
  },
  {
    icon: TrendingUp,
    number: "89%",
    label: "Feel More Confident"
  }
]

const testimonials = [
  {
    name: "Alex Chen",
    age: 22,
    content:
      "Finally, someone gets that I don't want to become a finance bro to understand my money. Twigg makes it all click.",
    avatar: "AC",
  },
  {
    name: "Maya Patel",
    age: 24,
    content:
      "The money personality quiz was spot-on. I never realized why budgeting felt so hard until I understood my spending style.",
    avatar: "MP",
  },
  {
    name: "Jordan Kim",
    age: 23,
    content:
      "I actually started investing because of Twigg's guidance. The fear is gone and I'm building wealth for my future.",
    avatar: "JK",
  },
  {
    name: "Sofia Martinez",
    age: 21,
    content:
      "Twigg showed me how to save without giving up the little things I love. Now I feel in control of my finances.",
    avatar: "SM",
  },
  {
    name: "Ethan Walker",
    age: 25,
    content:
      "I used to think money advice was overwhelming, but Twigg broke it down into simple steps I could actually follow.",
    avatar: "EW",
  },
  {
    name: "Lila Thompson",
    age: 23,
    content:
      "For the first time, I feel confident talking about money with my friends. Twigg made finance feel approachable.",
    avatar: "LT",
  },
];


const CommunitySection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for forward, -1 for backward
  
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => {
        const newIndex = prevIndex + direction;
        
        // If we've reached the end, change direction to go backward
        if (newIndex >= testimonials.length - 1) {
          setDirection(-1);
          return testimonials.length - 1;
        }
        
        // If we've reached the beginning, change direction to go forward
        if (newIndex <= 0) {
          setDirection(1);
          return 0;
        }
        
        return newIndex;
      });
    }, 2000); // Change slide every 4 seconds
    
    return () => clearInterval(interval);
  }, [direction]);
  
  return (
    <section id="community" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Join the <span className="text-coral">movement</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Thousands of Gen Z users are already transforming their relationship with money. 
            Here's what they're saying about Twigg.
          </p>
        </div>

        {/* Stats */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 bg-card border border-border rounded-2xl hover:shadow-card transition-all duration-300 hover:-translate-y-2 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-16 h-16 bg-gradient-hero rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-white" />
              </div>
              <div className="text-3xl font-bold mb-2">{stat.number}</div>
              <div className="text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Testimonials Carousel */}
        <div className="relative overflow-hidden">
          <div 
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          >
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="w-full flex-shrink-0 px-4"
              >
                <div className="p-8 bg-card border border-border rounded-2xl hover:shadow-card transition-all duration-300 hover:-translate-y-1 max-w-lg mx-auto">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 bg-gradient-coral rounded-full flex items-center justify-center text-white font-semibold">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <div className="font-semibold">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">Age {testimonial.age}</div>
                    </div>
                  </div>
                  <p className="text-muted-foreground italic leading-relaxed">
                    "{testimonial.content}"
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-coral' : 'bg-gray-300'
                }`}
                onClick={() => setCurrentIndex(index)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default CommunitySection