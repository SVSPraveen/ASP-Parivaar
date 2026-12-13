import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with Ajeevan Samarpan Parivaar in Lucknow for inquiries, partnerships, or volunteer opportunities.",
};

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 flex-grow w-full">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Get in Touch
        </h1>
        <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
          Have a question or want to partner with us? We would love to hear from
          you.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-green-800 text-white p-8 md:p-10 rounded-2xl shadow-sm border border-green-900 flex flex-col justify-between">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold mb-8">
              Contact Information
            </h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-green-700 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0">
                  <i
                    className="fas fa-map-marker-alt text-lg"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Our Office</h3>
                  <p className="text-green-100 text-sm md:text-base leading-relaxed">
                    616/009P IIM ROAD, Dwarikapuri Colony,
                    <br />
                    Allu Nagar Diguria, Lucknow - 226020
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-700 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-phone-alt text-lg" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Phone</h3>
                  <p className="text-green-100 font-mono text-base tabular-nums">
                    <a href={CONTACT_INFO.phoneHref} className="hover:underline">
                      {CONTACT_INFO.phone}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-green-700 w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0">
                  <i className="fas fa-envelope text-lg" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-base mb-1">Email</h3>
                  <p className="text-green-100 text-sm md:text-base">
                    <a href={CONTACT_INFO.emailHref} className="hover:underline">
                      {CONTACT_INFO.email}
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-green-700">
            <p className="mb-4 font-semibold text-sm">Follow Us</p>
            <div className="flex gap-3">
              <a
                href={SOCIAL_LINKS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="bg-white text-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-100 transition-colors"
              >
                <i className="fab fa-instagram" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="bg-white text-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-100 transition-colors"
              >
                <i className="fab fa-youtube" aria-hidden="true" />
              </a>
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="bg-white text-green-800 w-10 h-10 rounded-full flex items-center justify-center hover:bg-green-100 transition-colors"
              >
                <i className="fab fa-whatsapp" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}
