import type { Metadata } from "next";
import { pageMetadata } from "../../lib/site-env";
import { Cta } from "../../components/Cta";
import { PageHero } from "../../components/PageHero";
import { Photo } from "../../components/Photo";
import { Reveal } from "../../components/Reveal";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF, ENROLL_HREF } from "../../lib/site";

export const metadata: Metadata = pageMetadata({
  path: "/about",
  title: "About YB University",
  description:
    "YB University is the education platform connected to Palm Beach Yachts: learning, real-world experiences, industry connections, and opportunities.",
});

const people = [
  {
    src: "/about-portrait-arms-crossed.jpg",
    alt: "Portrait of a yachting industry professional, marina in the background",
    tag: "Knowledge.",
  },
  {
    src: "/about-portrait-mentor.jpg",
    alt: "Portrait of an industry mentor reviewing plans",
    tag: "Vision.",
  },
  {
    src: "/about-portrait-studio.jpg",
    alt: "Portrait of a young professional within the YBU network",
    tag: "Curiosity.",
  },
];

const different = [
  "Structured learning",
  "Practical challenges",
  "Professional assessments",
  "Digital innovation",
];

const components = [
  {
    index: "01 / KNOWLEDGE",
    name: "YBU LEARN.",
    tag: "Build your knowledge.",
    body: "Structured learning, practical assignments and educational credentials.",
    src: "/about-laptop-portfolio.jpg",
    alt: "Laptop showing a professional profile, next to a captain's cap and nautical charts",
  },
  {
    index: "02 / EXPOSURE",
    name: "YBU EXPERIENCE.",
    tag: "Get closer to the industry.",
    body: "Selected experiences, industry encounters and practical exposure.",
    src: "/about-shipyard-team.jpg",
    alt: "Three industry professionals in hard hats walking through a yacht shipyard",
  },
  {
    index: "03 / CONNECTION",
    name: "YBU NETWORK.",
    tag: "Build meaningful connections.",
    body: "A growing community of emerging talent and industry professionals.",
    src: "/about-marina-networking-event.jpg",
    alt: "Industry professionals networking on a marina terrace surrounded by yachts",
  },
  {
    index: "04 / POSSIBILITY",
    name: "YBU OPPORTUNITIES.",
    tag: "Put your capabilities to work.",
    body: "Professional portfolios, selected projects and career exploration.",
    src: "/about-broker-dockside-review.jpg",
    alt: "Professional reviewing notes on a dock beside a motor yacht",
  },
];

const future = ["Technology.", "Digital media.", "New generations.", "New business models."];

const belief = [
  "Passion opens the door.",
  "Knowledge creates understanding.",
  "Experience builds confidence.",
  "Capability creates opportunity.",
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="01 / ABOUT YB UNIVERSITY"
        name="DISCOVER WHO WE ARE"
        title="A NEW GENERATION. A NEW PERSPECTIVE. A WORLD OF POSSIBILITIES."
        variant={2}
        src="/about-small-yacht-aerial.jpg"
        alt="A single yacht crossing open blue water, seen from above"
        objectPosition="50% 55%"
      />

      <section className="py-24 lg:py-32">
        <div className="container-x grid gap-10 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow">02 / WHO WE ARE</p>
            <h2 className="h-display mt-6 text-3xl sm:text-4xl lg:text-5xl">The yachting industry is extraordinary.</h2>
            <div className="mt-10">
              <Photo
                src="/about-yacht-bow-abstract-bw.jpg"
                alt="Abstract black-and-white close-up of a yacht's bow"
                sizes="(min-width: 1024px) 600px, 100vw"
                className="aspect-[4/5] w-full"
              />
            </div>
          </Reveal>
          <Reveal delay={120}>
            <p className="lead text-navy-900/75">
              Behind every yacht is a world of business, technology, engineering, design, entrepreneurship, relationships, and opportunity.
            </p>
            <p className="lead mt-5 text-navy-900/75">
              Yet for many ambitious individuals, understanding how to enter this world remains a challenge.
            </p>
            <div className="rule my-8" />
            <p className="h-display text-2xl sm:text-3xl">That&apos;s why YB University exists.</p>
            <p className="lead mt-8 text-navy-900/75">
              YB University is a next-generation professional learning and industry development platform created to make the business of yachting more accessible, understandable, and actionable. Connected to Palm Beach Yachts, we bring together professional education, practical experiences, industry relationships, digital innovation, and selected business opportunities within one integrated ecosystem.
            </p>
            <p className="lead mt-5 text-navy-900/75">
              We are building a bridge between ambition and capability, between education and experience, and between emerging talent and an established global industry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">03 / WHY WE EXIST</p>
            <h2 className="h-display mt-6 max-w-4xl text-3xl sm:text-4xl lg:text-5xl">
              The future of yachting will be shaped not only by extraordinary vessels, but by extraordinary people.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-10 sm:grid-cols-3">
            {people.map((p, i) => (
              <Reveal key={p.tag} delay={i * 100}>
                <Photo
                  src={p.src}
                  alt={p.alt}
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 33vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <p className="h-display mt-5 text-2xl">{p.tag}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={300}>
            <p className="lead mt-14 max-w-3xl text-navy-900/75">
              People with integrity, creativity, and the ability to turn ideas into action.
            </p>
            <p className="lead mt-5 max-w-3xl text-navy-900/75">
              Our purpose is to help individuals discover their potential, develop meaningful professional capabilities, and explore where they can contribute to the evolving yachting and boating industry.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-navy-950 py-24 text-white lg:py-32">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow !text-sand">04 / WHAT MAKES US DIFFERENT</p>
            <p className="h-display mt-6 text-2xl sm:text-3xl text-white/60">Traditional education often focuses on</p>
            <h2 className="h-display text-3xl sm:text-4xl lg:text-5xl">what you know.</h2>
            <div className="rule my-8" />
            <p className="h-display text-2xl sm:text-3xl text-white/60">At YB University, we also focus on</p>
            <h2 className="h-display text-3xl sm:text-4xl lg:text-5xl">what you can do.</h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden bg-white/10 sm:grid-cols-2">
            {different.map((d, i) => (
              <Reveal key={d} delay={i * 80} className="bg-navy-950">
                <div className="p-8 sm:p-10">
                  <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-white/50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="h-display mt-3 text-2xl sm:text-3xl">{d}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal delay={320}>
            <p className="lead mt-10 text-white/70">But education is only the beginning.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">05 / THE ECOSYSTEM</p>
            <h2 className="h-display mt-6 text-3xl sm:text-4xl lg:text-5xl">Four components.</h2>
            <p className="h-display text-3xl text-navy-900/50 sm:text-4xl lg:text-5xl">One connected ecosystem.</p>
          </Reveal>
          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {components.map((c, i) => (
              <Reveal key={c.name} delay={i * 100}>
                <Photo
                  src={c.src}
                  alt={c.alt}
                  sizes="(min-width: 1024px) 560px, 100vw"
                  className="aspect-[16/11] w-full"
                />
                <p className="mt-6 text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-navy-900/50">{c.index}</p>
                <h3 className="h-display mt-2 text-2xl sm:text-3xl">{c.name}</h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.1em] text-navy-900/70">{c.tag}</p>
                <div className="rule my-4 w-16" />
                <p className="leading-relaxed text-navy-900/70">{c.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section>
        <Reveal>
          <Photo
            src="/about-marina-aerial-west-palm-beach.jpg"
            alt="Aerial view of superyachts docked along a Palm Beach marina"
            sizes="100vw"
            className="aspect-[16/9] w-full lg:aspect-[21/9]"
          />
        </Reveal>
      </section>
      <section className="bg-ivory py-24 lg:py-32">
        <div className="container-x max-w-3xl">
          <Reveal>
            <p className="eyebrow">06 / OUR INDUSTRY DNA</p>
            <h2 className="h-display mt-6 text-3xl sm:text-4xl lg:text-5xl">Connected to the real world of yachting.</h2>
            <p className="lead mt-6 text-navy-900/75">
              Our connection to Palm Beach Yachts provides an industry perspective that goes beyond conventional academic instruction — informing our understanding of the marketplace, professional expectations, brokerage practices, client relationships, and the opportunities and challenges shaping the industry.
            </p>
            <p className="lead mt-5 text-navy-900/75">
              We believe education becomes more meaningful when it is connected to the environment in which knowledge will ultimately be applied.
            </p>
          </Reveal>
        </div>
      </section>

      <section>
        <Reveal>
          <Photo
            src="/about-ai-bridge-interface-1.jpg"
            alt="Yacht captain using an augmented reality navigation interface on the bridge"
            sizes="100vw"
            className="aspect-[16/9] w-full lg:aspect-[21/9]"
          />
        </Reveal>
      </section>
      <section className="bg-navy-950 py-24 text-white lg:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="eyebrow !text-sand">07 / THE FUTURE</p>
            <h2 className="h-display mt-6 text-3xl sm:text-4xl lg:text-5xl">Built for what&apos;s next.</h2>
            <p className="lead mt-6 text-white/75">The yachting industry is evolving.</p>
            <p className="lead mt-5 text-white/75">
              We are committed to developing an educational ecosystem that combines established industry knowledge with forward-thinking technologies, contemporary learning methodologies, and an entrepreneurial mindset.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <div className="grid grid-cols-2 gap-px overflow-hidden bg-white/10">
              {future.map((f) => (
                <div key={f} className="bg-navy-950 p-6">
                  <p className="h-display text-xl sm:text-2xl">{f}</p>
                </div>
              ))}
            </div>
            <div className="rule my-8" />
            <p className="h-display text-xl sm:text-2xl">YB University embraces this evolution.</p>
          </Reveal>
        </div>
      </section>

      <section className="py-24 lg:py-32">
        <div className="container-x">
          <Reveal>
            <p className="eyebrow">08 / OUR DIRECTION</p>
          </Reveal>
          <div className="mt-10 grid gap-10 border-t border-navy-900/15 sm:grid-cols-2">
            <Reveal>
              <div className="border-r-0 pr-0 pt-8 sm:border-r sm:border-navy-900/15 sm:pr-12">
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-navy-900/50">01</span>
                <h3 className="h-display mt-3 text-3xl sm:text-4xl">Our Mission.</h3>
                <div className="rule my-5 w-16" />
                <p className="leading-relaxed text-navy-900/70">
                  To empower individuals with the knowledge, capabilities, confidence, and connections to participate meaningfully in the business of yachting.
                </p>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <div className="pt-8">
                <span className="text-[0.72rem] font-semibold uppercase tracking-[0.2em] text-navy-900/50">02</span>
                <h3 className="h-display mt-3 text-3xl sm:text-4xl">Our Vision.</h3>
                <div className="rule my-5 w-16" />
                <p className="leading-relaxed text-navy-900/70">
                  To become a recognized destination for professional learning, emerging talent, and innovation within the global yachting and boating industry.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="pt-24 lg:pt-32">
        <div className="container-x">
          <Reveal>
            <div className="bg-navy-950 p-10 text-white sm:p-14">
              <p className="eyebrow !text-sand">09 / WHAT WE BELIEVE</p>
              <div className="mt-8 space-y-3">
                {belief.map((line, i) => (
                  <p key={line} className={i === belief.length - 1 ? "h-display text-2xl sm:text-3xl" : "lead text-white/80"}>
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
        <Reveal delay={100}>
          <Photo
            src="/about-sailboat-dusk.jpg"
            alt="Sailboat silhouetted against the ocean at dusk"
            sizes="100vw"
            className="aspect-[16/9] w-full lg:aspect-[21/9]"
          />
        </Reveal>
      </section>

      <section className="bg-navy-950 py-24 text-white lg:py-32">
        <div className="container-x">
          <Reveal>
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.24em] text-white/70">YB UNIVERSITY.</p>
            <h2 className="h-display mt-4 text-4xl sm:text-5xl lg:text-6xl">Discover a World.</h2>
            <p className="h-display text-4xl text-white/50 sm:text-5xl lg:text-6xl">Make It Yours.</p>
            <div className="rule my-10" />
            <Cta href={ENROLL_HREF} variant="light">EXPLORE YBU LEARN</Cta>
            <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 text-white/80">
              <a href={`mailto:${CONTACT_EMAIL}`} className="underline decoration-sand underline-offset-4 transition-colors hover:text-white">
                {CONTACT_EMAIL}
              </a>
              <a href={`tel:${CONTACT_PHONE_HREF}`} className="underline decoration-sand underline-offset-4 transition-colors hover:text-white">
                {CONTACT_PHONE}
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
