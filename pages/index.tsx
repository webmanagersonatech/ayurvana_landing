import Head from "next/head";

import Hero from "../components/Hero";
import About from "../components/About";
import QuoteBand from "../components/QuoteBand";
import HowItWorks from "../components/HowItWorks";
import WellnessExperience from "../components/WellnessExperience";

import Packages from "../components/Packages";
import Testimonials from "../components/Testimonials";
import Blog from "../components/Blog";


import SpaExperience from "../components/SpaExperience";
import FAQ from "../components/FAQ";
import { StatBand, Explore } from "../components/village";
import PillarsWheel from "../components/PillarsWheel";


export default function Home() {
  return (
    <>
      <Head>
        {/* Primary SEO */}
        <title>Ayurvana | A village for the body, the mind and the hands, Salem</title>
        <meta
          name="description"
          content="Ayurvana, a Sona Health and Wellness Initiative: a treatment village in Salem district, Tamil Nadu. Physician led programmes on ten pillars of care, Sattvic dining, and the craft traditions of Sona Gramam."
        />
        <meta name="keywords" content="Ayurvana, Ayurveda Salem, naturopathy, Panchakarma, Sona Gramam, Sattvic dining, treatment village, Tamil Nadu" />
        <meta name="author" content="Ayurvana Ayurveda" />
        <meta name="robots" content="index, follow" />
        <link rel="canonical" href="https://ayurvanaindia.com/" />

        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://ayurvanaindia.com/" />
        <meta property="og:title" content="Ayurvana | A village for the body, the mind and the hands" />
        <meta
          property="og:description"
          content="Ayurveda, naturopathy and the craft traditions of rural Tamil Nadu. Predominantly Ayurvedic. Entirely personal."
        />
        <meta property="og:image" content="https://ayurvanalanding.vercel.app/images/Ayurvana.webp" />
        <meta property="og:locale" content="en_IN" />
        <meta property="og:site_name" content="Ayurvana Ayurveda" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Ayurvana | A village for the body, the mind and the hands" />
        <meta name="twitter:description" content="Physician led Ayurvedic and naturopathic programmes in a village built for the body, the mind and the hands." />
        <meta name="twitter:image" content="https://ayurvanalanding.vercel.app/images/Ayurvana.webp" />

        {/* Schema.org structured data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "HealthAndBeautyBusiness",
              name: "Ayurvana Ayurveda",
              description:
                "A treatment village in Salem district offering physician led Ayurvedic, naturopathic and physiotherapy programmes, with Sattvic dining and an art village.",
              url: "https://ayurvanaindia.com",
              telephone: "+91-9442700366",
              email: "info@ayurvanaindia.com",
              address: {
                "@type": "PostalAddress",
                streetAddress: "Sona Valliappa Campus, Attayampatti - Kakapalayam Rd, Kandarkulamanickam",
                addressLocality: "Salem",
                addressRegion: "Tamil Nadu",
                postalCode: "637504",
                addressCountry: "IN",
              },
              openingHours: "Mo-Sa 08:00-20:00",
              priceRange: "₹₹",
              image: "https://ayurvanalanding.vercel.app/images/Ayurvana.webp",
              sameAs: [
                "https://facebook.com/Ayurvana",
                "https://instagram.com/Ayurvana",
              ],
            }),
          }}
        />
      </Head>



      <main>
        <Hero />
        <About />

        <div
          className="relative bg-fixed bg-center bg-cover"
          style={{
            backgroundImage:
              "url('/images/ayurvana/entrance.jpg')",
          }}
        >
          {/* Darker overlay */}
          <div className="absolute inset-0 bg-black/60 z-[5]" />

          {/* Ayurvedic Corner Decorations - Compact */}
          {['top-left', 'top-right', 'bottom-left', 'bottom-right'].map((pos) => {
            const positions = {
              'top-left': 'top-4 left-4',
              'top-right': 'top-4 right-4',
              'bottom-left': 'bottom-4 left-4',
              'bottom-right': 'bottom-4 right-4',
            };
            const rotate = {
              'top-left': 'rotate-0',
              'top-right': 'rotate-90',
              'bottom-left': 'rotate-270',
              'bottom-right': 'rotate-180',
            };
            return (
              <div key={pos} className={`absolute ${positions[pos]} z-20 ${rotate[pos]}`}>
                <div className="w-12 h-12 relative">
                  <div className="absolute inset-0 border-2 border-gold/30 rounded-tl-2xl"></div>
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-gold/50 rounded-tl-lg"></div>
                  <div className="absolute top-1 left-1 w-3 h-3 border-t-2 border-l-2 border-gold/40 rounded-tl-md"></div>
                  <div className="absolute top-3 left-3 w-1.5 h-1.5 bg-gold/40 rounded-full"></div>
                </div>
              </div>
            );
          })}

          {/* Content */}
          <div className="relative z-10">
       
            <WellnessExperience />
          </div>
        </div>



        <StatBand />
        <PillarsWheel />
        <Explore />


        

        <Packages />

        <Testimonials />
        <Blog />


        {/* <SpaExperience /> */}
        
       
      </main>


    </>
  );
}

// ════════════════════════════════════════════════════════════════════
//  CLIENT-STYLE HOME VERSION (hero + philosophy + journey + explore +
//  testimonials) — kept for reference, commented out (not removed).
//  Components are still in components/client/.
// ════════════════════════════════════════════════════════════════════
// import Head from "next/head";
//
// /* Hero: the ORIGINAL (previous) hero design, as requested. */
// import Hero from "../components/Hero";
// /* Everything below the hero: current (client) design. Full sections live on subpages. */
// import Philosophy from "../components/client/Philosophy";
// import Journey, { JourneyShortcuts } from "../components/client/Journey";
// import Testimonials from "../components/Testimonials";
// import { StatBand, Explore } from "../components/village";
//
// export default function Home() {
//   return (
//     <>
//       <Head>
//         {/* Primary SEO */}
//         <title>Ayurvana Ayurveda | Holistic Healing & Wellness in salem</title>
//         <meta
//           name="description"
//           content="Experience authentic Ayurvedic healing at Ayurvana — a serene wellness sanctuary in salem offering Panchakarma, Shirodhara, Abhyanga, and personalised holistic treatments."
//         />
//         <meta name="keywords" content="Ayurveda salem, Ayurvedic treatment, Panchakarma, Shirodhara, holistic healing, wellness spa, Ayurvana, herbal therapy" />
//         <meta name="author" content="Ayurvana Ayurveda" />
//         <meta name="robots" content="index, follow" />
//         <link rel="canonical" href="https://ayurvanaindia.com/" />
//
//         {/* Open Graph */}
//         <meta property="og:type" content="website" />
//         <meta property="og:url" content="https://ayurvanaindia.com/" />
//         <meta property="og:title" content="Ayurvana Ayurveda | Holistic Healing & Wellness in Slem" />
//         <meta
//           property="og:description"
//           content="Experience authentic Ayurvedic healing at Ayurvana — personalised treatments for mind, body & spirit. Book your consultation today."
//         />
//         <meta property="og:image" content="https://ayurvanalanding.vercel.app/images/Ayurvana.webp" />
//         <meta property="og:locale" content="en_IN" />
//         <meta property="og:site_name" content="Ayurvana Ayurveda" />
//
//         {/* Twitter Card */}
//         <meta name="twitter:card" content="summary_large_image" />
//         <meta name="twitter:title" content="Ayurvana Ayurveda | Holistic Healing & Wellness" />
//         <meta name="twitter:description" content="Authentic Ayurvedic treatments in salem. Personalised care for mind, body & spirit." />
//         <meta name="twitter:image" content="https://ayurvanalanding.vercel.app/images/Ayurvana.webp" />
//
//         {/* Schema.org structured data */}
//         <script
//           type="application/ld+json"
//           dangerouslySetInnerHTML={{
//             __html: JSON.stringify({
//               "@context": "https://schema.org",
//               "@type": "HealthAndBeautyBusiness",
//               name: "Ayurvana Ayurveda",
//               description:
//                 "Authentic Ayurvedic wellness sanctuary offering Panchakarma, Shirodhara, Abhyanga and personalised holistic treatments in salem.",
//               url: "https://ayurvanaindia.com",
//               telephone: "+91-413-221-4567",
//               email: "hello@ayurvanaindia.com",
//               address: {
//                 "@type": "PostalAddress",
//                 streetAddress: "12, Rangapillai Street, White Town",
//                 addressLocality: "salem",
//                 postalCode: "605001",
//                 addressCountry: "IN",
//               },
//               openingHours: "Mo-Sa 08:00-20:00",
//               priceRange: "₹₹",
//               image: "https://ayurvanalanding.vercel.app/images/Ayurvana.webp",
//               sameAs: [
//                 "https://facebook.com/Ayurvana",
//                 "https://instagram.com/Ayurvana",
//               ],
//             }),
//           }}
//         />
//       </Head>
//
//       <main id="main-content">
//         <Hero />                 {/* previous hero design */}
//         <Philosophy />           {/* #philosophy */}
//         <Journey />              {/* scroll experience, links go to subpages */}
//         <StatBand />
//         <JourneyShortcuts />
//         <Explore />              {/* tiles -> /wellness /experiences /stay /sonagramam /day */}
//         <Testimonials />         {/* testimonials */}
//       </main>
//     </>
//   );
// }
