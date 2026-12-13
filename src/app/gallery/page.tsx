import type { Metadata } from "next";
import GalleryClient from "@/components/GalleryClient";

export const metadata: Metadata = {
  title: "Our Gallery",
  description:
    "Glimpses of Ajeevan Samarpan Parivaar efforts, inauguration videos, media coverage, and moments of service.",
};

export default function GalleryPage() {
  return (
    <>
      <header className="bg-gray-900 text-white py-12 md:py-14 text-center px-4 border-b border-gray-800">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold mb-3">Our Gallery</h1>
          <p className="text-gray-300 text-base md:text-lg max-w-2xl mx-auto">
            Glimpses of our efforts, smiles we&apos;ve spread, and the change we
            are making together.
          </p>
        </div>
      </header>

      <GalleryClient />
    </>
  );
}
