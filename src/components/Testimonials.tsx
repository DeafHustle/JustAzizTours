const testimonials = [
  {
    text: "Aziz made our honeymoon unforgettable. The balloon safari was magical — we saw a pride of lions from above! His knowledge of the Serengeti is incredible.",
    initials: 'S&M',
    name: 'Sarah & Michael',
    location: 'California, USA',
    tour: 'Luxury Glamping Safari',
  },
  {
    text: "Traveling with kids can be stressful, but Aziz took care of everything. The children still talk about seeing elephants up close. Highly recommend for families!",
    initials: 'TJ',
    name: 'The Johnson Family',
    location: 'London, UK',
    tour: 'Comfort Lodge Safari',
  },
  {
    text: "Third time booking with JustAziz Tours. The camping experience is authentic and the guides are exceptional. We've recommended Aziz to all our friends.",
    initials: 'H&G',
    name: 'Hans & Greta',
    location: 'Munich, Germany',
    tour: 'Adventure Camping Safari',
  },
  {
    text: "Solo female traveler here — I felt completely safe and well taken care of. The Zanzibar extension was the perfect way to end my Tanzania adventure.",
    initials: 'PS',
    name: 'Priya Sharma',
    location: 'Mumbai, India',
    tour: 'Zanzibar Spice Island',
  },
];

export default function Testimonials() {
  return (
    <section id="reviews">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Stories from the Savanna</h2>
          <p className="section-desc">Don&apos;t just take our word for it — hear from travelers who&apos;ve experienced the magic of Tanzania with JustAziz Tours.</p>
        </div>
        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div className="testimonial-card fade-up" key={t.name}>
              <p>{t.text}</p>
              <div className="testimonial-author">
                <div className="testimonial-avatar">{t.initials}</div>
                <div className="testimonial-info">
                  <div className="name">{t.name}</div>
                  <div className="location">{t.location}</div>
                  <div className="tour">{t.tour}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="testimonial-cta">
          <p>Join 500+ happy travelers who chose JustAziz Tours</p>
          <a href="https://wa.me/255758345905?text=Hi%20Aziz!%20I%20saw%20the%20great%20reviews%20and%20I'm%20interested%20in%20booking%20a%20safari." className="btn btn-whatsapp">Start Your Adventure</a>
        </div>
      </div>
    </section>
  );
}
