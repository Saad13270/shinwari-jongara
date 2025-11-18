import { HeroSection } from '../components/home/HeroSection';
import { SpecialsGrid } from '../components/home/SpecialsGrid';
import { OffersBanner } from '../components/home/OffersBanner';
import { SectionHeading } from '../components/common/SectionHeading';
import { RestaurantHighlights } from '../components/home/RestaurantHighlights';
import { ReviewsSection } from '../components/home/ReviewsSection';
import { SeoKeywords } from '../components/home/SeoKeywords';

const highlights = [
  { title: 'Live Kitchen Cam', detail: 'Embed short-form reels straight from the grill.' },
  { title: 'Delivery + Pickup', detail: 'Shape orders for Qissa Khwani, University Road, and Saddar offices.' },
  { title: 'Dine-in Reservations', detail: 'Majlis-style seating with private rooms.' },
];

const HomePage = () => (
  <div className="space-y-16">
    <HeroSection />
    <RestaurantHighlights />
    <SpecialsGrid />
    <OffersBanner />
    <section>
      <SectionHeading
        eyebrow="Experience"
        title="What makes Shinwari Jongara different?"
        description="Crafted for meat lovers with authentic Shinwari smoke, hospitality, and tech-enabled service."
      />
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {highlights.map((item) => (
          <article key={item.title} className="rounded-3xl border border-brand-black/10 bg-white p-6">
            <h3 className="text-xl font-semibold text-brand-black">{item.title}</h3>
            <p className="mt-2 text-sm text-brand-black/70">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
    <ReviewsSection />
    <SeoKeywords />
  </div>
);

export default HomePage;
