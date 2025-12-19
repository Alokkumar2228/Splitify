import React, { useState, useEffect, useMemo } from 'react';
import { Button } from "@/components/ui/button"
import { ArrowRight, TrendingUp, DollarSign, PiggyBank } from 'lucide-react';

const HeroSection = () => {
  const [displayText, setDisplayText] = useState("Twigg ")
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [showCursor, setShowCursor] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)
  
  
  const phrases = useMemo(() => [
    { static: "Twigg ", animated: "Money, made simple" },
  ], [])
  
  const typingSpeed = 100
  const deletingSpeed = 100
  const pauseBeforeDeleting = 2000
  const shortPauseBeforeDeleting = 100000 
  
  
  useEffect(() => {
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev)
    }, 500)
    
    return () => clearInterval(cursorInterval)
  }, [])
  
 
  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex]
    
    const handleTyping = () => {
      if (!isDeleting && currentCharIndex < currentPhrase.animated.length) {
       
        setDisplayText(currentPhrase.static + currentPhrase.animated.slice(0, currentCharIndex + 1))
        setCurrentCharIndex(prev => prev + 1)
      } else if (!isDeleting && currentCharIndex === currentPhrase.animated.length) {
       
        if (currentPhraseIndex === 1) {
         
          setIsDeleting(false)
          setCurrentPhraseIndex(2) 
          setCurrentCharIndex(0)
          setDisplayText("Twigg make finance ")
          return
        } else if (currentPhraseIndex === 4) {
          
          setTimeout(() => {
            setIsDeleting(true)
          }, shortPauseBeforeDeleting)
        } else {
          
          setTimeout(() => {
            setIsDeleting(true)
          }, pauseBeforeDeleting)
        }
        return
      } else if (isDeleting && currentCharIndex > 0) {
        
        setDisplayText(currentPhrase.static + currentPhrase.animated.slice(0, currentCharIndex - 1))
        setCurrentCharIndex(prev => prev - 1)
      } else if (isDeleting && currentCharIndex === 0) {
        
        setIsDeleting(false)
        let nextIndex = (currentPhraseIndex + 1) % phrases.length
        
       
        if (currentPhraseIndex === phrases.length - 1) {
          nextIndex = 0 
          setDisplayText("Twigg ")
        } else {
          setDisplayText(phrases[nextIndex].static)
        }
        
        setCurrentPhraseIndex(nextIndex)
        setCurrentCharIndex(0)
        return
      }
    }
    
    const delay = isDeleting ? deletingSpeed : typingSpeed
    const timeoutId = setTimeout(handleTyping, delay)
    
    return () => clearTimeout(timeoutId)
  }, [currentCharIndex, currentPhraseIndex, isDeleting, phrases, typingSpeed, deletingSpeed, pauseBeforeDeleting, shortPauseBeforeDeleting])

  
  const renderText = () => {
    const twiggPart = "Twigg"
    const remainingText = displayText.slice(5) 
    
    return (
      <>
        <span className="text-black " style={{marginBottom : "3px"}}>{twiggPart}</span><br/>
        <span style={{ color: 'hsl(var(--primary))' }}>{remainingText}</span>
      </>
    )
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-secondary">
    
      <div className="absolute inset-0 pointer-events-none">
        <TrendingUp className="absolute top-1/4 left-1/4 w-8 h-8 text-primary-light opacity-30 animate-float" />
        <DollarSign className="absolute top-1/3 right-1/4 w-6 h-6 text-coral-light opacity-40 animate-float-delayed" />
        <PiggyBank className="absolute bottom-1/3 left-1/3 w-10 h-10 text-primary opacity-20 animate-float" />
      </div>
             
      <div className="container mx-auto px-6 pt-20 pb-16">
        <div className="flex items-center justify-center">
          <div className="text-center animate-fade-in max-w-4xl">
            <h1 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight  mt-4 "  >
              {renderText()}
              <span 
                className={`inline-block w-1 h-5 lg:h-14  bg-black ml-1 ${showCursor ? 'opacity-100' : 'opacity-0'} transition-opacity duration-150`}
              ></span>
            </h1>
                         
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              The Gen Z personal finance platform that takes the stress out of money. 
              Get personalized insights, smart investing nudges, and financial clarity—all in one place.
            </p>
                         
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="xl" className="group">
                Join the Waitlist
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button variant="subtle" size="xl">
                Watch Demo
              </Button>
            </div>
                         
            <div className="flex items-center justify-center gap-8 mt-12 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span>No hidden fees</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-coral rounded-full"></div>
                <span>Built for Gen Z</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-primary-glow rounded-full"></div>
                <span>Coming Soon</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection