import Header from "@/pages/LandingPage/components/Header"
import HeroSection from "@/pages/LandingPage/components/HeroSection"
import ProblemSection from "@/pages/LandingPage/components/ProblemSection"
import FeaturesSection from "@/pages/LandingPage/components/FeaturesSection"
import WhyTwiggSection from "@/pages/LandingPage/components/WhyTwiggSection"
import CommunitySection from "@/pages/LandingPage/components/CommunitySection"
import CtaSection from "@/pages/LandingPage/components/CtaSection"
import Footer from "@/pages/LandingPage/components/Footer"

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroSection />
        <ProblemSection />
        <FeaturesSection /> 
        <WhyTwiggSection />
        <CommunitySection />
        <CtaSection />
        <Footer />
      </main>
      <Footer />
    </div>
  )
}

export default Index