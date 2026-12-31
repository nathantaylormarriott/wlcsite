import { Link, useLocation } from "wouter";
import { Menu, X, ArrowRight, ChevronDown, LayoutGrid, GraduationCap } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { UserStar } from "@/components/icons/UserStar";
import logoImage from "@assets/LOGO_BLACK_TEXT_1766267875588.webp";

const ORANGE = "#E87722";
const DROPDOWN_WIDTH = 320; // must match the panel's w-80

const campaignItems = [
  {
    href: "/campaigns/sen-support",
    label: "SEN Support for Parents",
    description: "Know Your Rights. Empower Your Child.",
    icon: GraduationCap,
    active: true,
  },
  {
    href: "/campaigns/mums-connect",
    label: "Mums Connect",
    description: "Run by Mothers, for Mothers.",
    icon: UserStar,
    active: true,
  },
];

function CampaignsDropdown({
  onClose,
  anchorRect,
  panelRef,
  onMouseEnter,
  onMouseLeave,
}: {
  onClose?: () => void;
  anchorRect: { top: number; left: number; width: number };
  panelRef?: React.Ref<HTMLDivElement>;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  const allCampaigns = {
    href: "/campaigns",
    label: "All Campaigns",
    description: "Browse every active campaign.",
  };

  return createPortal(
    <motion.div
      ref={panelRef}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      initial={{ opacity: 0, y: -6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -6 }}
      transition={{ duration: 0.15, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: anchorRect.top,
        left: anchorRect.left,
        width: DROPDOWN_WIDTH,
      }}
      className="bg-white rounded-2xl shadow-2xl border border-slate-100 overflow-hidden z-50"
    >
      <div className="flex flex-col gap-2 p-2">
        {campaignItems.map((item, i) => {
          const Icon = item.icon;
          const inner = (
            <div
              className={cn(
                "flex items-center gap-3 px-4 py-4 rounded-xl transition-all duration-150 bg-gradient-to-r from-[#d98bb8] to-[#e7a3b8]",
                item.active
                  ? "hover:from-[#c97ba8] hover:to-[#d793a8] cursor-pointer"
                  : "opacity-50 cursor-default"
              )}
            >
              <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/15">
                <Icon className="h-4 w-4 text-white" />
              </div>
              <div>
                <div className="text-sm font-medium text-white leading-snug">{item.label}</div>
                <div className="text-xs text-white/80 font-light mt-1">{item.description}</div>
              </div>
            </div>
          );
          return item.active && item.href ? (
            <Link key={i} href={item.href} onClick={onClose}>{inner}</Link>
          ) : (
            <div key={i}>{inner}</div>
          );
        })}

        {/* All Campaigns — bottom, keeps its icon */}
        <Link href={allCampaigns.href} onClick={onClose}>
          <div
            className="flex items-center gap-3 px-4 py-4 rounded-xl cursor-pointer transition-all duration-150"
            style={{ background: "#457B9D" }}
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-white/15">
              <LayoutGrid className="h-4 w-4 text-white" />
            </div>
            <div>
              <div className="text-sm font-medium text-white leading-snug">{allCampaigns.label}</div>
              <div className="text-xs text-white/80 font-light mt-1">{allCampaigns.description}</div>
            </div>
          </div>
        </Link>
      </div>
    </motion.div>,
    document.body
  );
}

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [campaignsOpen, setCampaignsOpen] = useState(false);
  const [mobileCampaignsOpen, setMobileCampaignsOpen] = useState(false);
  const [anchorRect, setAnchorRect] = useState<{ top: number; left: number; width: number } | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout>>();

  const openCampaignsDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    if (dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      // Center the panel under the trigger, computed as a plain pixel value
      // (not a CSS transform) because Framer Motion's animate={{ y }} owns
      // the element's `transform` property and silently overrides any
      // transform we set via inline style — that was the root cause of the
      // dropdown drifting toward "Portal Login" instead of "Campaigns".
      const idealLeft = rect.left + rect.width / 2 - DROPDOWN_WIDTH / 2;
      const margin = 12;
      const maxLeft = window.innerWidth - DROPDOWN_WIDTH - margin;
      const left = Math.min(Math.max(idealLeft, margin), Math.max(maxLeft, margin));
      setAnchorRect({ top: rect.bottom + 8, left, width: rect.width });
    }
    setCampaignsOpen(true);
  };

  const scheduleCloseCampaignsDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => setCampaignsOpen(false), 150);
  };

  const links = [
    { href: "/", label: "About" },
    { href: "/mission", label: "Mission & Vision" },
    { href: "/join", label: "How to Join" },
  ];

  const isActive = (path: string) => location === path;
  const isCampaignsActive = location.startsWith("/campaigns");

  // Close dropdown on outside click (panel is portaled, so check both trigger and panel)
  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      const insideTrigger = dropdownRef.current?.contains(target);
      const insidePanel = panelRef.current?.contains(target);
      if (!insideTrigger && !insidePanel) {
        setCampaignsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
              className="relative inline-flex"
              ref={dropdownRef}
              onMouseEnter={openCampaignsDropdown}
              onMouseLeave={scheduleCloseCampaignsDropdown}
            >
              <Link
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
                {campaignsOpen && anchorRect && (
                  <CampaignsDropdown
                    onClose={() => setCampaignsOpen(false)}
                    anchorRect={anchorRect}
                    panelRef={panelRef}
                    onMouseEnter={openCampaignsDropdown}
                    onMouseLeave={scheduleCloseCampaignsDropdown}
                  />
                )}
              </AnimatePresence>
            </div>

            <Link href="/register-interest">
              <Button
                className="rounded-full px-5 shadow-md bg-[#457B9D] hover:bg-[#3a6a89] text-white border border-white/20"
                data-testid="nav-register-interest"
              >
                Register your interest
              </Button>
            </Link>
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

            <div className="pt-4 mt-4 border-t border-border space-y-3">
              <Link href="/register-interest" onClick={() => setIsOpen(false)}>
                <Button className="w-full justify-center rounded-xl py-6 text-base bg-[#457B9D] hover:bg-[#3a6a89] text-white border border-white">
                  Register your interest
                </Button>
              </Link>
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
