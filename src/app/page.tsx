import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ajeevan Samarpan Parivaar - To Serve Bharat, Beyond Self",
  description:
    "Ajeevan Samarpan Parivaar is a nationwide movement rooted in selfless service. Join us to uplift society through education, healthcare, and environmental protection.",
};

const CORE_INITIATIVES = [
  {
    title: "Education for All",
    description:
      "Providing free study materials, tuition, and mentorship to bridge the learning gap for underprivileged children. Every child deserves a future.",
    image: "/images/23.jpg",
    alt: "School awareness and student mentoring session by ASP Parivaar",
    imagePosition: "object-top",
    tag: "Education",
    icon: "fa-book-open",
  },
  {
    title: "Healthcare & Yoga",
    description:
      "Organizing health camps and community Yoga sessions to promote holistic physical and mental well-being for all citizens.",
    image: "/images/21.jpg",
    alt: "Community Yoga and wellness session organized by ASP Parivaar",
    imagePosition: "object-top",
    tag: "Healthcare",
    icon: "fa-heart-pulse",
  },
  {
    title: "Clean & Green India",
    description:
      "Leading massive tree plantation drives and cleanliness campaigns to protect Mother Earth for future generations.",
    image: "/images/22.jpg",
    alt: "Tree plantation drive led by Ajeevan Samarpan Parivaar volunteers",
    imagePosition: "object-center",
    tag: "Environment",
    icon: "fa-seedling",
  },
] as const;

export default function HomePage() {
  return (
    <>
      <header className="relative bg-gray-900 text-white min-h-[520px] md:h-[580px] flex items-center justify-center">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
            alt="Community children supported by social outreach"
            className="w-full h-full object-cover object-center opacity-35"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="relative z-10 text-center px-4 py-16 max-w-4xl mx-auto fade-in">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight tracking-tight">
            To Serve Bharat, <br />
            <span className="text-green-400">Beyond Self</span>
          </h1>
          <p className="text-lg md:text-xl mb-10 text-gray-200 max-w-2xl mx-auto leading-relaxed">
            Join the Ajeevan Samarpan Parivaar movement to uplift society through
            education, healthcare, and environmental protection.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              href="/donate"
              className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 px-8 rounded-lg transition-colors text-base shadow-sm"
            >
              Make a Contribution
            </Link>
            <Link
              href="/volunteer"
              className="bg-white hover:bg-gray-100 text-gray-900 font-semibold py-3.5 px-8 rounded-lg transition-colors text-base shadow-sm border border-gray-200"
            >
              Join as Volunteer
            </Link>
          </div>
        </div>
      </header>

      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
          <div className="h-1 w-20 bg-green-700 mx-auto mb-6 rounded-full" />
          <p className="text-gray-600 text-lg md:text-xl leading-relaxed">
            Ajeevan Samarpan Parivaar is not just an NGO; it is a nationwide
            movement. We believe that real change begins at the grassroots
            level. From classrooms to villages, we are dedicated to empowering
            the youth, supporting the underprivileged, and keeping our
            environment clean.
          </p>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-stone-50 px-4 border-y border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Core Initiatives
            </h2>
            <p className="text-gray-600 text-base md:text-lg mt-3 max-w-2xl mx-auto">
              Grassroots programs led by our volunteers across schools,
              communities, and neighbourhoods.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {CORE_INITIATIVES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                  <img
                    src={item.image}
                    alt={item.alt}
                    className={`w-full h-full object-cover ${item.imagePosition}`}
                  />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold text-green-800 bg-green-50 border border-green-200 px-2.5 py-1 rounded-md w-fit mb-3">
                    <i className={`fas ${item.icon}`} aria-hidden="true" />
                    <span>{item.tag}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block bg-green-50 text-green-800 border border-green-200 text-xs font-semibold px-3 py-1 rounded-md mb-3">
              Parivaar Initiatives
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Expanding Our Impact
            </h2>
            <p className="text-gray-600 text-base md:text-lg mt-3 max-w-2xl mx-auto">
              Dedicated initiatives under Ajeevan Samarpan Parivaar supporting
              entrepreneurship, focused work, and responsible public awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-stone-50 text-gray-900 rounded-2xl border border-gray-200 border-l-4 border-l-emerald-700 p-8 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center justify-between gap-4 mb-5">
                  <span className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs font-semibold px-3 py-1 rounded-md border border-emerald-200">
                    <i className="fas fa-laptop-house" aria-hidden="true" />{" "}
                    Professional Workspace
                  </span>
                  <span className="text-xs text-gray-500 font-medium">
                    Aliganj, Lucknow
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1.5">
                  ASP Workstation
                </h3>
                <p className="text-emerald-800 font-semibold text-sm mb-4">
                  Your Space. Your Ambition. Your Growth.
                </p>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  A modern, comfortable, and affordable professional workspace
                  with dedicated workstations, high-speed Wi-Fi, AC comfort,
                  10-hour Day &amp; Night shifts, and flexible membership plans
                  starting at ₹2,499 + GST.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/workstation"
                  className="inline-flex items-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
                >
                  Explore ASP Workstation{" "}
                  <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="bg-stone-50 text-gray-900 rounded-2xl border border-gray-200 border-l-4 border-l-red-700 p-8 flex flex-col justify-between shadow-sm">
              <div>
                <div className="flex items-center gap-4 mb-5">
                  <img
                    src="/images/asp-newsx.jpeg"
                    alt="ASP NewsX Logo"
                    className="w-14 h-14 rounded-xl object-contain border border-gray-200 bg-white p-1 flex-shrink-0"
                  />
                  <div>
                    <span className="inline-flex items-center gap-2 bg-red-50 text-red-800 text-xs font-semibold px-3 py-1 rounded-md border border-red-200 mb-1.5">
                      <i className="fas fa-broadcast-tower" aria-hidden="true" />{" "}
                      Digital Media Initiative
                    </span>
                    <h3 className="text-2xl font-bold text-gray-900">
                      ASP NewsX
                    </h3>
                  </div>
                </div>
                <p className="text-red-800 font-semibold text-sm mb-4">
                  सत्य • तथ्य • समाज के लिए
                </p>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  A responsible digital media platform of Ajeevan Samarpan
                  Parivaar sharing ground reports, interviews, youth voices, and
                  awareness-driven public discussions across social media.
                </p>
              </div>
              <div className="pt-4 border-t border-gray-200">
                <Link
                  href="/newsx"
                  className="inline-flex items-center gap-2 bg-gray-900 hover:bg-black text-white font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
                >
                  Explore ASP NewsX{" "}
                  <i className="fas fa-arrow-right text-xs" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
