import { useMemo } from 'react';
import { flavorsData } from '../data/flavorsData';
import SectionHeading from '../components/SectionHeading';
import { useShop } from '../context/ShopContext';

export default function Flavors() {
  const { themeChoice, setThemeChoice, pushToast } = useShop();
  const active = useMemo(() => flavorsData.find((item) => item.name === themeChoice) ?? flavorsData[0], [themeChoice]);

  return (
      <div className={`page-fade transition-colors duration-700 ${active.name === 'Chocolate' ? 'bg-cream' : 'bg-vanilla/30'}`}>
        <section className="section-wrap">
        <SectionHeading
          eyebrow="Flavors"
          title="An interactive flavor wheel"
          description="Each flavor softly shifts the visual mood while keeping the brand palette polished and premium."
        />
        <div className="mt-10 rounded-[2.4rem] bg-white p-6 shadow-luxe">
          <p className="text-sm font-semibold text-gold">Active mood</p>
          <div className={`mt-4 rounded-[2rem] bg-gradient-to-br ${active.tone} p-8 text-white`}>
            <p className="text-xs uppercase tracking-[0.35em] opacity-80">Kriscel Cookies flavor story</p>
            <h2 className="mt-3 text-4xl font-black">{active.name}</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 opacity-90">{active.note}</p>
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4" data-stagger-group>
          {flavorsData.map((item) => (
            <button
              key={item.name}
              onClick={() => {
                setThemeChoice(item.name);
                pushToast(`${item.name} selected as the active flavor mood.`, 'success');
              }}
              data-stagger-item=""
              className={`rounded-[2rem] border p-5 text-left shadow-sm transition-transform duration-300 ease-out hover:-translate-y-1 ${
                themeChoice === item.name ? 'border-chocolate bg-chocolate text-cream' : 'border-chocolate/10 bg-cream'
              }`}
            >
              <div className={`h-2 rounded-full bg-gradient-to-r ${item.tone}`} />
              <h3 className="mt-4 text-xl font-black">{item.name}</h3>
              <p className={`mt-2 text-sm leading-7 ${themeChoice === item.name ? 'text-cream/80' : 'text-chocolate/70'}`}>
                {item.note}
              </p>
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-[2.4rem] border border-white/70 bg-cream/90 p-8 shadow-luxe">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Ingredient particles</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-stagger-group>
            {['Cocoa dust', 'Vanilla cream', 'Caramel ribbons', 'Sugar sparkle'].map((item, index) => (
              <div
                key={item}
                className="rounded-[1.8rem] bg-cream p-5 text-sm font-semibold text-chocolate shadow-inner transition-transform duration-300 ease-out hover:-translate-y-0.5"
                data-stagger-item=""
                data-float=""
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
