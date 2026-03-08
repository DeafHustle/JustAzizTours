export interface Tour {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  duration: string;
  price: number;
  pricePerPerson: number;
  groupSize: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  highlights: string[];
  included: string[];
  notIncluded: string[];
  itinerary: {
    day: number;
    title: string;
    description: string;
    meals?: string;
    accommodation?: string;
  }[];
  images: string[];
  category: 'safari' | 'zanzibar' | 'kilimanjaro' | 'cultural';
  featured: boolean;
  hasHotAirBalloon: boolean;
}

export const tours: Tour[] = [
  {
    id: '1',
    slug: 'adventure-camping-safari',
    name: 'Adventure Camping Safari',
    tagline: 'Serengeti & Ngorongoro with Hot Air Balloon',
    description: 'Experience the raw beauty of Tanzania on this authentic camping adventure. Wake up to the sounds of the African bush, witness the Great Migration, and soar above the Serengeti in a hot air balloon at sunrise.',
    duration: '3 Days / 2 Nights',
    price: 4487,
    pricePerPerson: 1122,
    groupSize: 'Family of 4',
    difficulty: 'Moderate',
    highlights: [
      'Sunrise Hot Air Balloon Safari over the Serengeti',
      'Champagne breakfast in the bush',
      'Full-day game drives in Serengeti National Park',
      'Ngorongoro Crater exploration',
      'Authentic tented camping experience',
      'Private 4x4 safari vehicle'
    ],
    included: [
      'Private 4x4 vehicle with pop-up roof',
      'Professional English-speaking guide/driver',
      'Hot air balloon safari + champagne breakfast',
      'All park entrance fees',
      'Camping accommodation (quality tents)',
      'All meals (breakfast, lunch, dinner)',
      'Drinking water throughout',
      'Airport/hotel transfers'
    ],
    notIncluded: [
      'International flights',
      'Visa fees',
      'Travel insurance',
      'Personal expenses',
      'Tips for guide/staff',
      'Alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arusha to Serengeti',
        description: 'Depart Arusha early morning and drive through the stunning Ngorongoro Conservation Area. Descend into the Serengeti plains for an afternoon game drive in the Seronera area, famous for its resident wildlife.',
        meals: 'Lunch & Dinner',
        accommodation: 'Tented camping in Serengeti'
      },
      {
        day: 2,
        title: 'Serengeti Balloon Safari',
        description: 'Wake before dawn for your hot air balloon adventure! Float silently over the endless plains as the sun rises, followed by a champagne breakfast in the bush. Full day of game drives exploring different areas of the park, then transfer to Ngorongoro.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Tented camping near Ngorongoro'
      },
      {
        day: 3,
        title: 'Ngorongoro Crater & Return',
        description: 'Descend 600 meters into the world-famous Ngorongoro Crater - a UNESCO World Heritage Site. This natural amphitheater is home to the Big Five. Enjoy a picnic lunch in the crater before returning to Arusha.',
        meals: 'Breakfast & Lunch'
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200',
      'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200',
      'https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=1200'
    ],
    category: 'safari',
    featured: true,
    hasHotAirBalloon: true
  },
  {
    id: '2',
    slug: 'comfort-lodge-safari',
    name: 'Comfort Lodge Safari',
    tagline: 'Serengeti & Ngorongoro in Style',
    description: 'Experience Tanzania\'s finest wildlife in comfort. Stay in handpicked lodges with private facilities, enjoy gourmet meals, and wake up to breathtaking views of the African savanna.',
    duration: '3 Days / 2 Nights',
    price: 6250,
    pricePerPerson: 1563,
    groupSize: 'Family of 4',
    difficulty: 'Easy',
    highlights: [
      'Sunrise Hot Air Balloon Safari over the Serengeti',
      'Comfortable lodge accommodation with private facilities',
      'Full-day game drives in Serengeti National Park',
      'Ngorongoro Crater exploration',
      'Gourmet meals with local and international cuisine',
      'Private 4x4 safari vehicle'
    ],
    included: [
      'Private 4x4 vehicle with pop-up roof',
      'Professional English-speaking guide/driver',
      'Hot air balloon safari + champagne breakfast',
      'All park entrance fees',
      'Comfort lodge/tented camp accommodation',
      'All meals (breakfast, lunch, dinner)',
      'Drinking water throughout',
      'Airport/hotel transfers'
    ],
    notIncluded: [
      'International flights',
      'Visa fees',
      'Travel insurance',
      'Personal expenses',
      'Tips for guide/staff',
      'Alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arusha to Serengeti',
        description: 'Depart Arusha and journey through the Great Rift Valley. Stop at a viewpoint overlooking the Ngorongoro Crater before continuing to Serengeti. Afternoon game drive to spot the Big Five.',
        meals: 'Lunch & Dinner',
        accommodation: 'Comfort lodge in Serengeti'
      },
      {
        day: 2,
        title: 'Serengeti Balloon Safari',
        description: 'Pre-dawn pickup for your magical balloon experience. Glide over the plains as herds of wildebeest and zebra begin their day. Land for champagne breakfast, then continue exploring Serengeti before transferring to Ngorongoro.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Comfort lodge near Ngorongoro'
      },
      {
        day: 3,
        title: 'Ngorongoro Crater & Return',
        description: 'Morning descent into the Ngorongoro Crater. Spend half a day exploring this incredible ecosystem, home to around 25,000 large animals. Picnic lunch with crater views before returning to Arusha.',
        meals: 'Breakfast & Lunch'
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200',
      'https://images.unsplash.com/photo-1534177616064-ef52d6f25787?w=1200',
      'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200'
    ],
    category: 'safari',
    featured: true,
    hasHotAirBalloon: true
  },
  {
    id: '3',
    slug: 'luxury-glamping-safari',
    name: 'Luxury Glamping Safari',
    tagline: 'Ultimate Serengeti Experience',
    description: 'The pinnacle of safari luxury. Private glamping camps with en-suite facilities, king-size beds, and personal staff. This is Africa as you\'ve dreamed it - wild, untamed, yet wrapped in absolute comfort.',
    duration: '3 Days / 2 Nights',
    price: 8950,
    pricePerPerson: 2237,
    groupSize: 'Family of 4',
    difficulty: 'Easy',
    highlights: [
      'Private sunrise hot air balloon safari',
      'Luxury glamping with en-suite bathrooms',
      'Extended Ngorongoro Crater game drives',
      'Private picnic in exclusive locations',
      'Personal camp staff and chef',
      'Gourmet bush dining experience'
    ],
    included: [
      'Fully private 4x4 safari vehicle',
      'Professional English-speaking guide/driver',
      'Private hot air balloon safari + champagne breakfast',
      'All park entrance fees',
      'Luxury glamping accommodation (en-suite, king beds)',
      'Gourmet meals prepared by private chef',
      'Premium beverages and water',
      'All transfers and logistics'
    ],
    notIncluded: [
      'International flights',
      'Visa fees',
      'Travel insurance',
      'Personal expenses',
      'Tips for guide/staff',
      'Premium alcoholic beverages'
    ],
    itinerary: [
      {
        day: 1,
        title: 'VIP Arusha to Serengeti',
        description: 'Luxury departure from Arusha with gourmet picnic lunch en route. Arrive at your private luxury camp in the Serengeti for an afternoon game drive followed by sundowners and a bush dinner under the stars.',
        meals: 'Lunch & Dinner',
        accommodation: 'Private luxury glamping in Serengeti'
      },
      {
        day: 2,
        title: 'Private Balloon Experience',
        description: 'Your own private balloon basket takes you over the Serengeti at dawn. Land for an exclusive champagne breakfast in the wilderness. Spend the day on extended game drives with your private guide, then transfer to Ngorongoro for another night of luxury.',
        meals: 'Breakfast, Lunch & Dinner',
        accommodation: 'Private luxury glamping near Ngorongoro'
      },
      {
        day: 3,
        title: 'Extended Crater Experience',
        description: 'Full day in the Ngorongoro Crater with extended game viewing. Enjoy a private picnic at an exclusive spot. Late afternoon return to Arusha with memories to last a lifetime.',
        meals: 'Breakfast & Lunch'
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200',
      'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200'
    ],
    category: 'safari',
    featured: true,
    hasHotAirBalloon: true
  },
  {
    id: '4',
    slug: 'zanzibar-spice-island',
    name: 'Zanzibar Spice Island Tour',
    tagline: 'Stone Town, Spices & Beaches',
    description: 'Discover the magic of Zanzibar - from the winding alleys of historic Stone Town to fragrant spice plantations and pristine white sand beaches. A perfect blend of culture, history, and relaxation.',
    duration: '5 Days / 4 Nights',
    price: 2400,
    pricePerPerson: 600,
    groupSize: 'Family of 4',
    difficulty: 'Easy',
    highlights: [
      'UNESCO World Heritage Stone Town walking tour',
      'Traditional spice plantation visit',
      'Prison Island & giant tortoises',
      'Jozani Forest red colobus monkeys',
      'Beach relaxation at Nungwi or Kendwa',
      'Sunset dhow cruise'
    ],
    included: [
      'All land transfers',
      'English-speaking guide',
      'Stone Town walking tour',
      'Spice tour with lunch',
      'Prison Island boat trip',
      'Jozani Forest entrance',
      '4 nights beach resort accommodation',
      'Daily breakfast'
    ],
    notIncluded: [
      'International/domestic flights',
      'Visa fees',
      'Travel insurance',
      'Lunches and dinners (except spice tour)',
      'Personal expenses',
      'Water sports activities'
    ],
    itinerary: [
      {
        day: 1,
        title: 'Arrival & Stone Town',
        description: 'Arrive at Zanzibar airport and transfer to Stone Town. Afternoon walking tour through narrow streets, visiting the House of Wonders, Old Fort, and bustling Darajani Market.',
        meals: 'Dinner',
        accommodation: 'Stone Town boutique hotel'
      },
      {
        day: 2,
        title: 'Spice Tour & Prison Island',
        description: 'Morning visit to a spice plantation - smell, taste, and learn about cloves, vanilla, cardamom, and more. After lunch, boat to Prison Island to meet the giant Aldabra tortoises.',
        meals: 'Breakfast & Lunch',
        accommodation: 'Stone Town boutique hotel'
      },
      {
        day: 3,
        title: 'Jozani & Beach Transfer',
        description: 'Visit Jozani Forest, home to the rare red colobus monkey found only in Zanzibar. Then transfer to your beach resort for pure relaxation.',
        meals: 'Breakfast',
        accommodation: 'Beach resort'
      },
      {
        day: 4,
        title: 'Beach Day & Sunset Dhow',
        description: 'Free day to enjoy the beach, snorkeling, or optional water sports. Evening sunset cruise on a traditional dhow with refreshments.',
        meals: 'Breakfast',
        accommodation: 'Beach resort'
      },
      {
        day: 5,
        title: 'Departure',
        description: 'Relax until your transfer to Zanzibar airport for your onward journey.',
        meals: 'Breakfast'
      }
    ],
    images: [
      'https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=1200',
      'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200',
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200'
    ],
    category: 'zanzibar',
    featured: false,
    hasHotAirBalloon: false
  }
];

export const testimonials = [
  {
    id: '1',
    name: 'Sarah & Michael',
    location: 'California, USA',
    text: 'Aziz made our honeymoon unforgettable. The balloon safari was magical - we saw a pride of lions from above! His knowledge of the Serengeti is incredible.',
    rating: 5,
    tour: 'Luxury Glamping Safari',
    image: 'https://images.unsplash.com/photo-1522529599102-193c0d76b5b6?w=200'
  },
  {
    id: '2',
    name: 'The Johnson Family',
    location: 'London, UK',
    text: 'Traveling with kids can be stressful, but Aziz took care of everything. The children still talk about seeing elephants up close. Highly recommend for families!',
    rating: 5,
    tour: 'Comfort Lodge Safari',
    image: 'https://images.unsplash.com/photo-1556157382-97eda2f9e2bf?w=200'
  },
  {
    id: '3',
    name: 'Hans & Greta',
    location: 'Munich, Germany',
    text: 'Third time booking with JustAziz Tours. The camping experience is authentic and the guides are exceptional. We\'ve recommended Aziz to all our friends.',
    rating: 5,
    tour: 'Adventure Camping Safari',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200'
  },
  {
    id: '4',
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    text: 'Solo female traveler here - I felt completely safe and well taken care of. The Zanzibar extension was the perfect way to end my Tanzania adventure.',
    rating: 5,
    tour: 'Zanzibar Spice Island',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200'
  }
];

export const stats = [
  { number: '500+', label: 'Happy Travelers' },
  { number: '8', label: 'Years Experience' },
  { number: '150+', label: 'Safaris Led' },
  { number: '5.0', label: 'Average Rating' }
];

export const whyChooseUs = [
  {
    icon: 'Shield',
    title: 'Licensed & Insured',
    description: 'Fully licensed tour operator with comprehensive insurance for your peace of mind.'
  },
  {
    icon: 'Users',
    title: 'Local Expertise',
    description: 'Born and raised in Tanzania. We know the land, wildlife, and hidden gems others miss.'
  },
  {
    icon: 'Wallet',
    title: 'Best Value',
    description: 'Book direct with us - no middlemen, no markups. Premium experiences at fair prices.'
  },
  {
    icon: 'Heart',
    title: 'Personal Touch',
    description: 'Small family business means personalized attention and flexible itineraries.'
  }
];
