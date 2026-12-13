"use client";

import Link from "next/link";
import { useState } from "react";
import { CONTACT_INFO, SOCIAL_LINKS } from "@/lib/config";

export default function DownloadClient() {
  const [showNotice, setShowNotice] = useState(false);

  return (
    <div className="max-w-5xl w-full mx-auto px-4 py-12 flex-grow flex flex-col justify-center">
      <div className="bg-white rounded-2xl border border-gray-200 shadow-lg overflow-hidden flex flex-col md:flex-row">
        <div className="bg-gray-900 text-white p-10 md:p-12 flex flex-col items-center justify-center md:w-1/2">
          <div className="text-center">
            <div className="bg-white px-6 py-5 rounded-2xl mb-6 inline-block">
              <img
                src="/images/logo.png"
                alt="ASP Parivaar Logo"
                className="w-44 h-20 object-contain"
              />
            </div>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              ASP Parivaar App
            </h2>
            <div className="flex items-center justify-center gap-2 text-gray-300 text-sm">
              <i
                className="fab fa-android text-green-400 text-base"
                aria-hidden="true"
              />
              <span>Version 1.0 • Android</span>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-12 md:w-1/2 flex flex-col justify-center bg-white">
          <Link
            href="/"
            className="text-gray-600 hover:text-green-700 mb-6 inline-flex items-center gap-2 font-medium text-sm transition-colors w-fit"
          >
            <i className="fas fa-arrow-left" aria-hidden="true" /> Back to
            Website
          </Link>

          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Stay Connected
          </h1>
          <p className="text-gray-600 mb-8 leading-relaxed text-base md:text-lg">
            Experience the power of giving right from your pocket. Track your
            donations, sign up for events, and get instant updates from Ajeevan
            Samarpan Parivaar.
          </p>

          <button
            type="button"
            onClick={() => setShowNotice(true)}
            className="group flex items-center justify-center gap-4 bg-green-700 hover:bg-green-800 text-white py-4 px-6 rounded-xl font-semibold text-lg transition-colors cursor-pointer"
          >
            <i className="fab fa-android text-2xl" aria-hidden="true" />
            <div className="text-left leading-tight">
              <span className="block text-xs font-normal opacity-85">
                Download for
              </span>
              <span>Android</span>
            </div>
            <i
              className="fas fa-download ml-auto opacity-75 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />
          </button>

          {showNotice && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm text-center"
            >
              <i
                className="fas fa-info-circle mr-1.5 text-amber-700"
                aria-hidden="true"
              />
              The APK is currently being prepared for the latest release. Please
              contact{" "}
              <a
                href={CONTACT_INFO.emailHref}
                className="font-semibold underline"
              >
                {CONTACT_INFO.email}
              </a>{" "}
              or WhatsApp{" "}
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold underline"
              >
                {CONTACT_INFO.phone}
              </a>{" "}
              for early access.
            </div>
          )}

          <p className="text-xs text-gray-500 mt-4 text-center">
            Requires Android 8.0 or higher
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-green-50 border border-green-200 w-11 h-11 rounded-full flex items-center justify-center text-green-700 flex-shrink-0">
            <i className="fas fa-shield-alt text-lg" aria-hidden="true" />
          </div>
          <span className="font-semibold text-gray-800">Secure Donations</span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-blue-50 border border-blue-200 w-11 h-11 rounded-full flex items-center justify-center text-blue-700 flex-shrink-0">
            <i className="fas fa-bell text-lg" aria-hidden="true" />
          </div>
          <span className="font-semibold text-gray-800">Event Updates</span>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <div className="bg-amber-50 border border-amber-200 w-11 h-11 rounded-full flex items-center justify-center text-amber-700 flex-shrink-0">
            <i className="fas fa-history text-lg" aria-hidden="true" />
          </div>
          <span className="font-semibold text-gray-800">Volunteer History</span>
        </div>
      </div>
    </div>
  );
}
