import Layout from '@/components/Layout';
import { testimonials } from '@/data/tours';
import { Star, Quote, ExternalLink, MessageCircle } from 'lucide-react';

const additionalReviews = [
  {
    name: 'David & Emma',
    location: 'Sydney, Australia',
    text: 'We\'ve done safaris in Kenya and South Africa, but Tanzania with Aziz was on another level. His knowledge of animal behavior meant we saw things other groups missed entirely.',
    rating: 5,
    tour: 'Comfort Lodge Safari',
    date: 'November 2024'
  },
  {
    name: 'Marie-Claire',
    location: 'Paris, France',
    text: 'Solo female traveler - felt completely safe and welcome. Aziz went above and beyond to make sure I had the best experience. The balloon safari at sunrise was magical!',
    rating: 5,
    tour: 'Adventure Camping Safari',
    date: 'October 2024'
  },
  {
    name: 'The Nakamura Family',
    location: 'Tokyo, Japan',
    text: 'Our children (8 and 11) still talk about this trip every day. Aziz was so patient with them, teaching them about the animals. Life-changing family experience.',
    rating: 5,
    tour: 'Luxury Glamping Safari',
    date: 'September 2024'
  },
  {
    name: 'Roberto & Lucia',
    location: 'Milan, Italy',
    text: 'The Zanzibar extension was perfect after our safari. Stone Town is fascinating and Aziz arranged everything seamlessly. Can\'t wait to come back for Kilimanjaro!',
    rating: 5,
    tour: 'Zanzibar Spice Island',
    date: 'August 2024'
  },
  {
    name: 'Thomas Berg',
    location: 'Oslo, Norway',
    text: 'Third time booking with JustAziz Tours. The consistency and quality is what keeps me coming back. Aziz treats you like family, not just another tourist.',
    rating: 5,
    tour: 'Adventure Camping Safari',
    date: 'July 2024'
  },
  {
    name: 'Jennifer & Mark',
    location: 'Toronto, Canada',
    text: 'We compared many operators and JustAziz offered the best value by far. Direct booking means no middleman fees. The experience exceeded our expectations.',
    rating: 5,
    tour: 'Comfort Lodge Safari',
    date: 'June 2024'
  },
];

const stats = [
  { value: '500+', label: 'Happy Travelers' },
  { value: '5.0', label: 'Average Rating' },
  { value: '100%', label: 'Would Recommend' },
  { value: '40%', label: 'Return Clients' },
];

export default function ReviewsPage() {
  const allReviews = [...testimonials, ...additionalReviews];

  return (
    <Layout
      title="Reviews & Testimonials | JustAziz Tours"
      description="Read what our guests say about their Tanzania safari experiences. Real reviews from real travelers who explored Africa with JustAziz Tours."
    >
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-night-950 to-night-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
              Guest Reviews
            </h1>
            <p className="text-xl text-white/70">
              Don&apos;t just take our word for it. Hear from travelers who&apos;ve experienced the magic.
            </p>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-white border-b border-sand-200">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-display font-bold text-sunset-500 mb-1">
                  {stat.value}
                </div>
                <div className="text-night-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Review Platforms */}
      <section className="py-12 bg-sand-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl font-display font-bold text-night-900 text-center mb-8">
              Find Us On
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {/* TripAdvisor */}
              <a 
                href="#" 
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow text-center group"
              >
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🦉</span>
                </div>
                <h3 className="font-display font-bold text-night-900 mb-2">TripAdvisor</h3>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-green-500 text-green-500" />
                  ))}
                </div>
                <p className="text-night-500 text-sm">Coming soon</p>
                <span className="inline-flex items-center gap-1 text-green-600 text-sm mt-2 group-hover:underline">
                  View Profile <ExternalLink className="w-3 h-3" />
                </span>
              </a>

              {/* SafariBookings */}
              <a 
                href="#" 
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow text-center group"
              >
                <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🦁</span>
                </div>
                <h3 className="font-display font-bold text-night-900 mb-2">SafariBookings</h3>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-night-500 text-sm">Coming soon</p>
                <span className="inline-flex items-center gap-1 text-amber-600 text-sm mt-2 group-hover:underline">
                  View Profile <ExternalLink className="w-3 h-3" />
                </span>
              </a>

              {/* Google */}
              <a 
                href="#" 
                className="bg-white rounded-xl p-6 shadow-soft hover:shadow-lg transition-shadow text-center group"
              >
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">⭐</span>
                </div>
                <h3 className="font-display font-bold text-night-900 mb-2">Google Reviews</h3>
                <div className="flex items-center justify-center gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-blue-500 text-blue-500" />
                  ))}
                </div>
                <p className="text-night-500 text-sm">Coming soon</p>
                <span className="inline-flex items-center gap-1 text-blue-600 text-sm mt-2 group-hover:underline">
                  View Profile <ExternalLink className="w-3 h-3" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* All Reviews */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-night-900 text-center mb-12">
              What Our Guests Say
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8">
              {allReviews.map((review, index) => (
                <div key={index} className="bg-sand-50 rounded-2xl p-6 relative">
                  <Quote className="absolute top-4 right-4 w-8 h-8 text-sand-200" />
                  
                  {/* Rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-sunset-400 text-sunset-400" />
                    ))}
                  </div>
                  
                  {/* Review text */}
                  <p className="text-night-700 mb-6 leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  
                  {/* Author */}
                  <div className="flex items-center gap-4">
                    {'image' in review && review.image ? (
                      <div 
                        className="w-12 h-12 rounded-full bg-cover bg-center"
                        style={{ backgroundImage: `url('${review.image}')` }}
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-sunset-400 to-sunset-600 flex items-center justify-center">
                        <span className="text-white font-bold text-lg">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                    )}
                    <div>
                      <div className="font-display font-bold text-night-900">{review.name}</div>
                      <div className="text-night-500 text-sm">{review.location}</div>
                    </div>
                  </div>
                  
                  {/* Tour badge */}
                  <div className="mt-4 pt-4 border-t border-sand-200 flex items-center justify-between">
                    <span className="text-sm text-night-500">
                      Tour: <span className="text-savanna-600 font-medium">{review.tour}</span>
                    </span>
                    {'date' in review && (
                      <span className="text-sm text-night-400">{review.date}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Share Your Experience */}
      <section className="py-16 bg-gradient-to-br from-night-900 to-night-950">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold text-white mb-4">
              Been on Safari With Us?
            </h2>
            <p className="text-white/70 mb-8">
              We&apos;d love to hear about your experience! Your review helps other travelers 
              discover authentic Tanzanian adventures.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://wa.me/255782822197?text=Hi%20Aziz!%20I%20want%20to%20share%20my%20review%20of%20our%20safari%20experience!"
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-btn px-8 py-4"
              >
                <MessageCircle className="w-5 h-5" />
                Send Your Review
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
