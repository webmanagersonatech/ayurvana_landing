import { Card, Photo, Reveal } from "./ui";

const items = [
  ["Skin and body", "Herbal moisturiser · Herbal face wash · Organic skin care · Abhyanga and hair oils"],
  ["Colour, naturally", "Herbal hair dye · Herbal nail paint · Natural pigment kits from Sona Gramam"],
  ["Practice", "Non synthetic yoga wear · Natural fibre yoga mats · Oil pulling and tongue cleaning kits"],
  ["Health care", "Classical Ayurvedic formulations · Herbal teas and churnas · Prescribed take home kits"],
  ["From the bazaar", "Konganapuram and Yellamballi sarees · Ooty oils · Channapatna toys"],
  ["Made by you", "Your own pottery, prints and canvases, packed and shipped home"],
];

export default function ProShop() {
  return (
    <section id="proshop" className="py-20 lg:py-28 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <Photo src="pro-shop.jpg" alt="Ayurvana Pro Shop display" className="h-[340px] lg:h-[560px]" />
        </Reveal>
        <Reveal delay={0.1}>
          <span className="text-xs font-semibold tracking-[0.25em] uppercase text-forest-light">The Pro Shop</span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-[1.12] mt-4">
            What you use here, you can keep using at home.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-text-muted leading-relaxed">
            Everything in the Pro Shop has first been used in our treatment rooms, our yoga shalas and our kitchen.
            Organic, herbal and free of synthetic ingredients wherever the craft allows. A stay should not end at the gate.
          </p>
          <div className="grid sm:grid-cols-2 gap-4 mt-8">
            {items.map(([t, d]) => (
              <Card key={t} title={t}>{d}</Card>
            ))}
          </div>
          <a href="/products" className="btn-outline mt-8">Browse products ↗</a>
        </Reveal>
      </div>
    </section>
  );
}
