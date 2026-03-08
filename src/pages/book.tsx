import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { tours } from '@/data/tours';
import { MessageCircle, Calendar, CreditCard, CheckCircle, Shield, Clock } from 'lucide-react';

export default function BookPage() {
  const router = useRouter();
  const { tour: tourSlug } = router.query;
  
  const selectedTour = tourSlug ? tours.find(t => t.slug === tourSlug) : null;

  return (
    <Layout 
      title="Book Your Safari | JustAziz Tours"
      description="Book your Tanzania safari adventure. Simple booking process with secure deposit payment. Chat with Aziz to customize your experience."
    >
      {/* Hero Section */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-night-950 to-night-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
              Book Your Adventure
            </h1>
            <p className="text-xl text-white/70">
              {selectedTour 
                ? `You're booking: ${selectedTour.name}`
                : 'Choose your dates and start your Tanzania journey'
              }
            </p>
          </div>
        </div>
      </section>

      {/* Booking Options */}
      <section className="py-16 bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            
            {/* Option 1: WhatsApp (Primary) */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-white">Chat with Aziz</h2>
                    <p className="text-white/80 text-sm">Fastest response • Personal touch</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-night-700 mb-6">
                  Get a <strong>personalized quote</strong> and book directly with Aziz. 
                  Ask questions, customize your itinerary, and get instant responses.
                </p>
                
                <ul className="space-y-3 mb-6">
                  {[
                    'Instant response (usually within 1 hour)',
                    'Customize any tour to your preferences',
                    'Flexible payment options discussed',
                    'Local insider tips included'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-night-600">
                      <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={`https://wa.me/255782822197?text=${encodeURIComponent(
                    selectedTour 
                      ? `Hi Aziz! I'm interested in booking the ${selectedTour.name}. Can you help me with availability and pricing?`
                      : `Hi Aziz! I found your website and I'm interested in a Tanzania safari. Can you help me plan my trip?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="whatsapp-btn w-full justify-center text-lg py-4"
                >
                  <MessageCircle className="w-5 h-5" />
                  Chat on WhatsApp
                </a>
                
                <p className="text-center text-night-500 text-sm mt-4">
                  💬 Usually responds within 1 hour
                </p>
              </div>
            </div>

            {/* Option 2: Schedule a Call */}
            <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
              <div className="bg-gradient-to-r from-sunset-500 to-sunset-600 p-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-display font-bold text-white">Schedule a Call</h2>
                    <p className="text-white/80 text-sm">Free consultation • No obligation</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-night-700 mb-6">
                  Book a <strong>free 15-minute call</strong> with Aziz to discuss your dream safari.
                  Perfect for complex itineraries or group bookings.
                </p>
                
                <ul className="space-y-3 mb-6">
                  {[
                    'Video or phone call - your choice',
                    'Get expert advice on best times to visit',
                    'Discuss multi-country itineraries',
                    'No commitment required'
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-night-600">
                      <CheckCircle className="w-5 h-5 text-sunset-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Cal.com Embed Placeholder */}
                <div className="bg-sand-100 rounded-xl p-6 text-center border-2 border-dashed border-sand-300">
                  <Calendar className="w-12 h-12 text-sand-400 mx-auto mb-3" />
                  <p className="text-night-600 font-medium mb-2">Cal.com Booking Widget</p>
                  <p className="text-night-500 text-sm mb-4">
                    Will be embedded here once Cal.com account is connected
                  </p>
                  <a
                    href="https://cal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sunset-600 hover:text-sunset-700 text-sm underline"
                  >
                    Preview Cal.com →
                  </a>
                </div>
                
                {/* Example of what the embed code looks like */}
                <div className="mt-4 p-3 bg-night-50 rounded-lg">
                  <p className="text-xs text-night-500 font-mono">
                    {/* eslint-disable-next-line react/no-unescaped-entities */}
                    {'<!-- Add to embed: <cal-inline calLink="justaziz/consultation"></cal-inline> -->'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Selected Tour Summary */}
          {selectedTour && (
            <div className="max-w-4xl mx-auto mt-12">
              <div className="bg-white rounded-2xl shadow-soft p-6 md:p-8">
                <h3 className="text-lg font-display font-bold text-night-800 mb-4">
                  Your Selected Tour
                </h3>
                <div className="flex flex-col md:flex-row gap-6">
                  <div 
                    className="w-full md:w-48 h-32 rounded-xl bg-cover bg-center flex-shrink-0"
                    style={{ backgroundImage: `url('${selectedTour.images[0]}')` }}
                  />
                  <div className="flex-1">
                    <h4 className="font-display text-xl font-bold text-night-900 mb-2">
                      {selectedTour.name}
                    </h4>
                    <p className="text-night-600 text-sm mb-4">{selectedTour.tagline}</p>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <span className="flex items-center gap-2 text-night-600">
                        <Clock className="w-4 h-4" />
                        {selectedTour.duration}
                      </span>
                      <span className="flex items-center gap-2 text-savanna-600 font-bold">
                        <CreditCard className="w-4 h-4" />
                        From ${selectedTour.pricePerPerson}/person
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Trust Badges */}
          <div className="max-w-4xl mx-auto mt-12">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Shield, label: 'Licensed Operator' },
                { icon: CreditCard, label: 'Secure Payments' },
                { icon: MessageCircle, label: 'Direct Contact' },
                { icon: CheckCircle, label: 'Free Cancellation' }
              ].map((item, i) => (
                <div key={i} className="flex flex-col items-center text-center">
                  <div className="w-12 h-12 bg-white rounded-full shadow-soft flex items-center justify-center mb-3">
                    <item.icon className="w-6 h-6 text-savanna-600" />
                  </div>
                  <span className="text-night-700 text-sm font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-night-900 text-center mb-12">
              How Booking Works
            </h2>
            
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  step: '1',
                  title: 'Chat or Call',
                  description: 'Reach out via WhatsApp or schedule a call. We\'ll discuss your dream safari and answer all questions.'
                },
                {
                  step: '2',
                  title: 'Get Your Quote',
                  description: 'Receive a personalized itinerary and transparent pricing. We\'ll work together to perfect every detail.'
                },
                {
                  step: '3',
                  title: 'Secure Your Dates',
                  description: 'Pay a small deposit to confirm. Remaining balance due closer to your travel date.'
                }
              ].map((item) => (
                <div key={item.step} className="text-center">
                  <div className="w-14 h-14 bg-gradient-to-br from-sunset-500 to-sunset-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-display font-bold text-white">{item.step}</span>
                  </div>
                  <h3 className="text-lg font-display font-bold text-night-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-night-600 text-sm">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-sand-50">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-display font-bold text-night-900 text-center mb-12">
              Booking Questions
            </h2>
            
            <div className="space-y-4">
              {[
                {
                  q: 'How much deposit is required?',
                  a: 'We typically ask for a 20% deposit to secure your dates. The remaining balance is due 30 days before your safari starts.'
                },
                {
                  q: 'What payment methods do you accept?',
                  a: 'We accept credit/debit cards via Stripe, bank transfers, PayPal, and mobile money (M-Pesa). All payments are secure and encrypted.'
                },
                {
                  q: 'What\'s your cancellation policy?',
                  a: 'Free cancellation up to 60 days before departure. 50% refund for 30-60 days. Within 30 days, credit for future booking.'
                },
                {
                  q: 'Can I customize my tour?',
                  a: 'Absolutely! Our packages are starting points. Chat with Aziz to add days, change accommodations, or create something completely custom.'
                }
              ].map((item, i) => (
                <div key={i} className="bg-white rounded-xl p-6 shadow-soft">
                  <h3 className="font-display font-bold text-night-900 mb-2">{item.q}</h3>
                  <p className="text-night-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
