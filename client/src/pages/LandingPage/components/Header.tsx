import { Button } from "@/components/ui/button";
import Form from "@/components/Form";
import { useState } from "react";

const Header = () => {
  const [isSignIn, setIsSignIn] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="/Logo.png"
                alt="Twigg Logo"
                className="h-8 w-auto"
                onError={(e) => {
                  console.error('Logo failed to load from public folder');
                  e.currentTarget.style.display = 'none';
                }}
              />
            </div>

            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </a>
              <a
                href="#about"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </a>
              <a
                href="#community"
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                Community
              </a>
            </nav>

            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                className="hidden md:inline-flex"
                onClick={() => setIsSignIn(true)}
              >
                Sign In
              </Button>
              <Button variant="hero" size="lg">
                Join Waitlist
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Modal Overlay */}
      {isSignIn && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm"
          onClick={() => setIsSignIn(false)}
        >
          <div
            className="relative max-w-md w-full mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <Form isOpen={isSignIn} onClose={() => setIsSignIn(false)} />
          </div>
        </div>
      )}
    </>
  );
};

export default Header;