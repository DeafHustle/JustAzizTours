import { Star, Quote } from 'lucide-react';
import { testimonials } from '@/data/tours';

export default function Testimonials() {
  return (
    <section className="section-padding bg-night-900 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-10"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-night-900 via-night-900/95 to-night-800" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sand-400 font-semibold uppercase tracking-wider text-sm mb-4">
            Testimonials
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-white font-bold mb-6">
            Stories from the Savanna
          </h2>
          <p className="text-night-300 text-lg">
            Don't just take our word for it - hear from travelers who've experienced 
            the magic of Tanzania with JustAziz Tours.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-sand-500/30 transition-colors"
            >
              {/* Quote Icon */}
              <Quote className="absolute top-6 right-6 w-10 h-10 text-sand-500/20" />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-sand-400 text-sand-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-white/90 text-lg leading-relaxed mb-6">
                "{testimonial.text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-sand-500/20 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${testimonial.image}')` }}
                  />
                </div>
                <div>
                  <p className="text-white font-semibold">{testimonial.name}</p>
                  <p className="text-night-400 text-sm">{testimonial.location}</p>
                </div>
              </div>

              {/* Tour Tag */}
              <div className="absolute bottom-6 right-6">
                <span className="text-xs text-sand-400 bg-sand-500/10 px-3 py-1 rounded-full">
                  {testimonial.tour}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-night-400 mb-4">
            Join 500+ happy travelers who chose JustAziz Tours
          </p>
          <a
            href="https://wa.me/255782822197?text=Hi%20Aziz!%20I%20saw%20the%20great%20reviews%20and%20I'm%20interested%20in%20booking%20a%20safari."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            Start Your Adventure
          </a>
        </div>
      </div>
    </section>
  );
}
