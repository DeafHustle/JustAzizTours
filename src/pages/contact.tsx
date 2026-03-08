import { useState } from 'react';
import Layout from '@/components/Layout';
import { MessageCircle, Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';

export default function ContactPage() {
  const [formStatus, setFormStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    hearAbout: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus('sending');
    
    // Simulate form submission - in production, this connects to Netlify Forms
    setTimeout(() => {
      setFormStatus('sent');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '', hearAbout: '' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <Layout
      title="Contact Us | JustAziz Tours"
      description="Get in touch with JustAziz Tours. Contact us via WhatsApp, email, or phone to plan your Tanzania safari adventure."
    >
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-night-950 to-night-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
              Get In Touch
            </h1>
            <p className="text-xl text-white/70">
              Ready to start your adventure? We&apos;re here to help.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Options */}
      <section className="py-16 bg-sand-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16">
            {/* WhatsApp - Primary */}
            <a
              href="https://wa.me/255782822197?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-all hover:-translate-y-1 text-center group"
            >
              <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-green-500 transition-colors">
                <MessageCircle className="w-8 h-8 text-green-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-night-900 mb-2">WhatsApp</h3>
              <p className="text-night-600 mb-4">Fastest response. Chat directly with Aziz.</p>
              <span className="inline-block px-4 py-2 bg-green-500 text-white rounded-full text-sm font-medium">
                +255 782 822 197
              </span>
              <p className="text-green-600 text-sm mt-3">Usually responds within 1 hour</p>
            </a>

            {/* Email */}
            <a
              href="mailto:info@justaziz.tours"
              className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-all hover:-translate-y-1 text-center group"
            >
              <div className="w-16 h-16 bg-sunset-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-sunset-500 transition-colors">
                <Mail className="w-8 h-8 text-sunset-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-night-900 mb-2">Email</h3>
              <p className="text-night-600 mb-4">For detailed inquiries and documentation.</p>
              <span className="inline-block px-4 py-2 bg-sunset-500 text-white rounded-full text-sm font-medium">
                info@justaziz.tours
              </span>
              <p className="text-sunset-600 text-sm mt-3">Response within 24 hours</p>
            </a>

            {/* Phone */}
            <a
              href="tel:+255782822197"
              className="bg-white rounded-2xl p-8 shadow-soft hover:shadow-lg transition-all hover:-translate-y-1 text-center group"
            >
              <div className="w-16 h-16 bg-savanna-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-savanna-500 transition-colors">
                <Phone className="w-8 h-8 text-savanna-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-display text-xl font-bold text-night-900 mb-2">Phone</h3>
              <p className="text-night-600 mb-4">Call us directly for urgent matters.</p>
              <span className="inline-block px-4 py-2 bg-savanna-500 text-white rounded-full text-sm font-medium">
                +255 782 822 197
              </span>
              <p className="text-savanna-600 text-sm mt-3">Available 7am - 9pm EAT</p>
            </a>
          </div>

          {/* Contact Form & Info */}
          <div className="grid lg:grid-cols-5 gap-12 max-w-6xl mx-auto">
            {/* Form */}
            <div className="lg:col-span-3">
              <div className="bg-white rounded-2xl shadow-soft p-8">
                <h2 className="text-2xl font-display font-bold text-night-900 mb-6">
                  Send Us a Message
                </h2>
                
                {formStatus === 'sent' ? (
                  <div className="text-center py-12">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-500" />
                    </div>
                    <h3 className="text-xl font-display font-bold text-night-900 mb-2">
                      Message Sent!
                    </h3>
                    <p className="text-night-600 mb-6">
                      Thanks for reaching out. We&apos;ll get back to you soon.
                    </p>
                    <button
                      onClick={() => setFormStatus('idle')}
                      className="btn-primary"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} name="contact" method="POST" data-netlify="true">
                    <input type="hidden" name="form-name" value="contact" />
                    
                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-night-700 font-medium mb-2" htmlFor="name">
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-night-700 font-medium mb-2" htmlFor="email">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
                          placeholder="john@example.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label className="block text-night-700 font-medium mb-2" htmlFor="phone">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
                          placeholder="+1 234 567 8900"
                        />
                      </div>
                      <div>
                        <label className="block text-night-700 font-medium mb-2" htmlFor="subject">
                          Subject *
                        </label>
                        <select
                          id="subject"
                          name="subject"
                          required
                          value={formData.subject}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
                        >
                          <option value="">Select a subject</option>
                          <option value="safari-inquiry">Safari Inquiry</option>
                          <option value="zanzibar-inquiry">Zanzibar Tour Inquiry</option>
                          <option value="custom-tour">Custom Tour Request</option>
                          <option value="group-booking">Group Booking</option>
                          <option value="existing-booking">Existing Booking</option>
                          <option value="other">Other</option>
                        </select>
                      </div>
                    </div>

                    <div className="mb-6">
                      <label className="block text-night-700 font-medium mb-2" htmlFor="message">
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        required
                        rows={5}
                        value={formData.message}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all resize-none"
                        placeholder="Tell us about your dream safari... When are you planning to travel? How many people? Any special requests?"
                      />
                    </div>

                    <div className="mb-6">
                      <label className="block text-night-700 font-medium mb-2" htmlFor="hearAbout">
                        How did you hear about us?
                      </label>
                      <select
                        id="hearAbout"
                        name="hearAbout"
                        value={formData.hearAbout}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-sand-300 focus:border-sunset-500 focus:ring-2 focus:ring-sunset-500/20 outline-none transition-all"
                      >
                        <option value="">Select an option</option>
                        <option value="google">Google Search</option>
                        <option value="instagram">Instagram</option>
                        <option value="facebook">Facebook</option>
                        <option value="tripadvisor">TripAdvisor</option>
                        <option value="safaribookings">SafariBookings</option>
                        <option value="friend">Friend / Family</option>
                        <option value="returning">Returning Client</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === 'sending'}
                      className="btn-primary w-full py-4 text-lg disabled:opacity-70"
                    >
                      {formStatus === 'sending' ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <Send className="w-5 h-5" />
                          Send Message
                        </span>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Info Sidebar */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-2xl shadow-soft p-8 mb-8">
                <h3 className="font-display text-xl font-bold text-night-900 mb-6">
                  Office Location
                </h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-5 h-5 text-sunset-500" />
                    </div>
                    <div>
                      <p className="font-medium text-night-900">JustAziz Tours</p>
                      <p className="text-night-600 text-sm">Stone Town, Zanzibar</p>
                      <p className="text-night-600 text-sm">Tanzania, East Africa</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-sand-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Clock className="w-5 h-5 text-sunset-500" />
                    </div>
                    <div>
                      <p className="font-medium text-night-900">Business Hours</p>
                      <p className="text-night-600 text-sm">Monday - Saturday: 7am - 9pm</p>
                      <p className="text-night-600 text-sm">Sunday: 8am - 6pm (EAT)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Response Note */}
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white">
                <h3 className="font-display text-lg font-bold mb-2">
                  💬 Need a Quick Response?
                </h3>
                <p className="text-white/90 text-sm mb-4">
                  WhatsApp is the fastest way to reach us. Aziz personally responds to all messages.
                </p>
                <a
                  href="https://wa.me/255782822197?text=Hi%20Aziz!"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-full font-medium text-sm hover:bg-green-50 transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat Now
                </a>
              </div>

              {/* Map Placeholder */}
              <div className="mt-8 bg-sand-200 rounded-2xl h-48 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-sand-400 mx-auto mb-2" />
                  <p className="text-night-500 text-sm">Map coming soon</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
