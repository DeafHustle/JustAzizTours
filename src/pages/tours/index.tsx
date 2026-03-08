import { useState } from 'react';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { Clock, Users, Sparkles, ArrowRight, Filter, Search } from 'lucide-react';
import { tours, Tour } from '@/data/tours';

const categories = [
  { id: 'all', name: 'All Tours' },
  { id: 'safari', name: 'Safari' },
  { id: 'zanzibar', name: 'Zanzibar' },
  { id: 'kilimanjaro', name: 'Kilimanjaro' },
  { id: 'cultural', name: 'Cultural' },
];

export default function ToursPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTours = tours.filter(tour => {
    const matchesCategory = activeCategory === 'all' || tour.category === activeCategory;
    const matchesSearch = tour.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         tour.tagline.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <Layout 
      title="Safari Tours & Packages | JustAziz Tours"
      description="Explore our Tanzania safari packages. From budget camping to luxury glamping, all include expert local guides and unforgettable wildlife experiences."
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 bg-night-900 overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-30"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-night-900/50 to-night-900" />
        </div>

        <div className="container-custom relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sand-400 font-semibold uppercase tracking-wider text-sm mb-4">
              Explore Tanzania
            </span>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-6">
              Our Safari Packages
            </h1>
            <p className="text-xl text-white/80">
              From the endless plains of the Serengeti to the spice-scented streets of Zanzibar. 
              Find your perfect African adventure.
            </p>
          </div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="sticky top-20 z-30 bg-white border-b border-sand-200 shadow-sm">
        <div className="container-custom py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Category Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    activeCategory === category.id
                      ? 'bg-sunset-500 text-white'
                      : 'bg-sand-100 text-night-600 hover:bg-sand-200'
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-night-400" />
              <input
                type="text"
                placeholder="Search tours..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full md:w-64 pl-10 pr-4 py-2 rounded-lg border border-sand-200 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Tours Grid */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          {filteredTours.length === 0 ? (
            <div className="text-center py-16">
              <p className="text-night-600 text-lg mb-4">No tours found matching your criteria.</p>
              <button
                onClick={() => { setActiveCategory('all'); setSearchQuery(''); }}
                className="text-sunset-500 font-semibold hover:text-sunset-600"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredTours.map((tour) => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Custom Tours CTA */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="bg-gradient-to-br from-night-900 to-night-800 rounded-3xl p-8 md:p-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-white font-bold mb-4">
              Don't See What You're Looking For?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              We specialize in custom itineraries. Tell us your dream trip and we'll make it happen - 
              no request is too big or too small.
            </p>
            <a
              href="https://wa.me/255782822197?text=Hi%20Aziz!%20I'm%20looking%20for%20a%20custom%20safari%20itinerary.%20Can%20you%20help%20me%20plan%20something%20special%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn text-lg px-8 py-4"
            >
              Request Custom Itinerary
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}

function TourCard({ tour }: { tour: Tour }) {
  return (
    <div className="card group">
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
            Hot Air Balloon
          </div>
        )}

        {/* Category */}
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-xs font-medium rounded-full capitalize">
          {tour.category}
        </div>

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
  );
}
