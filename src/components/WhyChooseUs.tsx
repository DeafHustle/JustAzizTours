import { Shield, Users, Wallet, Heart, Award, MapPin } from 'lucide-react';

const features = [
  {
    icon: Shield,
    title: 'Licensed Operator',
    description: 'Fully registered with Tanzania tourism authorities. Your adventure is in safe, professional hands.',
    color: 'bg-savanna-500'
  },
  {
    icon: Users,
    title: 'Local Expertise',
    description: 'Born and raised in Tanzania. We know the land, the wildlife, and the hidden gems others miss.',
    color: 'bg-sunset-500'
  },
  {
    icon: Wallet,
    title: 'No Middlemen',
    description: 'Book direct with us - no agencies, no markups. Get premium experiences at fair, transparent prices.',
    color: 'bg-sand-600'
  },
  {
    icon: Heart,
    title: 'Personal Touch',
    description: 'Small family business means personalized attention, flexible itineraries, and genuine care.',
    color: 'bg-night-700'
  }
];

export default function WhyChooseUs() {
  return (
    <section className="section-padding bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-sunset-500 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-savanna-500 rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block text-sunset-500 font-semibold uppercase tracking-wider text-sm mb-4">
            Why JustAziz Tours
          </span>
          <h2 className="font-display text-4xl md:text-5xl text-night-900 font-bold mb-6">
            Your Safari, Our Passion
          </h2>
          <p className="text-night-600 text-lg">
            We're not a faceless corporation - we're Aziz and family, dedicated to showing you 
            the Tanzania we love and call home.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group text-center p-6 rounded-2xl bg-sand-50 hover:bg-white hover:shadow-xl hover:shadow-night-900/5 transition-all duration-300"
            >
              {/* Icon */}
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${feature.color} text-white mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                <feature.icon className="w-8 h-8" />
              </div>

              {/* Content */}
              <h3 className="font-display text-xl font-bold text-night-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-night-600 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Trust Badges */}
        <div className="mt-16 pt-16 border-t border-sand-200">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            <div className="flex items-center gap-3 text-night-500">
              <Award className="w-8 h-8 text-sunset-500" />
              <div>
                <p className="font-semibold text-night-900">TripAdvisor</p>
                <p className="text-sm">5-Star Rated</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-night-500">
              <MapPin className="w-8 h-8 text-savanna-500" />
              <div>
                <p className="font-semibold text-night-900">SafariBookings</p>
                <p className="text-sm">Verified Operator</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-night-500">
              <Shield className="w-8 h-8 text-sand-600" />
              <div>
                <p className="font-semibold text-night-900">Licensed</p>
                <p className="text-sm">Tanzania Tourism</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
