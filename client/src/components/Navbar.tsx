import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, ChevronDown, BookOpen, Users, LayoutGrid } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logoImage from "@assets/LOGO_BLACK_TEXT_1766267875588.webp";

const ORANGE = "#E87722";

const campaignItems = [
  {
    href: "/campaigns/sen-support",
    label: "SEN Support for Parents",
    description: "Know Your Rights. Empower Your Child.",
    icon: BookOpen,
    active: true,
  },
  {
    href: "/campaigns/mums-connect",
    label: "Mums Connect",
    description: "A Safe Space. Run by Mothers, for Mothers.",
    icon: Users,
    active: true,
  },
];

function CampaignsDropdown({ onClose, pos }: { onClose?: () => void; pos: { left: number; top: number } | null }) {
  const allCampaigns = {
    href: "/campaigns",
    label: "All Campaigns",
    description: "Browse every active campaign.",
    icon: LayoutGrid,
    active: true,
    color: "#457B9D",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: (pos?.top ?? 80) + 8,
        left: pos?.left ?? "50%",
        transform: "translateX(-50%)",
        zIndex: 9999,
      }}
      className="w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden"
    >
      <div className="p-2 space-y-1">
        {campaignItems.map((item, i) => {
          const Icon = item.icon;
          const inner = (
            <div
              className={cn(
                "flex items-start gap-3 px-4 py-3 rounded-xl transition-all duration-150",
                item.active
                  ? "hover:bg-orange-50 cursor-pointer"
                  : "opacity-50 cursor-default"
              )}
            >
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: item.active ? ORANGE : "#D1D5DB" }}
              >
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 leading-snug">{item.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{item.description}</div>
              </div>
            </div>
          );
          return item.active && item.href ? (
            <Link key={i} href={item.href} onClick={onClose}>{inner}</Link>
          ) : (
            <div key={i}>{inner}</div>
          );
        })}

        {/* All Campaigns — bottom, same design */}
        <div className="border-t border-slate-100 pt-1">
          <Link href={allCampaigns.href} onClick={onClose}>
            <div className="flex items-start gap-3 px-4 py-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-all duration-150">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5"
                style={{ background: allCampaigns.color }}
              >
                <LayoutGrid className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900 leading-snug">{allCampaigns.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{allCampaigns.description}</div>
              </div>
            </div>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [campaignsOpen, setCampaignsOpen] = useState(false);
  const [mobileCampaignsOpen, setMobileCampaignsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLAnchorElement>(null);
  // Viewport-space position of the trigger centre — measured on mouseenter before dropdown renders
  const [dropdownPos, setDropdownPos] = useState<{ left: number; top: number } | null>(null);

  const links = [
    { href: "/", label: "About" },
    { href: "/mission", label: "Mission & Vision" },
    { href: "/join", label: "How to Join" },
  ];

  const isActive = (path: string) => location === path;
  const isCampaignsActive = location.startsWith("/campaigns");

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setCampaignsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMouseEnter = () => {
    if (triggerRef.current) {
      const r = triggerRef.current.getBoundingClientRect();
      setDropdownPos({ left: r.left + r.width / 2, top: r.bottom });
    }
    setCampaignsOpen(true);
  };

  return (
    <nav className="fixed top-0 w-full z-50 glass-nav transition-all duration-300" aria-label="Main navigation">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">

          {/* Logo */}
          <Link href="/" className="flex-shrink-0 flex items-center cursor-pointer group">
            <img
              src={logoImage}
              alt="Saathi House Logo"
              className="h-16 w-auto hover:opacity-80 transition-opacity"
            />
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

            {/* Campaigns — hover shows dropdown, click navigates to overview */}
            <div
              className="relative"
              ref={dropdownRef}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={() => setCampaignsOpen(false)}
            >
              <Link
                ref={triggerRef}
                href="/campaigns"
                className={cn(
                  "flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary relative py-2",
                  isCampaignsActive
                    ? "text-primary after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-accent after:rounded-full"
                    : "text-muted-foreground"
                )}
              >
                Campaigns
                <ChevronDown
                  className={cn(
                    "h-3.5 w-3.5 transition-transform duration-200",
                    campaignsOpen ? "rotate-180" : ""
                  )}
                />
              </Link>
              <AnimatePresence>
                {campaignsOpen && (
                  <CampaignsDropdown onClose={() => setCampaignsOpen(false)} pos={dropdownPos} />
                )}
              </AnimatePresence>
            </div>

            <Link href="/login">
              <Button
                className={cn(
                  "rounded-full px-6 shadow-lg shadow-[#d98bb8]/20 hover:shadow-xl hover:shadow-[#d98bb8]/30 transition-all bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white"
                )}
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

            {/* Mobile campaigns accordion */}
            <div>
              <button
                onClick={() => setMobileCampaignsOpen((v) => !v)}
                className={cn(
                  "w-full flex items-center justify-between px-3 py-3 rounded-lg text-base font-medium transition-colors",
                  isCampaignsActive
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-secondary/20 hover:text-primary"
                )}
              >
                Campaigns
                <ChevronDown className={cn("h-4 w-4 transition-transform duration-200", mobileCampaignsOpen ? "rotate-180" : "")} />
              </button>
              {mobileCampaignsOpen && (
                <div className="ml-4 mt-1 space-y-1 border-l-2 pl-3" style={{ borderColor: ORANGE }}>
                  <Link
                    href="/campaigns"
                    onClick={() => { setIsOpen(false); setMobileCampaignsOpen(false); }}
                    className="block px-3 py-2 rounded-lg text-sm text-muted-foreground hover:text-primary hover:bg-secondary/20 transition-colors"
                  >
                    All Campaigns
                  </Link>
                  {campaignItems.map((item, i) =>
                    item.active && item.href ? (
                      <Link
                        key={i}
                        href={item.href}
                        onClick={() => { setIsOpen(false); setMobileCampaignsOpen(false); }}
                        className="block px-3 py-2 rounded-lg text-sm transition-colors hover:bg-orange-50"
                        style={{ color: ORANGE }}
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <div key={i} className="px-3 py-2 text-sm text-slate-400">
                        {item.label}
                      </div>
                    )
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 mt-4 border-t border-border">
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <Button className="w-full justify-center rounded-xl py-6 text-base bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8] hover:from-[#c97ba8] hover:to-[#d793a8] text-white border border-white">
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
