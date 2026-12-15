import PageShell from "../../components/village/PageShell";
import { Healing, Spa, Pillars, SheHealth, Prana } from "../../components/village";

export default function Page() {
  return (
    <PageShell
      title="Wellness at Ayurvana | Ayurveda, Spa, She Health & Yoga in Salem"
      description="Physician led programmes on ten pillars of care, She Health and pranayama at the Prana Shala. Predominantly Ayurvedic, entirely personal."
      bgImage="/images/bg.webp"
      eyebrow="Heal · Restore · Rest"
      heading={<>Wellness at <span className="italic text-gold-light">Ayurvana</span></>}
    >
      <Healing />
      <Spa />
      <Pillars />
      <SheHealth />
      <Prana />
    </PageShell>
  );
}
