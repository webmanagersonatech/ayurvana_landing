
import Head from "next/head";
import Link from "next/link";
import type { ReactNode } from "react";
import PageHero from "../PageHero";

export default function PageShell({
  title,
  description,
  heading,
  children,
  bgImage,
  eyebrow,
  subtitle,
}: {
  title: string;
  description: string;
  heading: ReactNode;
  children: ReactNode;
  bgImage?: string;
  eyebrow?: string;
  subtitle?: string;
}) {
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
      </Head>

      <PageHero
        eyebrow={eyebrow}
        title={heading}
        subtitle={subtitle}
        bgImage={bgImage}
      />

      {children}

      <section className="bg-cream py-10 text-center">
        <Link href="/contact" className="btn-primary">
          Plan your stay ↗
        </Link>
      </section>
    </>
  );
}
