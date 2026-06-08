import SectionHeading from '../components/SectionHeading';
import GiftBoxBuilder from '../components/GiftBoxBuilder';
import { useShop } from '../context/ShopContext';

export default function GiftBoxes() {
  const { savedBox } = useShop();

  return (
    <div className="page-fade">
      <section className="section-wrap">
        <SectionHeading
          eyebrow="Gift boxes"
          title="Build a box with premium pacing"
          description="Choose a size, mix flavors, and store the result locally as a demo gift concept."
        />
        <div className="mt-10">
          <GiftBoxBuilder />
        </div>

        {savedBox && (
          <div className="mt-10 rounded-[2.4rem] bg-white p-6 shadow-luxe" data-reveal="">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Saved box preview</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {savedBox.items.map((item) => (
                <span key={item.id} className="rounded-full bg-cream px-4 py-2 text-sm font-semibold text-chocolate">
                  {item.name}
                </span>
              ))}
            </div>
            <p className="mt-4 text-sm text-chocolate/70">
              Size: {savedBox.size} cookies · Estimated total: ${savedBox.price}
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
