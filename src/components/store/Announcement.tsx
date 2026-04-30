const items = [
  "Complimentary shipping on orders over $200",
  "New Arrivals — The Atelier Collection",
  "Members earn 5% back on every order",
  "Crafted in limited quantities",
];

const Announcement = () => (
  <div className="bg-primary text-primary-foreground overflow-hidden">
    <div className="flex whitespace-nowrap py-2.5 marquee-track">
      {[...items, ...items, ...items, ...items].map((t, i) => (
        <span key={i} className="eyebrow !text-primary-foreground/80 mx-10 flex-shrink-0">
          {t} <span className="mx-6 opacity-40">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Announcement;
