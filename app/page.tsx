import Gallery from '@/components/Gallery';
import Slider from '@/components/Slider';
import VideoCarousel from '@/components/VideoCarousel';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import Link from 'next/link';
import Image from 'next/image';
import PackageCard from '@/components/PackageCard';
import { getFeaturedPackages } from '@/lib/packages';

const pillars = [
  {
    id: 'events',
    title: 'Events',
    subtitle: 'Weddings, Kwanjula & Kukyaala',
    description: 'Timeless coverage for weddings, traditional introductions, and private celebrations.',
    image: '/images/gallery/Wedding/wedding (1).jpg',
    href: '/gallery?category=events',
  },
  {
    id: 'corporate',
    title: 'Corporate',
    subtitle: 'Conferences, Branding & PR',
    description: 'Executive headshots, summits, commercial campaigns, and brand storytelling.',
    image: '/images/gallery/Corporate/corporate (3).jpg',
    href: '/gallery?category=corporate',
  },
  {
    id: 'portraits',
    title: 'Portrait Sessions',
    subtitle: 'Studio, Editorial & Lifestyle',
    description: 'Clean studio portraits, outdoor lifestyle shoots, maternity, and personal branding.',
    image: '/images/gallery/Portraits/portrait (1).jpg',
    href: '/gallery?category=portraits',
  },
];

export default function Home() {
  const featuredPackages = getFeaturedPackages();

  return (
    <div className="space-y-20 md:space-y-28 pb-12">
      {/* Hero Section */}
      <Container className="pt-5 md:pt-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tighter leading-[1.1] text-brand-black font-display">
              RHEMA{' '}
              <span className="text-brand-orange">VISUALS</span>{' '}
              <span className="inline text-base sm:text-lg md:text-2xl font-normal tracking-[0.15em] align-baseline ml-2 text-brand-black">
                Ltd
              </span>
            </h1>
            <p className="text-secondary text-sm uppercase tracking-widest mt-4">
              Events • Corporate • Portrait Sessions
            </p>
          </div>
          <p className="text-secondary max-w-xs text-sm rounded-none uppercase tracking-widest">
            <span className="border-b-2 border-brand-orange pb-1">Every</span> shot tells a story.
          </p>
        </div>

        {/* Three Major Categories Showcase */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((pillar) => (
            <Link
              key={pillar.id}
              href={pillar.href}
              className="group relative h-90 md:h-110 overflow-hidden border border-subtle bg-card block rounded-md!"
            >
              <Image
                src={pillar.image}
                alt={pillar.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
                priority
              />
              <div className="absolute inset-x-0 bottom-0 h-3/5 bg-linear-to-t from-black/90 via-black/45 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-6 text-white space-y-2">
                <p className="text-xs font-mono uppercase tracking-widest text-brand-orange">
                  {pillar.subtitle}
                </p>
                <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                  {pillar.title}
                </h2>
                <p className="text-sm text-white/85 line-clamp-2">
                  {pillar.description}
                </p>
                <span className="inline-flex items-center gap-2 text-xs uppercase tracking-widest pt-2 text-white group-hover:text-brand-orange transition-colors">
                  Explore {pillar.title} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </Container>

      {/* Featured Highlight Reel Slider */}
      <Container>
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <h2 className="text-xl sm:text-2xl font-bold text-brand-black">
            Featured <span className="text-brand-orange">Highlights</span>
          </h2>
          <div className="h-px grow mx-4 bg-black/10 dark:bg-white/10 hidden md:block" />
          <span className="text-secondary font-mono text-xs uppercase tracking-widest">
            KAMPALA &amp; BEYOND
          </span>
        </div>
        <div className="overflow-hidden rounded-md shadow-2xl">
          <Slider />
        </div>
      </Container>

      {/* Gallery Section */}
      <section id="work" className="scroll-mt-24">
        <Container>
          <div className="flex items-center justify-between mb-12 flex-wrap gap-4">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">
              Samples of our <span className="text-brand-orange">Work</span>
            </h2>
            <div className="h-px grow mx-4 bg-black/10 dark:bg-white/10 hidden md:block" />
            <span className="text-secondary font-mono text-sm bg-black/5 dark:bg-white/5 px-3 py-1 rounded-full">
              PORTFOLIO &apos;2026
            </span>
          </div>
          <Gallery />
          <div className="flex justify-end mt-10">
            <Link href="/gallery">
              <Button variant="outline" size="md">View More Work →</Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Packages Section */}
      <section className="scroll-mt-24">
        <Container className="max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-brand-black">
              Our <span className="text-brand-orange">Packages</span>
            </h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Choose the perfect plan for your event, corporate project, or portrait session.
            </p>
          </div>

          <div className="flex flex-col gap-8">
            {featuredPackages.map((pkg) => (
              <PackageCard key={pkg.name} package={pkg} />
            ))}
          </div>

          <div className="flex justify-center md:justify-end mt-12">
            <Link href="/packages">
              <Button variant="outline" size="md" className="w-full md:w-auto">
                See All Packages →
              </Button>
            </Link>
          </div>
        </Container>
      </section>

      {/* Video Carousel Section */}
      <section className="bg-black/5 dark:bg-white/5 py-16 md:py-24 border-y border-subtle">
        <Container>
          <div className="max-w-6xl mx-auto text-center space-y-8">
            <h2 className="text-3xl sm:text-4xl font-bold text-brand-black">Videos</h2>
            <p className="text-secondary max-w-lg mx-auto">
              Cinematic storytelling for brands, events, and studio productions.
            </p>
            <VideoCarousel />
          </div>
        </Container>
      </section>

      {/* Contact CTA */}
      <Container>
        <div className="text-center py-12 md:py-20 px-6 rounded-2xl border border-subtle bg-card shadow-sm">
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-brand-black max-w-2xl mx-auto tracking-tight">
            Ready to capture your beautiful moments?
          </h2>
          <Link href="/contact">
            <Button size="lg" className="w-full sm:w-auto px-8">GET IN TOUCH</Button>
          </Link>
        </div>
      </Container>
    </div>
  );
}
