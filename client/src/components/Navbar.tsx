import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const LOGO_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuD7eEyzg71pYgwa9C42ebNKi6EqJb52R_Wygt4MSkht2lpNc7mdZOOllfLsLD5wxXZz7_D4IESrdQ5Ad2HeicO0y9Iw8MDPw55xLmCuwW_EQT-r6oB3_1dz995RXsy11UItbtR5IEZcqc5m-RSzQvYObey-fn-hD3yxWdWsvn0t9qS3V03wDwjIFm4SeUDsKiUqn3g4mdgJ0_tFEH7D2Q3w5FrkL5SPVbs4oUsUhGqSzBbQak0E1sqtug2pDXoJM0cJLpu_PxBrB_s";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: "/", label: "About" },
    { href: "/mission", label: "Mission & Vision" },
    { href: "/join", label: "How to Join" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer group">
            <div className="relative w-12 h-12 overflow-hidden rounded-full mr-3 border-2 border-primary/20 group-hover:border-primary transition-colors">
              <img 
                src={LOGO_URL} 
                alt="Women Leading Change Logo" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg leading-tight text-primary">Women Leading</span>
              <span className="font-display font-bold text-lg leading-tight text-accent">Change</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary relative py-2",
                  isActive(link.href) 
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:rounded-full" 
                    : "text-muted-foreground"
                )}
              >
                {link.label}
              </Link>
            ))}
            
            <Link href="/login">
              <Button 
                variant={isActive("/login") ? "secondary" : "default"}
                className="rounded-full px-6 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                Portal Login
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-primary hover:text-accent transition-colors p-2"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-nav border-t border-primary/10 animate-in slide-in-from-top-5 duration-300">
          <div className="px-4 pt-2 pb-6 space-y-2">
            {links.map((link) => (
              <Link 
                key={link.href} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "block px-3 py-3 rounded-lg text-base font-medium transition-colors",
                  isActive(link.href) 
                    ? "bg-primary/10 text-primary" 
                    : "text-muted-foreground hover:bg-secondary/20 hover:text-primary"
                )}
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-border">
              <Link href="/login" onClick={() => setIsOpen(false)}>
                 <Button className="w-full justify-center rounded-xl py-6 text-base">
                  Portal Login
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
