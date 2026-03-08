import Link from 'next/link';
import { MessageCircle, Play, ChevronDown } from 'lucide-react';
import { stats } from '@/data/tours';

export default function Hero() {
  const whatsappLink = "https://wa.me/255782822197?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F";

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920&q=80')`,
          }}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-night-950/70 via-night-950/50 to-night-950/80" />
        {/* Decorative Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-sunset-500/20 via-transparent to-transparent" />
      </div>

      {/* Animated Particles/Dust Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-sand-400/30 rounded-full animate-float" />
        <div className="absolute top-1/3 right-1/4 w-1 h-1 bg-sand-300/40 rounded-full animate-float animation-delay-200" />
        <div className="absolute bottom-1/4 left-1/3 w-1.5 h-1.5 bg-sand-400/20 rounded-full animate-float animation-delay-400" />
      </div>

      {/* Content */}
      <div className="relative z-10 container-custom text-center pt-20">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-savanna-400 rounded-full animate-pulse" />
            <span className="text-white/90 text-sm font-medium">
              Local Tanzanian Guides • 8+ Years Experience
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-white font-bold leading-tight mb-6 animate-fade-in-up">
            Your African Adventure
            <span className="block text-gradient bg-gradient-to-r from-sand-400 to-sunset-400 bg-clip-text text-transparent">
              Starts Here
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-xl md:text-2xl text-white/80 mb-10 max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
            Authentic Tanzania safaris led by locals who know every trail, 
            every watering hole, and every sunrise worth waking up for.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-fade-in-up animation-delay-300">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-lg px-8 py-4"
            >
              <MessageCircle className="w-5 h-5" />
              Chat with Aziz
            </a>
            <Link href="/tours" className="btn-secondary text-lg px-8 py-4">
              Explore Tours
            </Link>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto animate-fade-in-up animation-delay-400">
            {stats.map((stat, index) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl md:text-4xl font-display font-bold text-white mb-1">
                  {stat.number}
                </div>
                <div className="text-white/60 text-sm uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/50" />
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-sand-50 to-transparent" />
    </section>
  );
}
