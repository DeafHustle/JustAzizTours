import Link from 'next/link';
import { Clock, Users, Sparkles, ArrowRight } from 'lucide-react';
import { tours } from '@/data/tours';

export default function FeaturedTours() {
  const featuredTours = tours.filter(tour => tour.featured);

  return (
    <section className="section-padding bg-sand-50">
      <div className="container-custom">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sunset-500 font-semibold uppercase tracking-wider text-sm mb-4">
            Our Safari Packages
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-night-900 font-bold mb-6">
            Choose Your Adventure
          </h2>
          <p className="text-night-600 text-lg">
            From budget-friendly camping under the stars to luxury glamping with personal chefs. 
            All include our signature hot air balloon experience over the Serengeti.
          </p>
        </div>

        {/* Tour Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTours.map((tour, index) => (
            <div
              key={tour.id}
              className="card group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${tour.images[0]}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night-900/80 via-transparent to-transparent" />
                
                {/* Badge */}
                {tour.hasHotAirBalloon && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-sunset-500 text-white text-xs font-semibold rounded-full">
                    <Sparkles className="w-3 h-3" />
                    Hot Air Balloon Included
                  </div>
                )}

                {/* Price Tag */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white/70 text-sm">{tour.duration}</p>
                      <h3 className="text-white font-display text-xl font-bold">
                        {tour.name}
                      </h3>
                    </div>
                    <div className="text-right">
                      <p className="text-white/70 text-xs">from</p>
                      <p className="text-white font-bold text-2xl">
                        ${tour.pricePerPerson.toLocaleString()}
                      </p>
                      <p className="text-white/70 text-xs">per person</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-night-600 text-sm mb-4 line-clamp-2">
                  {tour.tagline}
                </p>

                {/* Quick Info */}
                <div className="flex items-center gap-4 text-sm text-night-500 mb-6">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {tour.duration.split('/')[0]}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4" />
                    {tour.groupSize}
                  </div>
                </div>

                {/* Highlights Preview */}
                <ul className="space-y-2 mb-6">
                  {tour.highlights.slice(0, 3).map((highlight, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-night-600">
                      <span className="w-1.5 h-1.5 rounded-full bg-savanna-500 mt-1.5 flex-shrink-0" />
                      {highlight}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={`/tours/${tour.slug}`}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-night-900 text-white font-semibold rounded-lg transition-all hover:bg-night-800 group/btn"
                >
                  View Details
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* View All Tours Link */}
        <div className="text-center mt-12">
          <Link
            href="/tours"
            className="inline-flex items-center gap-2 text-sunset-600 font-semibold hover:text-sunset-700 transition-colors"
          >
            View All Tours
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
