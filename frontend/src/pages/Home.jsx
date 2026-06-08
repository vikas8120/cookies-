import { useEffect, useMemo, useRef } from 'react';
import { ArrowRight, Sparkles, Package, Leaf, Star, Quote } from 'lucide-react';
import { featuredCookies } from '../data/cookiesData';
import { testimonialsData } from '../data/testimonialsData';
import SectionHeading from '../components/SectionHeading';
import { Link } from 'react-router-dom';

function HomeHero() {
  const heroRef = useRef(null);
  const rafRef = useRef(0);
  const targetRef = useRef({ x: 0, y: 0 });
  const heroVideo = '/videos/whatsapp-hero.mp4';
  const heroPoster = '/images/midnight-gold.jpg';

  const floats = useMemo(
    () => [
      { className: 'top-12 left-4 sm:left-8 w-14 h-14 bg-cream/95', multiplier: 10 },
      { className: 'top-20 right-4 sm:right-10 w-20 h-20 bg-vanilla/95', multiplier: 16 },
      { className: 'bottom-16 left-6 sm:left-12 w-12 h-12 bg-caramel/95 hidden sm:block', multiplier: 14 },
      { className: 'bottom-10 right-8 sm:right-20 w-10 h-10 bg-chocolate/90 hidden md:block', multiplier: 20 },
    ],
    [],
  );

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const updateHeroVars = () => {
    rafRef.current = 0;
    const hero = heroRef.current;
    if (!hero) return;
    hero.style.setProperty('--hero-x', targetRef.current.x.toFixed(3));
    hero.style.setProperty('--hero-y', targetRef.current.y.toFixed(3));
  };

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden border-b border-chocolate/10 bg-chocolate drip-divider"
      data-hero=""
      style={{ '--hero-x': 0, '--hero-y': 0 }}
      onMouseMove={(event) => {
        if (window.matchMedia('(pointer: coarse)').matches) return;
        targetRef.current = {
          x: (event.clientX / window.innerWidth - 0.5) * 2,
          y: (event.clientY / window.innerHeight - 0.5) * 2,
        };
        if (!rafRef.current) {
          rafRef.current = requestAnimationFrame(updateHeroVars);
        }
      }}
      onMouseLeave={() => {
        targetRef.current = { x: 0, y: 0 };
        updateHeroVars();
      }}
    >
      <video
        className="absolute inset-0 h-full w-full object-cover opacity-100"
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={heroPoster}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-chocolate/50 via-chocolate/20 to-cream/10" />
      <div className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/2 top-12 h-64 w-64 -translate-x-1/2 rounded-full bg-gold/10"
          style={{
            transform: 'translate3d(calc(var(--hero-x, 0) * 18px), calc(var(--hero-y, 0) * 18px), 0) translateX(-50%)',
          }}
        />
        {floats.map((item) => (
          <div
            key={item.className}
            className={`float-cookie absolute rounded-full ${item.className}`}
            style={{
              transform: `translate3d(calc(var(--hero-x, 0) * ${item.multiplier}px), calc(var(--hero-y, 0) * ${item.multiplier}px), 0)`,
              transition: 'transform 140ms linear',
            }}
          />
        ))}
      </div>
      <div className="section-wrap relative flex min-h-[90vh] items-center">
        <div className="relative z-10 max-w-3xl">
          <p
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-chocolate/10 bg-cream/92 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-gold shadow-sm"
            data-hero-reveal=""
          >
            <Sparkles size={14} /> Tasty bakery
          </p>
          <h1
            className="text-5xl font-black tracking-tight text-white drop-shadow-[0_4px_20px_rgba(59,31,22,0.45)] sm:text-6xl lg:text-7xl"
            data-hero-reveal=""
          >
            Tasty Cookies
            <span className="block text-white/90">Baked for Sweet Moments</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/90 sm:text-lg" data-hero-reveal="">
            Handcrafted premium cookies, curated gift boxes, and cinematic dessert experiences designed to feel as indulgent as they taste.
          </p>
          <div className="mt-8 flex flex-wrap gap-4" data-hero-reveal="">
            <Link
              to="/cookies"
              className="inline-flex items-center gap-2 rounded-full bg-chocolate px-6 py-3 text-sm font-semibold text-white shadow-luxe transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
            >
              Explore Cookies <ArrowRight size={16} />
            </Link>
            <Link
              to="/gift-boxes"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
            >
              Build Gift Box <Package size={16} />
            </Link>
          </div>
          <div className="mt-10 grid max-w-xl grid-cols-3 gap-4" data-stagger-group="">
            {[
              ['48h', 'Fresh demo baking'],
              ['12+', 'Signature flavors'],
              ['5★', 'Tasty presentation'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-3xl border border-white/20 bg-white/15 p-4 shadow-lg"
                data-stagger-item=""
              >
                <p className="text-2xl font-black text-white">{value}</p>
                <p className="mt-2 text-sm text-white/80">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function StoryBlock({ title, text, icon: Icon, ...props }) {
  return (
    <div className="rounded-[2rem] bg-cream p-6 shadow-luxe" {...props}>
      <Icon className="text-gold" />
      <h3 className="mt-4 text-xl font-black text-chocolate">{title}</h3>
      <p className="mt-3 text-sm leading-7 text-chocolate/70">{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <div className="page-fade">
      <HomeHero />

      <section className="section-wrap bg-cream">
        <SectionHeading
          eyebrow="Signature collection"
          title="A polished lineup of premium cookies"
          description="Each cookie is presented like a boutique dessert, with rich textures, elegant badges, and a seamless add-to-cart flow."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3" data-stagger-group="">
          {featuredCookies.map((cookie) => (
            <div key={cookie.id} className="glass-card overflow-hidden rounded-[2rem]" data-stagger-item="">
              <img src={cookie.image} alt={cookie.name} className="h-64 w-full object-cover" loading="lazy" />
              <div className="p-6">
                <p className="text-xs uppercase tracking-[0.3em] text-gold">{cookie.flavor}</p>
                <h3 className="mt-2 text-2xl font-black text-chocolate">{cookie.name}</h3>
                <p className="mt-3 text-sm leading-7 text-chocolate/70">{cookie.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="drip-divider bg-vanilla/60">
        <div className="section-wrap">
          <SectionHeading
            eyebrow="Build your box"
            title="Gift boxes with a luxe finishing touch"
            description="Select a size, curate flavors, and save your creation locally in the browser."
            align="center"
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3" data-stagger-group="">
            <StoryBlock
              icon={Package}
              title="Premium packaging"
              text="Ribbon-ready boxes, soft gold accents, and a clean, warm presentation."
              data-stagger-item=""
            />
            <StoryBlock
              icon={Leaf}
              title="Ingredient story"
              text="Creamy vanilla, rich cocoa, and bright fruit notes with a refined dessert balance."
              data-stagger-item=""
            />
            <StoryBlock
              icon={Star}
              title="Celebration-ready"
              text="Perfect for thoughtful gifting, event tables, and premium dessert moments."
              data-stagger-item=""
            />
          </div>
        </div>
      </section>

      <section className="section-wrap bg-cream">
        <SectionHeading eyebrow="Customer reviews" title="Loved by dessert enthusiasts" align="center" />
        <div className="mt-10 grid gap-6 lg:grid-cols-3" data-stagger-group="">
          {testimonialsData.map((item) => (
            <div key={item.id} className="rounded-[2rem] border border-white/80 bg-white p-6 shadow-luxe" data-stagger-item="">
              <Quote className="text-gold" />
              <p className="mt-5 text-base leading-8 text-chocolate/75">"{item.quote}"</p>
              <div className="mt-6">
                <p className="font-bold text-chocolate">{item.name}</p>
                <p className="text-sm text-chocolate/60">{item.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="drip-divider bg-chocolate text-cream">
        <div className="section-wrap grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div data-reveal="">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Chocolate drip banner</p>
            <h2 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">A luxurious dessert brand, built to feel cinematic.</h2>
            <p className="mt-5 max-w-lg text-sm leading-7 text-cream/80">
              Clean cream spaces, caramel highlights, glass cards, and soft motion keep the experience premium without becoming cluttered.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2" data-stagger-group="">
            {['Magnetic buttons', 'Smooth transitions', 'Cart drawer motion', 'Floating cookie art'].map((item) => (
              <div key={item} className="rounded-[1.7rem] border border-white/10 bg-white/10 p-5" data-stagger-item="">
                <p className="font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-wrap bg-vanilla/35">
        <SectionHeading eyebrow="Gallery preview" title="A sweet visual rhythm" align="center" />
        <div className="mt-10 grid gap-4 md:grid-cols-4" data-stagger-group="">
          {featuredCookies.map((cookie, index) => (
            <div
              key={cookie.id}
              className={`overflow-hidden rounded-[2rem] ${index === 0 ? 'md:col-span-2 md:row-span-2' : ''}`}
              data-stagger-item=""
            >
              <img src={cookie.image} alt={cookie.name} className="h-full min-h-60 w-full object-cover" loading="lazy" />
            </div>
          ))}
        </div>
      </section>

      <section className="section-wrap bg-vanilla/40 pb-32">
        <div className="rounded-[2.4rem] bg-white p-8 text-center shadow-luxe" data-reveal="">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Newsletter</p>
          <h2 className="mt-3 text-3xl font-black text-chocolate">Stay close to the bakery</h2>
          <p className="mt-4 text-sm text-chocolate/70">Use the contact page to send a demo message or ask for a custom box.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center rounded-full bg-chocolate px-6 py-3 text-sm font-semibold text-white shadow-luxe transition-transform duration-300 ease-out hover:-translate-y-0.5 hover:scale-[1.01]"
            >
              Contact Kriscel Cookies
            </Link>
            <Link to="/gallery" className="rounded-full border border-chocolate/10 bg-cream px-6 py-3 text-sm font-semibold transition-transform duration-300 ease-out hover:-translate-y-0.5">
              View gallery
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
