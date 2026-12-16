import type { Metadata } from "next";
import { pageMetadata } from "../../lib/site-env";
import { Reveal } from "../../components/Reveal";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "../../lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/contact",
  title: "Contact",
  description: "Get in touch with YB University.",
});

export default function ContactPage() {
  return (
    <>
      <section className="bg-navy-950 py-16 text-white sm:py-20 lg:py-24">
        <div className="container-x">
          <p className="eyebrow !text-sand">GET IN TOUCH</p>
          <h1 className="h-display mt-5 text-[clamp(2.5rem,8vw,5rem)]">CONTACT</h1>
          <p className="mt-5 max-w-2xl text-lg text-white/75 sm:text-xl">
            Questions about the program, enrollment, experiences or opportunities.
          </p>
        </div>
      </section>

      <section className="py-14 sm:py-20 lg:py-24">
        <div className="container-x">
          <Reveal className="mx-auto max-w-2xl border border-navy-900/15 bg-ivory p-8 sm:p-12">
            <p className="eyebrow">WRITE TO US</p>
            <p className="mt-4 leading-relaxed text-navy-900/75">
              Send us a message and we will get back to you.
            </p>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="h-display mt-6 inline-block break-all text-2xl underline decoration-sand underline-offset-8 sm:text-3xl"
            >
              {CONTACT_EMAIL}
            </a>
            <p className="mt-6">
              <a href={`tel:${CONTACT_PHONE_HREF}`} className="h-display inline-block text-2xl underline decoration-sand underline-offset-8 sm:text-3xl">
                {CONTACT_PHONE}
              </a>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
