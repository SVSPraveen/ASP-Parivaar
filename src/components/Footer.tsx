import Link from "next/link";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/config";

const QUICK_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Our Team" },
  { href: "/projects", label: "Our Projects" },
  { href: "/gallery", label: "Gallery" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/workstation", label: "ASP Workstation" },
  { href: "/newsx", label: "ASP NewsX" },
  { href: "/donate", label: "Donate Now" },
  { href: "/download", label: "Download App" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-14 border-t-4 border-green-700 mt-auto">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10 text-center md:text-left">
        <div className="flex flex-col items-center md:items-start space-y-4">
          <div className="bg-white px-4 py-2.5 rounded-xl inline-block">
            <img
              src="/images/logo.png"
              alt="Ajeevan Samarpan Parivaar Logo"
              className="h-14 w-auto object-contain"
            />
          </div>
          <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
            <strong className="text-white font-semibold">
              Ajeevan Samarpan Parivaar
            </strong>
            <br />
            <span className="text-green-400">
              &ldquo;समर्पण से बंधे, जीवन भर के लिए एकजुट।&rdquo;
            </span>
            <br />
            Serving Bharat with pride since 2024.
          </p>
        </div>

        <div>
          <h3 className="text-base font-semibold mb-5 text-green-400">
            Quick links
          </h3>
          <ul className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-gray-300 text-sm">
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="hover:text-white transition-colors inline-block"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-base font-semibold mb-5 text-green-400">
            Connect with us
          </h3>
          <div className="flex justify-center md:justify-start space-x-3 mb-5">
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ajeevan Samarpan Parivaar on LinkedIn"
              className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-blue-700 hover:text-white transition-colors"
            >
              <i className="fab fa-linkedin-in text-base" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ajeevan Samarpan Parivaar on Instagram"
              className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-pink-700 hover:text-white transition-colors"
            >
              <i className="fab fa-instagram text-base" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ajeevan Samarpan Parivaar on YouTube"
              className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-red-700 hover:text-white transition-colors"
            >
              <i className="fab fa-youtube text-base" aria-hidden="true" />
            </a>
            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Ajeevan Samarpan Parivaar on WhatsApp"
              className="bg-gray-800 w-10 h-10 rounded-full flex items-center justify-center text-gray-300 hover:bg-green-700 hover:text-white transition-colors"
            >
              <i className="fab fa-whatsapp text-base" aria-hidden="true" />
            </a>
          </div>

          <div className="text-gray-300 text-sm space-y-2.5 bg-gray-800/80 border border-gray-800 p-4 rounded-xl inline-block text-left w-full md:w-auto">
            <p className="flex items-start gap-3">
              <span className="w-4 text-center flex-shrink-0 mt-0.5">
                <i
                  className="fas fa-map-marker-alt text-green-400"
                  aria-hidden="true"
                />
              </span>
              <span>{CONTACT_INFO.address}</span>
            </p>
            <p className="flex items-center gap-3">
              <span className="w-4 text-center flex-shrink-0">
                <i className="fas fa-phone-alt text-green-400" aria-hidden="true" />
              </span>
              <a href={CONTACT_INFO.phoneHref} className="hover:text-white transition-colors tabular-nums">
                {CONTACT_INFO.phone}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <span className="w-4 text-center flex-shrink-0">
                <i className="fas fa-envelope text-green-400" aria-hidden="true" />
              </span>
              <a href={CONTACT_INFO.emailHref} className="hover:text-white transition-colors">
                {CONTACT_INFO.email}
              </a>
            </p>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-400 text-xs px-4">
        &copy; 2026 Ajeevan Samarpan Parivaar. Registered Trust. All rights reserved.
      </div>
    </footer>
  );
}
