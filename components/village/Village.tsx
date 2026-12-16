import { Photo, Reveal, SectionHead } from "./ui";

// Change each file name to match your real photo.
const spaces = [
  { title: "The treatment courtyards", text: "Open to the sky through perforated brick, with consultation and treatment rooms in tents.", src: "treatment_block_01.webp", alt: "Treatment courtyard with perforated brick walls" },
  { title: "Prana Shala", text: "The yoga and breathwork pavilion, with aerial yoga and a gymnasium alongside.", src: "treatment_room_interior_01.webp", alt: "Prana Shala yoga pavilion" },
  { title: "The dining hall", text: "Ten thousand square feet under a jute canopy, serving Sattvic food.", src: "dining_block_interior_01.webp", alt: "Dining hall under a jute canopy" },
  { title: "The amphitheatre", text: "Stepped lawns around a stone stage, for morning yoga and weekly talks.", src: "stone_pitching.webp", alt: "Stepped lawns around a stone stage" },
  { title: "Rooms and cottages", text: "Eighteen rooms in a two storey block by the water, and private cottages with open air baths.", src: "cottages_luxury_room_01.webp", alt: "Cottages beside the water" },
  { title: "The pond and the track", text: "A natural pond with a boat, and 1.5 km of jogging track through the trees.", src: "pond_03.webp", alt: "Natural pond with a boat" },
  { title: "Sona Gramam", text: "The art village: workshops, bullock carts and the artisan bazaar.", src: "sona-gramam.jpg", alt: "Artisan bazaar at Sona Gramam" },
  { title: "The Pro Shop", text: "Everything used in the treatment rooms, to take home.", src: "pro-shop.jpg", alt: "Shelves in the Pro Shop" },
];

// Large-screen widths: each row adds up to 4 columns, so no holes.
const wide = [true, false, false, false, false, true, true, true];

export default function Village() {
  return (
    <section id="village" className="pb-12 lg:pb-16 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead eyebrow="The village" lead="">
          Laterite walls, jute canopies, black steel and a great deal of green. Built the way the region has always built.
        </SectionHead>

        <Reveal>
          <Photo
            src="sona-entrance.webp"
            alt="Aerial view of the Ayurvana village masterplan"
            className="h-[280px] sm:h-[420px] lg:h-[560px] !rounded-none [&_*]:!rounded-none"
          />
        </Reveal>

        <div className="mt-8 max-w-2xl">
          <h3 className="font-serif text-3xl lg:text-4xl leading-tight">
            Eight places. One connected rhythm.
          </h3>
          <p className="text-text-muted text-sm leading-relaxed mt-4">
            Eighteen rooms, ten thousand square feet of dining, a track through the trees and a stage under the stars.
          </p>
        </div>

        {/* Edge-to-edge photo mosaic with text on the photos */}
        <ul id="village-spaces" className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4">
          {spaces.map((s, i) => (
            <li key={s.title} className={`relative h-[320px] lg:h-[360px] overflow-hidden ${wide[i] ? "lg:col-span-2" : ""}`}>
              <Photo src={s.src} alt={s.alt} className="!h-full w-full object-cover !rounded-none [&_*]:!rounded-none" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/70 to-transparent px-5 pb-5 pt-16 text-white">
                <h4 className="font-serif text-2xl leading-snug">{s.title}</h4>
                <p className="mt-1 text-sm leading-relaxed max-w-md">{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}