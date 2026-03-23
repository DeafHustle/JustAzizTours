const tours = [
  {
    image: 'https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=600&q=75',
    alt: 'Camping Safari',
    badge: '🏕️ Adventure',
    name: 'Adventure Camping Safari',
    duration: '3 Days / 2 Nights',
    location: 'Serengeti & Ngorongoro',
    features: [
      'Full-day game drives in Serengeti',
      'Ngorongoro Crater descent',
      'Authentic bush camping',
    ],
    price: '$1,122',
  },
  {
    image: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=600&q=75',
    alt: 'Lodge Safari',
    badge: '🏨 Comfort',
    name: 'Comfort Lodge Safari',
    duration: '3 Days / 2 Nights',
    location: 'Serengeti & Ngorongoro',
    features: [
      'Comfortable lodge accommodation',
      'Full-day Serengeti game drives',
      'Ngorongoro Crater exploration',
    ],
    price: '$1,563',
  },
  {
    image: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=600&q=75',
    alt: 'Luxury Glamping Safari',
    badge: '✨ Luxury',
    name: 'Luxury Glamping Safari',
    duration: '3 Days / 2 Nights',
    location: 'Ultimate Serengeti',
    features: [
      'Luxury glamping with en-suite',
      'Extended Ngorongoro Crater drives',
      'Private guide throughout',
    ],
    price: '$2,237',
  },
];

export default function FeaturedTours() {
  return (
    <section id="tours">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Our Safari Packages</div>
          <h2 className="section-title">Choose Your Adventure</h2>
          <p className="section-desc">From budget-friendly camping under the stars to luxury glamping with personal chefs. Hot air balloon experience available as an add-on.</p>
        </div>
        <div className="tours-grid">
          {tours.map((tour) => (
            <div className="tour-card fade-up" key={tour.name}>
              <div className="tour-card-img">
                <img src={tour.image} alt={tour.alt} />
                <div className="tour-badge">{tour.badge}</div>
              </div>
              <div className="tour-card-body">
                <h3>{tour.name}</h3>
                <div className="tour-meta">
                  <span>{tour.duration}</span>
                  <span>{tour.location}</span>
                </div>
                <ul className="tour-features">
                  {tour.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <div className="tour-price">
                  <span className="from">from</span>
                  <span className="amount">{tour.price}</span>
                  <span className="per">/ person</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="view-all-btn">
          <a href="https://wa.me/255758345905?text=Hi%20Aziz!%20I'd%20like%20to%20see%20all%20your%20tour%20options.%20Can%20you%20send%20me%20the%20full%20list%3F" className="btn btn-gold">Request Full Tour List</a>
        </div>
      </div>
    </section>
  );
}
