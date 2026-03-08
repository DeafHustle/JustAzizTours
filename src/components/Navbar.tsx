import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Tours', href: '/tours' },
  { name: 'About', href: '/about' },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Reviews', href: '/reviews' },
  { name: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappLink = "https://wa.me/255782822197?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F";

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-night-900/5'
          : 'bg-transparent'
      }`}
    >
      <div className="container-custom">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="relative">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-colors ${
                isScrolled ? 'bg-sunset-500' : 'bg-white/20 backdrop-blur-sm'
              }`}>
                <span className="text-2xl">🦁</span>
              </div>
            </div>
            <div>
              <span className={`text-xl font-display font-bold transition-colors ${
                isScrolled ? 'text-night-900' : 'text-white'
              }`}>
                JustAziz
              </span>
              <span className={`block text-xs uppercase tracking-wider transition-colors ${
                isScrolled ? 'text-night-600' : 'text-white/80'
              }`}>
                Tours
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-sunset-500 ${
                  isScrolled ? 'text-night-700' : 'text-white/90 hover:text-white'
                }`}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
            <Link href="/book" className="btn-primary text-sm">
              Book Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-night-900 hover:bg-night-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          isOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="bg-white border-t border-sand-200 px-4 py-6 space-y-4">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="block text-night-700 font-medium py-2 hover:text-sunset-500 transition-colors"
            >
              {item.name}
            </Link>
          ))}
          <div className="pt-4 border-t border-sand-200 space-y-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn w-full justify-center"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
            <Link href="/book" className="btn-primary w-full justify-center">
              Book Your Safari
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
