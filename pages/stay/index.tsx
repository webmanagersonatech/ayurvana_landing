import PageShell from "../../components/village/PageShell";
import { Stay, Children } from "../../components/village";
import FAQ from "../../components/FAQ";

export default function Page() {
  return (
    <PageShell
      title="Stay at Ayurvana | Rooms, Cottages & Tariff in Salem"
      description="Rooms, private cottages, She Room and He Room, the Ayurvana tariff, and children aged eight and above welcome."
         bgImage="/images/ayurvana/rooms-standard.jpg"
      eyebrow="Rooms & cottages"
      heading={<>Stay at <span className="italic text-gold-light">Ayurvana</span></>}
    >
      <Stay />
      <Children />
      <div>
        <FAQ />
      </div>
    </PageShell>
  );
}
