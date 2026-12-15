import { AnimatePresence, motion, type Variants } from "framer-motion";
import { useEffect, useState } from "react";
import { Card, IMG, Photo, Reveal } from "./ui";

const workshops = [
  ["The workshops", "Pottery, weaving, painting, sculpting, embroidery and block printing, taught at the bench by people who do it for a living. Guests do not watch. They sit at the wheel."],
  ["The cart yard", "Bullock carts meet you at the gate and carry you to reception; later they take you through the farms at golden hour, at the pace the land was meant to be seen."],
  ["The bazaar", "Artisans from Salem district and beyond are invited to sell here and, where they are willing, to teach. Sarees, oils, toys and whatever else the season brings."],
];

const memories = [
  ["Wet clay", "The first thing a child in a Tamil village learns to make is a pot. The wheel here is the same wheel, turned by the same potter’s family."],
  ["The bullock cart", "Four kilometres in an hour and nobody minds. Guests climb on to be polite and come back asking when the next one leaves."],
  ["The kolam", "Rice flour between finger and thumb, a pattern learnt from a grandmother, drawn at the threshold each morning before the sun."],
  ["A banana leaf", "Eaten with the right hand off a leaf cut that morning, as every meal here was eaten before plates arrived."],
  ["Paper boats", "The pond after rain, and the oldest game in the country. There is no instructor for this one and never was."],
  ["The loom", "A treadle, a shuttle and a rhythm that must be found rather than taught. An hour of it leaves most guests unwilling to stop."],
];

const crafts = [
  ["Pottery", "Terracotta on the wheel, fired on site. The village potter teaches the centring; the rest is patience. Whatever survives the kiln goes home with you."],
  ["Weaving", "A handloom session with weavers from the Salem saree belt. A morning gives you a bookmark’s width of cloth; a week, a table runner."],
  ["Painting", "Natural pigments, folk forms and open air easels by the pond. No experience is assumed, and none is required."],
  ["Sculpting", "Clay and stone under a master’s eye, in the cool of the workshop. Slow work, which is rather the point."],
  ["Embroidery", "Slow needlework that steadies the breath, taught in the afternoon while the body rests from treatment."],
  ["Block printing", "Carved wooden blocks, vegetable dye and cloth to take home. The printing table is the children’s favourite."],
];

const artisans = [
  ["Konganapuram sarees", "The handloom weavers of Salem’s saree belt, whose soft cotton and silk cotton sarees have been woven on pit looms for generations."],
  ["Yellamballi sarees", "The district’s cotton tradition, lighter and plainer than its silk, woven for everyday wear and sold by the weavers themselves."],
  ["Ooty oil blenders", "Eucalyptus, lemongrass and cold pressed oils from the Nilgiris, the same oils that go into our treatment rooms."],
  ["Channapatna toys", "Lacquered wooden toys from Karnataka, turned on a lathe and coloured with vegetable dye. Safe for the smallest hands."],
  ["[Artisan group]", "[One line on the craft and where it comes from. Athangudi tile makers of Chettinad, whose tiles floor the cottages, would sit well here.]"],
  ["[Artisan group]", "[One line on the craft and where it comes from.]"],
];

// one shared item style, so every slide has the same headings and lines
function Item({ title, description }: { title: string; description: string }) {
  return (
    <div className="border-t border-gold/40 pt-4">
      <h3 className="font-serif text-2xl">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-text-muted">{description}</p>
    </div>
  );
}

const slides = [
  {
    eyebrow: "Sona Gramam · The art village",
    title: "Rural India, not as a view from the window but as a walk back in time.",
    lead: "Sona Gramam is a village within the village: open workshops, a cart yard and a bazaar where the craft traditions of the region are practised, taught and sold. It sits inside a treatment village rather than beside one on purpose. The mind rests when the hands are busy, and our physicians write craft into the programme the way they write Shirodhara.",
    image: "sona-gramam.jpg",
    alt: "Sona Gramam artisan village",
    body: (
      <>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {workshops.map(([title, description]) => (
            <Card key={title} title={title}>
              {description}
            </Card>
          ))}
        </div>

        {/* Same 3-column grid and gap as the cards, so the edges line up */}
        <div className="mt-12 grid gap-4 border-t border-gold/40 pt-8 pb-12 md:grid-cols-3">
          <h3 className="font-serif text-2xl leading-snug lg:text-3xl">
            Why craft is <em className="text-gold">on the prescription</em>
          </h3>
          <p className="max-w-2xl text-base leading-relaxed text-text-muted md:col-span-2">
            An hour at the loom lowers the pulse as surely as an hour on the table.
            It is also the part of the day guests write home about.
          </p>
        </div>
      </>
    ),
  },
  {
    eyebrow: "Sona Gramam · A walk back in time",
    title: "A day in the village and most guests are eight years old again.",
    lead: "Guests walk into Sona Gramam for the crafts and stay for something they were not looking for. The wheel, the loom, the cart and the clay belong to a childhood most Indians half remember and most adults have not touched in thirty years. Picking them up again is a particular kind of quiet: the hands know what to do, the mind stops supervising, and a person who arrived braced for the next thing finds they have stopped bracing.",
    image: "rooms-balcony.jpg",
    alt: "Terracotta village house with a pillared verandah",
    body: (
      <>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {memories.map(([title, description]) => (
            <Item key={title} title={title} description={description} />
          ))}
        </div>

        <div className="mt-10 border border-gold/40 bg-gold/10 p-6 md:p-8">
          <p className="text-xs uppercase tracking-[0.2em] text-gold">Pillar four</p>
          <h3 className="mt-2 font-serif text-3xl">Mindset engineering</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-muted">
            The deliberate work of changing how a guest thinks, sleeps, eats and
            reacts, so that the good of the stay outlives the stay. It is the pillar
            that decides whether the other nine hold, and our physicians prescribe it
            as carefully as they prescribe oil. Much of it happens here rather than in
            a consulting room: in the workshops the hands take over and the inner
            commentary goes quiet, which is the state the texts describe and the one
            that no amount of being told to relax will produce. Guests leave Sona
            Gramam not merely rested but reset, and the reset is what they take home.
          </p>
        </div>

        <div className="mt-10 grid gap-8 border-t border-gold/40 pt-8 pb-12 md:grid-cols-2">
          <div>
            <h3 className="font-serif text-2xl">For guests from abroad</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Sona Gramam is the part of the stay that explains the rest. It is not a
              performance arranged for visitors but the working craft of Salem
              district, in the hands of the families who practise it. Guests come for
              the treatment and go home talking about the loom.
            </p>
          </div>
          <div>
            <h3 className="font-serif text-2xl">Built from what grows here</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-muted">
              Sona Gramam was built, after research and study, mostly from materials
              naturally available within reach of the site: laterite, lime, timber,
              thatch, jute and terracotta. The buildings stay cool without machinery
              and will weather as the village around them weathers.
            </p>
          </div>
        </div>
      </>
    ),
  },
  {
    eyebrow: "Sona Gramam · The crafts",
    title: "Six crafts of the region, taught at the bench rather than admired from behind a rope.",
    lead: "Each workshop is open every day and led by a practising artisan. Guests pick one craft for the length of the stay or wander between them; children of eight and above are welcome at all six with a parent.",
    image: "amphitheatre.jpg", // add this photo to /images/ayurvana
    alt: "Red village house with steps and a long verandah",
    body: (
      <>
        <div className="mt-10 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {crafts.map(([title, description]) => (
            <Item key={title} title={title} description={description} />
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-gold/40 pt-6 pb-12 md:flex-row md:items-end md:justify-between">
          <p className="max-w-sm font-serif text-2xl italic text-gold">
            Whatever you make is packed and shipped home by the Pro Shop.
          </p>
          <p className="max-w-xs text-xs leading-relaxed text-text-muted md:text-right">
            Workshops included in the stay; materials for larger pieces charged at cost. [confirm]
          </p>
        </div>
      </>
    ),
  },
  {
    eyebrow: "Sona Gramam · The artisans and the bazaar",
    title: "Makers from the region are invited to sell here, and to teach.",
    lead: "The bazaar is the part of Sona Gramam that belongs to the countryside around it. Artisans set up on [market day] to sell what they make, and the best of them stay to teach it in the workshops. Guests buy directly from the maker. [confirm commission arrangement]",
    image: "dining-tables.jpg", // add this photo to /images/ayurvana
    alt: "Sunlit courtyard hall with long wooden tables and benches",
    body: (
      <>
        <div className="mt-10 grid gap-x-8 gap-y-6 md:grid-cols-2">
          {artisans.map(([title, description], i) => (
            <Item key={i} title={title} description={description} />
          ))}
        </div>

        <p className="mt-12 max-w-2xl border-t border-gold/40 pt-6 pb-12 font-serif text-2xl italic text-gold">
          Everything sold in the bazaar is also stocked at the Pro Shop, so a saree
          seen on market day can still be bought on the day you leave.
        </p>
      </>
    ),
  },
];

const arrowClass =
  "flex h-11 w-11 items-center justify-center rounded-full border border-gold/60 text-lg transition-colors duration-300 hover:bg-gold hover:text-white";

// direction: 1 = right arrow, -1 = left arrow
const slideMotion: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: 60 * direction }),
  center: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  },
  exit: (direction: number) => ({
    opacity: 0,
    x: -60 * direction,
    transition: { duration: 0.5, ease: [0.4, 0, 1, 1] },
  }),
};

export default function SonaGramam() {
  const [[index, direction], setPage] = useState([0, 1]);
  const slide = slides[index];

  const go = (step: number) =>
    setPage(([current]) => [(current + step + slides.length) % slides.length, step]);

  // load all photos early so they do not pop in during the animation
  useEffect(() => {
    slides.forEach(({ image }) => {
      new Image().src = `${IMG}/${image}`;
    });
  }, []);

  return (
    <section id="gramam" className="overflow-hidden bg-cream pt-8">
      <Reveal className="mx-auto max-w-7xl px-6">
        <div className="relative">
          {/* controls stay still while the slide moves */}
          <div className="mb-6 flex items-center gap-4 md:absolute md:right-0 md:top-0 md:z-10 md:mb-0">
            <button type="button" onClick={() => go(-1)} aria-label="Previous slide" className={arrowClass}>
              ←
            </button>
            <span className="min-w-12 text-center text-sm tabular-nums text-text-muted" aria-live="polite">
              {index + 1} / {slides.length}
            </span>
            <button type="button" onClick={() => go(1)} aria-label="Next slide" className={arrowClass}>
              →
            </button>
          </div>

          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              variants={slideMotion}
              initial="enter"
              animate="center"
              exit="exit"
            >
              {/* eyebrow + title stay narrow so they clear the controls */}
              <div className="section-head max-w-3xl md:max-w-[calc(100%-14rem)] lg:max-w-3xl">
                <span className="section-label">{slide.eyebrow}</span>
                <h2 className="section-title mt-3">{slide.title}</h2>
              </div>

              {/* lead sits outside the capped block so it can run the full 7xl width */}
              <p className="section-lead mt-4 w-full !max-w-7xl">{slide.lead}</p>

              <Photo
                src={slide.image}
                alt={slide.alt}
                caption="Sona Gramam"
                className="h-72 md:h-96 lg:h-[32rem]"
              />
              {slide.body}
            </motion.div>
          </AnimatePresence>
        </div>
      </Reveal>
    </section>
  );
}