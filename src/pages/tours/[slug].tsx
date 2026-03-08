import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import Link from 'next/link';
import { 
  Clock, Users, Mountain, Check, X, ChevronRight, 
  MessageCircle, Calendar, Star, Sparkles, MapPin,
  Utensils, Home, ArrowLeft
} from 'lucide-react';
import { tours, Tour } from '@/data/tours';

interface TourPageProps {
  tour: Tour;
}

export default function TourDetailPage({ tour }: TourPageProps) {
  const whatsappLink = `https://wa.me/255782822197?text=Hi%20Aziz!%20I'm%20interested%20in%20the%20${encodeURIComponent(tour.name)}%20package.%20Can%20you%20tell%20me%20more%3F`;

  return (
    <Layout 
      title={`${tour.name} | JustAziz Tours`}
      description={tour.description}
    >
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url('${tour.images[0]}')` }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night-900 via-night-900/50 to-transparent" />
        </div>

        <div className="container-custom relative z-10 pb-12">
          {/* Back Link */}
          <Link 
            href="/tours"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tours
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div>
              {/* Badges */}
              <div className="flex flex-wrap gap-2 mb-4">
                {tour.hasHotAirBalloon && (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sunset-500 text-white text-sm font-semibold rounded-full">
                    <Sparkles className="w-4 h-4" />
                    Hot Air Balloon Included
                  </span>
                )}
                <span className="px-3 py-1.5 bg-white/20 backdrop-blur-sm text-white text-sm font-medium rounded-full capitalize">
                  {tour.category}
                </span>
              </div>

              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-white font-bold mb-4">
                {tour.name}
              </h1>
              <p className="text-xl text-white/80 max-w-2xl">
                {tour.tagline}
              </p>
            </div>

            {/* Price Card */}
            <div className="bg-white rounded-2xl p-6 shadow-xl min-w-[280px]">
              <div className="text-center mb-4">
                <p className="text-night-500 text-sm">Starting from</p>
                <p className="text-4xl font-bold text-night-900">
                  ${tour.pricePerPerson.toLocaleString()}
                </p>
                <p className="text-night-500 text-sm">per person</p>
              </div>
              <div className="space-y-2 mb-4 text-sm text-night-600">
                <div className="flex items-center justify-between">
                  <span>Total for {tour.groupSize}:</span>
                  <span className="font-semibold text-night-900">${tour.price.toLocaleString()}</span>
                </div>
              </div>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn w-full justify-center mb-3"
              >
                <MessageCircle className="w-5 h-5" />
                Book via WhatsApp
              </a>
              <Link href="/book" className="btn-outline w-full justify-center">
                <Calendar className="w-5 h-5" />
                Book Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="bg-white border-b border-sand-200 py-6">
        <div className="container-custom">
          <div className="flex flex-wrap items-center justify-center gap-8 text-night-600">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-sunset-500" />
              <span>{tour.duration}</span>
            </div>
            <div className="flex items-center gap-2">
              <Users className="w-5 h-5 text-sunset-500" />
              <span>{tour.groupSize}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mountain className="w-5 h-5 text-sunset-500" />
              <span>{tour.difficulty}</span>
            </div>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-sand-400 text-sand-400" />
              <span>5.0 Rating</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="section-padding bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Description */}
              <div>
                <h2 className="font-display text-2xl font-bold text-night-900 mb-4">
                  About This Tour
                </h2>
                <p className="text-night-600 leading-relaxed">
                  {tour.description}
                </p>
              </div>

              {/* Highlights */}
              <div>
                <h2 className="font-display text-2xl font-bold text-night-900 mb-6">
                  Highlights
                </h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {tour.highlights.map((highlight, index) => (
                    <div 
                      key={index}
                      className="flex items-start gap-3 p-4 bg-white rounded-xl"
                    >
                      <div className="w-8 h-8 rounded-lg bg-savanna-100 flex items-center justify-center flex-shrink-0">
                        <Check className="w-5 h-5 text-savanna-600" />
                      </div>
                      <span className="text-night-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="font-display text-2xl font-bold text-night-900 mb-6">
                  Day-by-Day Itinerary
                </h2>
                <div className="space-y-6">
                  {tour.itinerary.map((day, index) => (
                    <div 
                      key={index}
                      className="bg-white rounded-2xl overflow-hidden"
                    >
                      <div className="bg-night-900 text-white px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <span className="w-10 h-10 rounded-full bg-sunset-500 flex items-center justify-center font-bold">
                            {day.day}
                          </span>
                          <h3 className="font-display text-lg font-semibold">
                            {day.title}
                          </h3>
                        </div>
                      </div>
                      <div className="p-6">
                        <p className="text-night-600 leading-relaxed mb-4">
                          {day.description}
                        </p>
                        <div className="flex flex-wrap gap-4 text-sm">
                          {day.meals && (
                            <div className="flex items-center gap-2 text-night-500">
                              <Utensils className="w-4 h-4" />
                              {day.meals}
                            </div>
                          )}
                          {day.accommodation && (
                            <div className="flex items-center gap-2 text-night-500">
                              <Home className="w-4 h-4" />
                              {day.accommodation}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-8">
              {/* What's Included */}
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-display text-xl font-bold text-night-900 mb-4">
                  What's Included
                </h3>
                <ul className="space-y-3">
                  {tour.included.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-savanna-500 flex-shrink-0 mt-0.5" />
                      <span className="text-night-600 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* What's Not Included */}
              <div className="bg-white rounded-2xl p-6">
                <h3 className="font-display text-xl font-bold text-night-900 mb-4">
                  Not Included
                </h3>
                <ul className="space-y-3">
                  {tour.notIncluded.map((item, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <X className="w-5 h-5 text-night-400 flex-shrink-0 mt-0.5" />
                      <span className="text-night-500 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Card */}
              <div className="bg-gradient-to-br from-sunset-500 to-sunset-600 rounded-2xl p-6 text-white">
                <h3 className="font-display text-xl font-bold mb-2">
                  Ready to Book?
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  Send us a message and we'll confirm availability within 2 hours.
                </p>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-white text-sunset-600 font-semibold rounded-lg hover:bg-white/90 transition-colors"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat with Aziz
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <h2 className="font-display text-2xl font-bold text-night-900 mb-8 text-center">
            Tour Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tour.images.map((image, index) => (
              <div 
                key={index}
                className="aspect-[4/3] rounded-2xl overflow-hidden"
              >
                <div 
                  className="w-full h-full bg-cover bg-center hover:scale-105 transition-transform duration-500"
                  style={{ backgroundImage: `url('${image}')` }}
                />
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => {
  const paths = tours.map((tour) => ({
    params: { slug: tour.slug },
  }));

  return {
    paths,
    fallback: false,
  };
};

export const getStaticProps: GetStaticProps<TourPageProps> = async ({ params }) => {
  const tour = tours.find((t) => t.slug === params?.slug);

  if (!tour) {
    return {
      notFound: true,
    };
  }

  return {
    props: {
      tour,
    },
  };
};
