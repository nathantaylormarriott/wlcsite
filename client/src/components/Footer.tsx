import { Link } from "wouter";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram, SiLinkedin, SiTiktok, SiYoutube, SiThreads } from "react-icons/si";
import { FaXTwitter } from "react-icons/fa6";
import comicReliefLogo from "@assets/Comic_Relief_logo_1766275867536.webp";
import taylorMarriottLogo from "@assets/HEAVIER_TEXT_LOGO_1772982147979.png";

export function Footer() {
  const socialLinks = [
    { href: "https://www.facebook.com/saathihouse", icon: SiFacebook, label: "Facebook" },
    { href: "https://x.com/saathihouse", icon: FaXTwitter, label: "X" },
    { href: "https://www.instagram.com/saathihouse", icon: SiInstagram, label: "Instagram" },
    { href: "https://www.threads.net/@saathihouse", icon: SiThreads, label: "Threads" },
    { href: "https://www.youtube.com/channel/UCzPRhYQqJL1DlZGGbZ-ek4A", icon: SiYoutube, label: "YouTube" },
    { href: "https://www.tiktok.com/@saathihouse", icon: SiTiktok, label: "TikTok" },
    { href: "https://uk.linkedin.com/company/saathi-house", icon: SiLinkedin, label: "LinkedIn" },
  ];

  const resourceLinks = [
    { href: "https://www.saathihouse.org/privacy-policy", label: "Privacy Policy" },
    { href: "https://www.saathihouse.org/terms-of-use", label: "Terms of Use" },
    { href: "https://www.saathihouse.org/faq", label: "FAQ" },
    { href: "https://www.saathihouse.org/about-5-1", label: "Complaints Procedure" },
    { href: "https://b4ad4d7c-c352-4419-91be-b475c9c6edad.filesusr.com/ugd/cb2e4d_b37e0edb283947438693f919b56a77d4.pdf", label: "Safeguarding Policy" },
  ];

  return (
    <footer className="bg-slate-900 text-slate-200 py-12 md:py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8 md:gap-x-16 lg:gap-x-12">
          
          {/* Brand */}
          <div>
            <h3 className="text-xl md:text-2xl font-display font-bold text-white mb-2">
              Saathi House
            </h3>
            <p className="text-slate-300 text-sm mb-3">
              Registered Charity No. 1114219
            </p>
            <p className="text-slate-300 text-sm leading-relaxed mb-5">
              Empowering women to step into leadership roles and create lasting impact in their communities and organisations.
            </p>
            <div className="flex gap-1.5 mb-6">
              {socialLinks.map((social) => (
                <a 
                  key={social.label}
                  href={social.href} 
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="bg-slate-800 p-2 rounded-full hover:bg-[#457B9D] hover:text-white transition-all"
                  data-testid={`link-social-${social.label.toLowerCase()}`}
                >
                  <social.icon size={15} />
                </a>
              ))}
            </div>
            
            {/* Supported By - Now under social icons */}
            <div className="mt-4">
              <p className="text-slate-400 text-sm mb-2">Supported by:</p>
              <img 
                src={comicReliefLogo} 
                alt="Comic Relief" 
                className="h-16 md:h-20 w-auto rounded"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:ml-[95px]">
            <h4 className="text-lg font-semibold text-white mb-4 md:mb-6">Quick Links</h4>
            <ul className="space-y-2 md:space-y-3 text-sm">
              <li><Link href="/" className="text-slate-200 hover:text-[#A8DADC] transition-colors">About Us</Link></li>
              <li><Link href="/mission" className="text-slate-200 hover:text-[#A8DADC] transition-colors">Mission & Vision</Link></li>
              <li><Link href="/join" className="text-slate-200 hover:text-[#A8DADC] transition-colors">How to Join</Link></li>
              <li><Link href="/login" className="text-slate-200 hover:text-[#A8DADC] transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="lg:ml-[35px]">
            <h4 className="text-lg font-semibold text-white mb-4 md:mb-6">Resources</h4>
            <ul className="space-y-2 md:space-y-3 text-sm">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a 
                    href={link.href} 
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-slate-200 hover:text-[#A8DADC] transition-colors"
                    data-testid={`link-resource-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-4 md:mb-6">Contact Us</h4>
            <ul className="space-y-3 md:space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <span className="text-slate-200">Saathi House, 49 Bevington Road,<br />Aston, Birmingham B6 6HR</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <a 
                  href="tel:01213280013" 
                  className="text-slate-200 hover:text-[#A8DADC] transition-colors"
                  data-testid="link-phone"
                >
                  0121 328 0013
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <a 
                  href="mailto:info@saathihouse.org" 
                  className="text-slate-200 hover:text-[#A8DADC] transition-colors"
                  data-testid="link-email"
                >
                  info@saathihouse.org
                </a>
              </li>
            </ul>
            
            {/* Web Design By */}
            <div className="mt-6 md:mt-8">
              <p className="text-slate-400 text-sm">Web Design by:</p>
              <a href="https://www.taylor-marriott.com" target="_blank" rel="noopener noreferrer">
                <img 
                  src={taylorMarriottLogo} 
                  alt="Taylor-Marriott" 
                  className="h-10 w-auto object-contain object-left -mt-[4px]"
                />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 md:mt-12 pt-6 text-center text-sm text-slate-300">
          <p>&copy; {new Date().getFullYear()} Saathi House. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
