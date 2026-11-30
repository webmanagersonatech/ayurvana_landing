import { Photo, Reveal, SectionHead } from "./ui";

const spaces = [
  ["The treatment courtyards", "Open to the sky through perforated brick, with consultation and treatment rooms in tents."],
  ["Prana Shala", "The yoga and breathwork pavilion, with aerial yoga and a gymnasium alongside."],
  ["The dining hall", "Ten thousand square feet under a jute canopy, serving Sattvic food."],
  ["The amphitheatre", "Stepped lawns around a stone stage, for morning yoga and weekly talks."],
  ["Rooms and cottages", "Eighteen rooms in a two storey block by the water, and private cottages with open air baths."],
  ["The pond and the track", "A natural pond with a boat, and 1.5 km of jogging track through the trees."],
  ["Sona Gramam", "The art village: workshops, bullock carts and the artisan bazaar."],
  ["The Pro Shop", "Everything used in the treatment rooms, to take home."],
];

export default function Village() {
  return (
    <section id="village" className="pb-20 lg:pb-28 bg-cream-light">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHead
          eyebrow="The village"
          lead=""
        >
          Laterite walls, jute canopies, black steel and a great deal of green. Built the way the region has always built.
        </SectionHead>

        <Reveal>
          <Photo
            src="sona-entrance.jpg"
            alt="Aerial view of the Ayurvana village masterplan"
            className="h-[280px] sm:h-[420px] lg:h-[520px]"
          />
        </Reveal>

        <div className="mt-16 max-w-2xl">
          <h3 className="font-serif text-3xl lg:text-4xl leading-tight">
            Eight places. One connected rhythm.
          </h3>
          <p className="text-text-muted text-sm leading-relaxed mt-4">
            Eighteen rooms, ten thousand square feet of dining, a track through the trees and a stage under the stars.
          </p>
        </div>

        {/* Two-column ruled list: numeral, then bold name running into its description */}
        <ol id="village-spaces" className="mt-10 grid sm:grid-cols-2 gap-x-10 lg:gap-x-14">
          {spaces.map(([title, text], i) => (
            <li key={title} className="border-t border-[#cdbb9f] py-5 flex gap-5 sm:gap-6">
              <span
                aria-hidden="true"
                className="font-serif text-[1.65rem] leading-none text-[#b5593c] w-9 shrink-0 pt-0.5"
                style={{ fontVariantNumeric: "oldstyle-nums" }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="text-[#4a3b2f] leading-[1.7]">
                <strong className="font-semibold text-[#2f2419]">{title}.</strong> {text}
              </p>
            </li>
          ))}
        </ol>
        <div className="border-t-2 border-[#b5593c]" />
      </div>
    </section>
  );
}