import Layout from '@/components/Layout';
import Hero from '@/components/Hero';
import FeaturedTours from '@/components/FeaturedTours';
import WhyChooseUs from '@/components/WhyChooseUs';
import Testimonials from '@/components/Testimonials';
import CTASection from '@/components/CTASection';

export default function Home() {
  return (
    <Layout>
      <Hero />
      <FeaturedTours />
      <WhyChooseUs />
      <Testimonials />
      <CTASection />
    </Layout>
  );
}
