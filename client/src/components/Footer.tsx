import { Link } from "wouter";
import { Mail, MapPin, Phone, Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-200 py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-display font-bold text-white mb-4">
              Women Leading <span className="text-[#E6A697]">Change</span>
            </h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Empowering women to step into leadership roles and create lasting impact in their communities and organizations.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-[#457B9D] hover:text-white transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-[#457B9D] hover:text-white transition-all">
                <Linkedin size={18} />
              </a>
              <a href="#" className="bg-slate-800 p-2 rounded-full hover:bg-[#457B9D] hover:text-white transition-all">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/" className="hover:text-[#A8DADC] transition-colors">About Us</Link></li>
              <li><Link href="/mission" className="hover:text-[#A8DADC] transition-colors">Mission & Vision</Link></li>
              <li><Link href="/join" className="hover:text-[#A8DADC] transition-colors">How to Join</Link></li>
              <li><Link href="/login" className="hover:text-[#A8DADC] transition-colors">Portal Login</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-[#A8DADC] transition-colors">Program Brochure</a></li>
              <li><a href="#" className="hover:text-[#A8DADC] transition-colors">Impact Report 2024</a></li>
              <li><a href="#" className="hover:text-[#A8DADC] transition-colors">Facilitator Guide</a></li>
              <li><a href="#" className="hover:text-[#A8DADC] transition-colors">FAQ</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold text-white mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start">
                <MapPin className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <span>123 Leadership Avenue,<br />Innovation District, London</span>
              </li>
              <li className="flex items-center">
                <Phone className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <span>+44 (0) 20 1234 5678</span>
              </li>
              <li className="flex items-center">
                <Mail className="mr-3 h-5 w-5 text-[#E6A697] shrink-0" />
                <span>hello@womenleadingchange.org</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-16 pt-8 text-center text-xs text-slate-500">
          <p>&copy; {new Date().getFullYear()} Women Leading Change. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
