const features = [
  { icon: '🛡️', title: 'Licensed Operator', description: 'Fully registered with Tanzania tourism authorities. Your adventure is in safe, professional hands.' },
  { icon: '🌍', title: 'Local Expertise', description: 'Born and raised in Tanzania. We know the land, the wildlife, and the hidden gems others miss.' },
  { icon: '🤝', title: 'No Middlemen', description: 'Book direct with us — no agencies, no markups. Get premium experiences at fair, transparent prices.' },
  { icon: '💛', title: 'Personal Touch', description: 'Small family business means personalized attention, flexible itineraries, and genuine care.' },
];

const trustBadges = [
  { icon: '⭐', title: 'TripAdvisor', subtitle: '5-Star Rated' },
  { icon: '✅', title: 'SafariBookings', subtitle: 'Verified Operator' },
  { icon: '📋', title: 'Licensed', subtitle: 'Tanzania Tourism' },
];

export default function WhyChooseUs() {
  return (
    <section className="why-section" id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Why JustAziz Tours</div>
          <h2 className="section-title">Your Safari, Our Passion</h2>
          <p className="section-desc">We&apos;re not a faceless corporation — we&apos;re Aziz and family, dedicated to showing you the Tanzania we love and call home.</p>
        </div>
        <div className="why-grid">
          {features.map((f) => (
            <div className="why-card fade-up" key={f.title}>
              <div className="why-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.description}</p>
            </div>
          ))}
        </div>
        <div className="trust-bar">
          {trustBadges.map((b) => (
            <div className="trust-item" key={b.title}>
              <div className="badge-icon">{b.icon}</div>
              <div className="badge-text">
                <strong>{b.title}</strong>
                <span>{b.subtitle}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
