import SectionHeading from '../components/SectionHeading';
import { CheckCircle2, ChefHat, Sparkles } from 'lucide-react';

const timeline = [
  ['01', 'Recipe crafting', 'Balancing cocoa depth, butter richness, and texture.'],
  ['02', 'Small-batch bake', 'Fresh batches prepared in a warm pastry style.'],
  ['03', 'Finishing touches', 'Gold dust, soft glazes, and packaging with elegance.'],
];

const chefs = [
  ['Nia', 'Head Pastry Chef'],
  ['Arjun', 'Chocolate Specialist'],
  ['Leena', 'Packaging Director'],
];

export default function About() {
  return (
    <div className="page-fade">
      <section className="section-wrap">
        <SectionHeading
          eyebrow="About Kriscel Cookies"
          title="A bakery brand with editorial polish"
          description="Kriscel Cookies is imagined as a tasty dessert label with a warm handcrafted soul."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="overflow-hidden rounded-[2.2rem] bg-white p-6 shadow-luxe" data-reveal>
            <img
              src="/images/midnight-gold.jpg"
              alt="Kriscel Cookies bakery story"
              className="h-[30rem] w-full rounded-[1.8rem] object-cover"
              loading="eager"
            />
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm font-semibold text-chocolate">Freshly baked moments</p>
              <p className="text-xs uppercase tracking-[0.3em] text-gold">Kriscel Cookies</p>
            </div>
          </div>
          <div className="space-y-5">
            <div className="rounded-[2rem] bg-white p-6 shadow-luxe" data-reveal>
              <Sparkles className="text-gold" />
              <h3 className="mt-4 text-2xl font-black text-chocolate">Warm without feeling plain</h3>
              <p className="mt-3 text-sm leading-7 text-chocolate/70">
                The brand direction mixes soft cream spaces, warm chocolate tones, and bright accents so the experience feels premium but welcoming.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3" data-stagger-group="">
              {timeline.map(([step, title, text]) => (
                <div key={step} className="rounded-[1.8rem] bg-white p-5 shadow-luxe" data-stagger-item="">
                  <p className="text-xs font-black uppercase tracking-[0.35em] text-gold">{step}</p>
                  <h4 className="mt-3 font-bold text-chocolate">{title}</h4>
                  <p className="mt-2 text-sm leading-7 text-chocolate/70">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-vanilla/60">
        <div className="section-wrap">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div data-reveal>
              <p className="text-xs uppercase tracking-[0.35em] text-gold">Quality promise</p>
              <h2 className="mt-3 text-4xl font-black text-chocolate">Ingredient-first, presentation-led.</h2>
              <div className="mt-6 space-y-4 text-sm leading-7 text-chocolate/70">
                <p className="inline-flex items-start gap-3">
                  <CheckCircle2 className="mt-1 text-gold" size={18} />
                  Balanced sweetness, rich butter notes, and thoughtful textures.
                </p>
                <p className="inline-flex items-start gap-3">
                  <CheckCircle2 className="mt-1 text-gold" size={18} />
                  Premium packaging and gift-ready finishing details.
                </p>
                <p className="inline-flex items-start gap-3">
                  <CheckCircle2 className="mt-1 text-gold" size={18} />
                  An experience designed to look as elevated on mobile as it does on desktop.
                </p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-3" data-stagger-group="">
              {chefs.map(([name, role]) => (
                <div key={name} className="rounded-[2rem] bg-cream p-5 shadow-luxe" data-stagger-item="">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-chocolate text-cream">
                    <ChefHat />
                  </div>
                  <h3 className="mt-4 text-lg font-black text-chocolate">{name}</h3>
                  <p className="text-sm text-chocolate/60">{role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
