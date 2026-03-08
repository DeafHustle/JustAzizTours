import Link from 'next/link';
import { MapPin, Phone, Mail, MessageCircle, Instagram, Facebook } from 'lucide-react';

const navigation = {
  tours: [
    { name: 'Safari Packages', href: '/tours' },
    { name: 'Zanzibar Tours', href: '/tours?category=zanzibar' },
    { name: 'Day Trips', href: '/tours?category=daytrips' },
    { name: 'Custom Itineraries', href: '/contact' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'FAQ', href: '/faq' },
  ],
  legal: [
    { name: 'Terms & Conditions', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Cancellation Policy', href: '/cancellation' },
  ]
};

export default function Footer() {
  const whatsappLink = "https://wa.me/255782822197?text=Hi%20Aziz!%20I%20have%20a%20question%20about%20your%20tours.";

  return (
    <footer className="bg-night-950 text-white">
      {/* Main Footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-sunset-500 flex items-center justify-center">
                <span className="text-2xl">🦁</span>
              </div>
              <div>
                <span className="text-xl font-display font-bold">JustAziz</span>
                <span className="block text-xs uppercase tracking-wider text-night-400">Tours</span>
              </div>
            </Link>
            <p className="text-night-400 text-sm leading-relaxed mb-6">
              Authentic Tanzania safari experiences led by locals. 
              From the Serengeti to Zanzibar, we make your African dream a reality.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-night-800 flex items-center justify-center text-night-400 hover:bg-sunset-500 hover:text-white transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-lg bg-night-800 flex items-center justify-center text-night-400 hover:bg-sunset-500 hover:text-white transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-night-800 flex items-center justify-center text-night-400 hover:bg-[#25D366] hover:text-white transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Tours Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Tours</h4>
            <ul className="space-y-3">
              {navigation.tours.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-night-400 hover:text-sand-400 transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Company</h4>
            <ul className="space-y-3">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link 
                    href={item.href}
                    className="text-night-400 hover:text-sand-400 transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-6">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-night-400 hover:text-[#25D366] transition-colors group"
                >
                  <MessageCircle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm">WhatsApp (Fastest)</p>
                    <p className="text-white group-hover:text-[#25D366]">+255 782 822 197</p>
                  </div>
                </a>
              </li>
              <li>
                <a 
                  href="mailto:info@justaziz.tours"
                  className="flex items-start gap-3 text-night-400 hover:text-sand-400 transition-colors"
                >
                  <Mail className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-sm">Email</p>
                    <p className="text-white">info@justaziz.tours</p>
                  </div>
                </a>
              </li>
              <li className="flex items-start gap-3 text-night-400">
                <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm">Office</p>
                  <p className="text-white">Stone Town, Zanzibar</p>
                  <p className="text-white">Tanzania</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-night-800">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-night-500 text-sm">
              © {new Date().getFullYear()} JustAziz Tours. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {navigation.legal.map((item) => (
                <Link 
                  key={item.name}
                  href={item.href}
                  className="text-night-500 hover:text-night-300 transition-colors text-sm"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
