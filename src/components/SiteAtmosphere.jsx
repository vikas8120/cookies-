export default function SiteAtmosphere() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(216,194,160,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(17,57,70,0.09),transparent_35%),linear-gradient(180deg,rgba(255,242,216,1),rgba(255,248,235,1))]" />
      <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-gold/20 blur-3xl motion-safe:animate-[drift_18s_ease-in-out_infinite]" />
      <div className="absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-chocolate/8 blur-3xl motion-safe:animate-[drift_24s_ease-in-out_infinite]" />
      <div className="absolute bottom-[-7rem] left-1/4 h-72 w-72 rounded-full bg-vanilla/30 blur-3xl motion-safe:animate-[drift_20s_ease-in-out_infinite]" />
      <div className="noise-overlay absolute inset-0 opacity-60" />
    </div>
  );
}
