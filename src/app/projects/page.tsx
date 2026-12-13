import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Projects",
  description:
    "Explore Ajeevan Samarpan Parivaar projects across Education, Environment, and Healthcare, plus our Vision Bharat 2026 mission.",
};

const PROJECTS = [
  {
    title: "School Awareness Drives",
    category: "Education",
    badgeStyle: "bg-blue-50 text-blue-800 border-blue-200",
    description:
      "We actively visit schools to mentor students, teaching them the intrinsic value of saving lives and nature, ensuring the next generation is responsible and aware.",
    image: "/images/23.jpg",
    alt: "School Awareness Drives",
    imagePosition: "object-top",
  },
  {
    title: "Environmental Action",
    category: "Environment",
    badgeStyle: "bg-green-50 text-green-800 border-green-200",
    description:
      "Leading by example, we conduct plantation drives to demonstrate the importance of a green cover for a sustainable future.",
    image: "/images/22.jpg",
    alt: "Environmental Action",
    imagePosition: "object-center",
  },
  {
    title: "Holistic Health",
    category: "Healthcare",
    badgeStyle: "bg-red-50 text-red-800 border-red-200",
    description:
      "Promoting physical and mental well-being through community Yoga sessions and health awareness camps.",
    image: "/images/21.jpg",
    alt: "Holistic Health",
    imagePosition: "object-top",
  },
] as const;

export default function ProjectsPage() {
  return (
    <>
      <header className="bg-blue-900 py-12 md:py-14 text-center text-white px-4 border-b border-blue-950/20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Our Projects</h1>
          <p className="text-blue-100 text-base md:text-lg max-w-2xl mx-auto">
            &ldquo;To serve Bharat, beyond self.&rdquo;
          </p>
        </div>
      </header>

      <section className="py-14 md:py-16 px-4 max-w-7xl mx-auto w-full">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 border-l-4 border-blue-700 pl-4">
          What We Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PROJECTS.map((project) => (
            <div
              key={project.title}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col"
            >
              <div className="aspect-[4/3] w-full overflow-hidden relative bg-stone-100">
                <img
                  src={project.image}
                  alt={project.alt}
                  className={`w-full h-full object-cover ${project.imagePosition}`}
                />
                <span className="absolute top-3 right-3 bg-green-700 text-white text-xs font-semibold px-3 py-1 rounded-full">
                  Active
                </span>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <span
                  className={`border text-xs font-semibold px-2.5 py-0.5 rounded-md w-fit mb-3 ${project.badgeStyle}`}
                >
                  {project.category}
                </span>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 text-sm mb-6 flex-grow leading-relaxed">
                  {project.description}
                </p>
                <Link
                  href="/donate"
                  className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-2.5 rounded-lg transition-colors text-center text-sm"
                >
                  Support This Cause
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-14 md:py-16 bg-stone-50 px-4 w-full border-t border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8 border-l-4 border-amber-500 pl-4">
            Our Vision: Bharat 2026
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white border border-gray-200 border-l-4 border-l-amber-500 p-7 rounded-2xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-amber-50 border border-amber-200 w-11 h-11 rounded-lg flex items-center justify-center text-amber-700 flex-shrink-0">
                  <i className="fas fa-flag text-lg" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  Vision Bharat 2026
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed md:pl-15">
                We are gathering <strong>10,000 voices</strong> to stand as one,
                echoing a timeless message of national responsibility and unity.
              </p>
            </div>

            <div className="bg-white border border-gray-200 border-l-4 border-l-amber-500 p-7 rounded-2xl shadow-sm">
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-amber-50 border border-amber-200 w-11 h-11 rounded-lg flex items-center justify-center text-amber-700 flex-shrink-0">
                  <i className="fas fa-users text-lg" aria-hidden="true" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">
                  1 Crore Lives Impact
                </h3>
              </div>
              <p className="text-gray-600 leading-relaxed md:pl-15">
                Transforming Bharat by impacting <strong>1 crore lives</strong>{" "}
                through sustainable, long-term initiatives in health, nature,
                and education.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
