import { useState } from 'react';
import Layout from '@/components/Layout';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqCategories = [
  {
    name: 'Booking & Payments',
    faqs: [
      {
        q: 'How do I book a safari?',
        a: 'The easiest way is to WhatsApp Aziz directly at +255 782 822 197. You can also fill out our contact form or schedule a call. We\'ll discuss your preferences, create a custom itinerary, and send you a detailed quote.'
      },
      {
        q: 'What deposit is required?',
        a: 'We typically require a 20-30% deposit to secure your booking. The exact amount depends on the tour and accommodations. The remaining balance is due 30 days before your safari starts.'
      },
      {
        q: 'What payment methods do you accept?',
        a: 'We accept credit/debit cards (Visa, Mastercard) via Stripe, bank transfers, PayPal, and mobile money (M-Pesa). All online payments are secure and encrypted.'
      },
      {
        q: 'What is your cancellation policy?',
        a: 'Free cancellation up to 60 days before departure (full deposit refund). 30-60 days: 50% deposit refund. Within 30 days: credit toward a future booking. We understand plans can change and always try to be flexible.'
      },
      {
        q: 'Can I pay in installments?',
        a: 'Yes! We offer flexible payment plans for bookings made 90+ days in advance. Contact us to discuss options that work for your budget.'
      }
    ]
  },
  {
    name: 'Safari Experience',
    faqs: [
      {
        q: 'What is the best time to visit Tanzania?',
        a: 'Tanzania is a year-round destination! June-October (dry season) is best for game viewing. January-February offers the Great Migration calving season. November-December has fewer crowds and lush landscapes. Each season has its magic.'
      },
      {
        q: 'Will we see the Big Five?',
        a: 'The Serengeti and Ngorongoro are among the best places in Africa to see lion, elephant, buffalo, leopard, and rhino. While wildlife is wild and there are no guarantees, our experienced guides know where to find them.'
      },
      {
        q: 'What should I pack?',
        a: 'Light, neutral-colored clothing (khaki, beige, olive), comfortable walking shoes, sun hat, sunglasses, sunscreen, insect repellent, camera with zoom lens, binoculars, and a warm layer for early mornings. We provide a complete packing list after booking.'
      },
      {
        q: 'Is the hot air balloon safe?',
        a: 'Absolutely! We partner with the most experienced balloon operators in the Serengeti. All pilots are internationally certified with thousands of flight hours. Safety is the top priority.'
      },
      {
        q: 'What type of vehicles do you use?',
        a: 'We use 4x4 Toyota Land Cruisers with pop-up roofs for optimal game viewing and photography. Vehicles are well-maintained with charging ports and cooler boxes for drinks.'
      }
    ]
  },
  {
    name: 'Accommodation',
    faqs: [
      {
        q: 'What\'s the difference between camping, lodge, and glamping?',
        a: 'Camping: Quality dome tents with mattresses, shared facilities - authentic bush experience. Lodge: Proper rooms with private bathrooms, electricity, restaurant. Glamping: Luxury tents with en-suite bathrooms, king beds, and personal service - 5-star in the wilderness.'
      },
      {
        q: 'Is camping safe?',
        a: 'Yes! Campsites are in designated areas within national parks. Our experienced crew sets up a proper camp with safety protocols. Wildlife generally keeps their distance, and we follow strict food storage rules.'
      },
      {
        q: 'Can I upgrade my accommodation mid-trip?',
        a: 'Subject to availability, yes! Let us know your preferences and we\'ll do our best to accommodate. Upgrades may incur additional costs.'
      }
    ]
  },
  {
    name: 'Health & Safety',
    faqs: [
      {
        q: 'Do I need vaccinations?',
        a: 'Yellow fever vaccination is required for entry into Tanzania. Hepatitis A, Typhoid, and keeping routine vaccinations up to date is recommended. Consult your travel doctor 6-8 weeks before departure.'
      },
      {
        q: 'Is malaria a concern?',
        a: 'Tanzania is a malaria zone. We recommend consulting your doctor about antimalarial medication. We also provide mosquito nets and repellent, and most lodges are in lower-risk highland areas.'
      },
      {
        q: 'How physically demanding is a safari?',
        a: 'Most safaris are surprisingly relaxed! You\'ll be in a vehicle most of the time. Walking safaris and hiking require moderate fitness. We can accommodate most fitness levels - just let us know your needs.'
      },
      {
        q: 'Is Tanzania safe for tourists?',
        a: 'Tanzania is one of the safest countries in East Africa for tourism. The national parks are well-managed and guides are trained professionals. As with any travel, use common sense in cities.'
      }
    ]
  },
  {
    name: 'Practical Information',
    faqs: [
      {
        q: 'Do I need a visa?',
        a: 'Most nationalities require a visa. Many can obtain an e-visa online (recommended) or visa on arrival. Check Tanzania immigration website for your specific country. We can help guide you through the process.'
      },
      {
        q: 'What currency is used?',
        a: 'Tanzanian Shilling (TZS) is the local currency, but US Dollars are widely accepted for tourism services. ATMs are available in major towns. Cards are accepted at lodges but carry some cash for tips and markets.'
      },
      {
        q: 'Is tipping expected?',
        a: 'Tipping is customary. General guidelines: Safari guide $15-20/day, camp/lodge staff $10-15/day (shared). Tips are not included in tour prices and are at your discretion based on service.'
      },
      {
        q: 'What about phone/internet?',
        a: 'Local SIM cards are cheap and easy to get. Network coverage is good in towns and surprisingly decent in parks. Most lodges have WiFi (sometimes slow). Disconnect and enjoy the wilderness!'
      }
    ]
  }
];

export default function FAQPage() {
  const [openItems, setOpenItems] = useState<{[key: string]: boolean}>({});

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <Layout
      title="FAQ | JustAziz Tours"
      description="Frequently asked questions about Tanzania safaris, booking, payments, and travel. Everything you need to know before your African adventure."
    >
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-night-950 to-night-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534177616064-ef52d6f25787?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
              Frequently Asked Questions
            </h1>
            <p className="text-xl text-white/70">
              Everything you need to know about your Tanzania adventure.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-16 bg-sand-50">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto">
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="mb-12">
                <h2 className="text-2xl font-display font-bold text-night-900 mb-6 pb-3 border-b-2 border-sunset-400">
                  {category.name}
                </h2>
                <div className="space-y-3">
                  {category.faqs.map((faq, faqIndex) => {
                    const key = `${catIndex}-${faqIndex}`;
                    const isOpen = openItems[key];
                    
                    return (
                      <div 
                        key={faqIndex}
                        className="bg-white rounded-xl shadow-soft overflow-hidden"
                      >
                        <button
                          onClick={() => toggleItem(key)}
                          className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-sand-50 transition-colors"
                        >
                          <span className="font-display font-bold text-night-900 pr-4">
                            {faq.q}
                          </span>
                          <ChevronDown 
                            className={`w-5 h-5 text-night-400 flex-shrink-0 transition-transform ${
                              isOpen ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-4">
                            <p className="text-night-600 leading-relaxed">
                              {faq.a}
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Still Have Questions */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-display font-bold text-night-900 mb-4">
              Still Have Questions?
            </h2>
            <p className="text-night-600 mb-8">
              Can&apos;t find what you&apos;re looking for? Aziz is happy to help with any questions about your safari adventure.
            </p>
            <a
              href="https://wa.me/255782822197?text=Hi%20Aziz!%20I%20have%20a%20question%20about..."
              target="_blank"
              rel="noopener noreferrer"
              className="whatsapp-btn inline-flex px-8 py-4 text-lg"
            >
              <MessageCircle className="w-5 h-5" />
              Ask Aziz on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
}
