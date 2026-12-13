import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Founded by Atul Kumar Mishra, Ajeevan Samarpan Parivaar is a nationwide people's movement rooted in selfless service across education, healthcare, environment, and youth development.",
};

const PILLARS = [
  {
    title: "Vision",
    icon: "fa-eye",
    accentBorder: "border-t-blue-700",
    iconBg: "bg-blue-50 text-blue-700 border-blue-200",
    body: (
      <>
        To ignite the soul of Bharat with awareness, unity, and unstoppable
        energy. We envision a future where every child is educated, every
        citizen is conscious, and our nation stands tall as a global leader in
        humanity.
      </>
    ),
  },
  {
    title: "Mission",
    icon: "fa-bullseye",
    accentBorder: "border-t-green-700",
    iconBg: "bg-green-50 text-green-700 border-green-200",
    body: (
      <>
        Through <strong>Vision Bharat 2026</strong>, our mission is to empower
        the next generation. We conduct mega events, grassroots workshops,
        school programs, and public campaigns to awaken every heart—to rise,
        act, and transform.
      </>
    ),
  },
  {
    title: "Goal",
    icon: "fa-flag",
    accentBorder: "border-t-amber-600",
    iconBg: "bg-amber-50 text-amber-700 border-amber-200",
    body: (
      <>
        We are committed to gathering 10,000 voices and touching over{" "}
        <strong>1 crore lives</strong> across India. This is not just a target;
        it is a promise to our motherland. This is our Bharat in action.
      </>
    ),
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="bg-green-900 py-12 md:py-14 text-center px-4 border-b border-green-950/20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-white mb-3">
            About Us
          </h1>
          <p className="text-green-100 text-base md:text-lg max-w-2xl mx-auto">
            A nationwide people&apos;s movement rooted in selfless service.
          </p>
        </div>
      </section>

      <section className="py-14 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-12 items-center">
          <div className="md:col-span-7 space-y-5">
            <div>
              <p className="text-xs font-semibold text-green-700 mb-2">
                Ajeevan Samarpan Parivaar
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                Welcome To Our Organisation
              </h2>
            </div>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              Founded by social entrepreneur{" "}
              <strong className="text-gray-900">Atul Kumar Mishra</strong>,
              Ajeevan Samarpan Parivaar works to uplift society through impactful
              programs in education, healthcare, environment, youth development,
              and women empowerment.
            </p>
            <p className="text-gray-600 text-base md:text-lg leading-relaxed">
              We believe real change begins at the grassroots level. Our approach
              blends awareness, action, and leadership to inspire every citizen to
              serve Bharat with pride and purpose.
            </p>
            <div className="border-l-4 border-green-700 pl-4 bg-green-50/70 py-3.5 pr-4 rounded-r-lg text-gray-800 font-semibold">
              &ldquo;To serve Bharat, beyond self.&rdquo;
            </div>
          </div>

          <div className="md:col-span-5">
            <figure className="max-w-sm mx-auto rounded-2xl overflow-hidden border border-gray-200 shadow-lg bg-stone-100">
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src="/images/banner.jpg"
                  alt="Atul Kumar Mishra, Founder of Ajeevan Samarpan Parivaar, addressing youth"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <figcaption className="bg-white px-4 py-3 border-t border-gray-200 text-center">
                <p className="text-sm font-semibold text-gray-900">
                  Atul Kumar Mishra
                </p>
                <p className="text-xs text-gray-500">
                  Founder &amp; Managing Director
                </p>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-stone-50 px-4 border-t border-gray-200">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className={`bg-white p-7 rounded-2xl border border-gray-200 border-t-4 ${pillar.accentBorder} shadow-sm flex flex-col`}
            >
              <div className="flex items-center gap-3 mb-4">
                <span
                  className={`w-10 h-10 rounded-lg border flex items-center justify-center flex-shrink-0 ${pillar.iconBg}`}
                >
                  <i className={`fas ${pillar.icon} text-base`} aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-gray-900">
                  {pillar.title}
                </h3>
              </div>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                {pillar.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
