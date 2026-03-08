import { useState } from 'react';
import Layout from '@/components/Layout';
import { X, ChevronLeft, ChevronRight, Play } from 'lucide-react';

const galleryImages = [
  {
    src: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?w=1200',
    category: 'safari',
    caption: 'Elephant family in Serengeti'
  },
  {
    src: 'https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?w=1200',
    category: 'safari',
    caption: 'Lion pride at sunrise'
  },
  {
    src: 'https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=1200',
    category: 'balloon',
    caption: 'Hot air balloon over Serengeti'
  },
  {
    src: 'https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=1200',
    category: 'safari',
    caption: 'Ngorongoro Crater landscape'
  },
  {
    src: 'https://images.unsplash.com/photo-1534177616064-ef52d6f25787?w=1200',
    category: 'safari',
    caption: 'Giraffe at sunset'
  },
  {
    src: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1200',
    category: 'safari',
    caption: 'Zebra crossing'
  },
  {
    src: 'https://images.unsplash.com/photo-1586500036706-41963de24d8b?w=1200',
    category: 'zanzibar',
    caption: 'Stone Town streets'
  },
  {
    src: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?w=1200',
    category: 'zanzibar',
    caption: 'Zanzibar spices'
  },
  {
    src: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200',
    category: 'zanzibar',
    caption: 'Pristine beach'
  },
  {
    src: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=1200',
    category: 'accommodation',
    caption: 'Luxury glamping tent'
  },
  {
    src: 'https://images.unsplash.com/photo-1549366021-9f761d450615?w=1200',
    category: 'accommodation',
    caption: 'Bush dinner setup'
  },
  {
    src: 'https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?w=1200',
    category: 'balloon',
    caption: 'Balloon landing celebration'
  },
];

const categories = [
  { id: 'all', label: 'All Photos' },
  { id: 'safari', label: 'Safari' },
  { id: 'zanzibar', label: 'Zanzibar' },
  { id: 'balloon', label: 'Balloon Safari' },
  { id: 'accommodation', label: 'Camps & Lodges' },
];

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredImages = activeCategory === 'all' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  
  const goNext = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredImages.length);
    }
  };
  
  const goPrev = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex(lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1);
    }
  };

  return (
    <Layout
      title="Photo Gallery | JustAziz Tours"
      description="Browse stunning photos from our Tanzania safaris, Zanzibar tours, and hot air balloon experiences. Real moments from real adventures."
    >
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-gradient-to-b from-night-950 to-night-900">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=1920')] bg-cover bg-center opacity-20" />
        <div className="container-custom relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="font-display text-4xl md:text-5xl text-white font-bold mb-4">
              Photo Gallery
            </h1>
            <p className="text-xl text-white/70">
              Real moments from real adventures. Every photo tells a story.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-sand-50">
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-5 py-2 rounded-full font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-sunset-500 text-white shadow-lg'
                    : 'bg-white text-night-600 hover:bg-sand-100 shadow-soft'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, index) => (
              <div
                key={index}
                onClick={() => openLightbox(index)}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden cursor-pointer group shadow-soft hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url('${image.src}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium">{image.caption}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Video Section */}
          <div className="mt-16">
            <h2 className="text-2xl font-display font-bold text-night-900 text-center mb-8">
              Video Highlights
            </h2>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {/* Video placeholder 1 */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-night-900 shadow-soft group cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800')] bg-cover bg-center opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-sunset-500 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80">
                  <p className="text-white font-medium">Serengeti Safari Highlights</p>
                  <p className="text-white/60 text-sm">3:24</p>
                </div>
              </div>
              
              {/* Video placeholder 2 */}
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-night-900 shadow-soft group cursor-pointer">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1535941339077-2dd1c7963098?w=800')] bg-cover bg-center opacity-50" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-7 h-7 text-sunset-500 ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80">
                  <p className="text-white font-medium">Hot Air Balloon Experience</p>
                  <p className="text-white/60 text-sm">2:15</p>
                </div>
              </div>
            </div>
            <p className="text-center text-night-500 mt-4 text-sm">
              Videos coming soon! Follow us on Instagram for the latest.
            </p>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center">
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors"
          >
            <X className="w-8 h-8" />
          </button>
          
          <button
            onClick={goPrev}
            className="absolute left-4 p-2 text-white/70 hover:text-white transition-colors"
          >
            <ChevronLeft className="w-10 h-10" />
          </button>
          
          <button
            onClick={goNext}
            className="absolute right-4 p-2 text-white/70 hover:text-white transition-colors"
          >
            <ChevronRight className="w-10 h-10" />
          </button>

          <div className="max-w-5xl max-h-[80vh] mx-4">
            <img
              src={filteredImages[lightboxIndex].src}
              alt={filteredImages[lightboxIndex].caption}
              className="max-w-full max-h-[80vh] object-contain"
            />
            <p className="text-center text-white mt-4 text-lg">
              {filteredImages[lightboxIndex].caption}
            </p>
          </div>
        </div>
      )}
    </Layout>
  );
}
