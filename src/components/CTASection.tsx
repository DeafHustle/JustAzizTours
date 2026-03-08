import Link from 'next/link';
import { MessageCircle, Calendar, ArrowRight } from 'lucide-react';

export default function CTASection() {
  const whatsappLink = "https://wa.me/255782822197?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F";

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-night-900/90 via-night-900/80 to-night-900/70" />
      </div>

      <div className="container-custom relative z-10">
        <div className="max-w-3xl">
          <span className="inline-block text-sand-400 font-semibold uppercase tracking-wider text-sm mb-4">
            Ready for Africa?
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-6 leading-tight">
            Let's Plan Your
            <span className="text-gradient bg-gradient-to-r from-sand-400 to-sunset-400 bg-clip-text text-transparent"> Dream Safari</span>
          </h2>
          <p className="text-xl text-white/80 mb-10 max-w-xl">
            Send us a message and within 24 hours you'll have a personalized itinerary 
            crafted just for you. No obligation, no pressure - just real advice from locals who care.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-lg px-8 py-4"
            >
              <MessageCircle className="w-5 h-5" />
              Chat on WhatsApp
            </a>
            <Link
              href="/book"
              className="btn-secondary text-lg px-8 py-4"
            >
              <Calendar className="w-5 h-5" />
              Book Online
            </Link>
          </div>

          <p className="text-white/50 text-sm mt-6 flex items-center gap-2">
            <span className="w-2 h-2 bg-savanna-400 rounded-full animate-pulse" />
            Usually responds within 2 hours
          </p>
        </div>
      </div>
    </section>
  );
}
