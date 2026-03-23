import { useEffect } from 'react';

const WHATSAPP_LINK = "https://wa.me/255758345905?text=Hi%20Aziz!%20I%20found%20your%20website%20and%20I'm%20interested%20in%20a%20safari.%20Can%20you%20help%3F";

const WhatsAppIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.625.846 5.059 2.284 7.034L.789 23.492a.5.5 0 00.611.611l4.458-1.495A11.952 11.952 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-2.32 0-4.47-.77-6.2-2.07l-.44-.34-3.28 1.1 1.1-3.28-.34-.44A9.965 9.965 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"/>
  </svg>
);

const stats = [
  { number: '500+', label: 'Happy Travelers' },
  { number: '8', label: 'Years Experience' },
  { number: '150+', label: 'Safaris Led' },
  { number: '5.0', label: 'Average Rating' },
];

export default function Hero() {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">Local Tanzanian Guides &bull; 8+ Years Experience</div>
        <h1>Your African <em>Adventure</em> Starts Here</h1>
        <p>Authentic Tanzania safaris led by locals who know every trail, every watering hole, and every sunrise worth waking up for.</p>
        <div className="hero-btns">
          <a href={WHATSAPP_LINK} className="btn btn-whatsapp" target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon />
            Chat with Aziz
          </a>
          <a href="#tours" className="btn btn-outline">Explore Tours</a>
        </div>
        <div className="hero-stats">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <div className="stat-num">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
