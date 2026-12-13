"use client";

import { useEffect, useRef, useState } from "react";

const GALLERY_PHOTOS = [
  "iam1.jpeg",
  "iam2.jpeg",
  "iam3.jpeg",
  "iam4.jpeg",
  "iam5.jpeg",
  "iam6.jpeg",
  "1.jpeg",
  "n1_2.png",
  "n1_5.png",
  "11.jpg",
  "5.jpeg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
  "10.jpg",
  "4.jpeg",
  "13.jpg",
  "14.jpg",
  "15.jpg",
  "16.jpg",
  "17.jpeg",
  "18.jpeg",
  "n1_1.png",
  "2.jpeg",
  "n1_3.jpg",
  "n1_4.png",
] as const;

export default function GalleryClient() {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!selectedPhoto) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedPhoto(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedPhoto]);

  return (
    <>
      <section className="py-14 md:py-16 bg-stone-50 px-4 border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-amber-600 pl-4">
            Inauguration &amp; Ground Action (Official Videos)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-14">
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 bg-black aspect-video relative">
              <video
                className="w-full h-full object-contain cursor-pointer"
                controls
                preload="metadata"
                poster="/images/iam1.jpeg"
              >
                <source src="/images/iamv1.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md border border-gray-200 bg-black aspect-video relative">
              <video
                className="w-full h-full object-contain cursor-pointer"
                controls
                preload="metadata"
                poster="/images/iam3.jpeg"
              >
                <source src="/images/iamv2.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6 border-l-4 border-red-600 pl-4">
            Media &amp; Coverage (YouTube)
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-2xl overflow-hidden shadow-md bg-black border border-gray-200 flex flex-col">
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/0HcTAch0SV4"
                  title="Vision Bharat | Ajeevan Samarpan Parivaar"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="bg-gray-900 px-4 py-3 flex items-center justify-between text-sm">
                <span className="text-white font-medium truncate mr-2">
                  Vision Bharat | ASP Parivaar
                </span>
                <a
                  href="https://www.youtube.com/watch?v=0HcTAch0SV4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold text-xs whitespace-nowrap bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <i className="fab fa-youtube text-red-500" aria-hidden="true" />{" "}
                  Watch on YouTube
                </a>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden shadow-md bg-black border border-gray-200 flex flex-col">
              <div className="aspect-video w-full bg-black">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/jnDv_G8iLKw"
                  title="AI's Impact on Voters: A Leader's Take"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
              <div className="bg-gray-900 px-4 py-3 flex items-center justify-between text-sm">
                <span className="text-white font-medium truncate mr-2">
                  AI&apos;s Impact on Voters: A Leader&apos;s Take
                </span>
                <a
                  href="https://www.youtube.com/watch?v=jnDv_G8iLKw"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-red-400 hover:text-red-300 font-semibold text-xs whitespace-nowrap bg-gray-800 hover:bg-gray-700 px-3 py-1.5 rounded-lg transition-colors"
                >
                  <i className="fab fa-youtube text-red-500" aria-hidden="true" />{" "}
                  Watch on YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-16 px-4 max-w-7xl mx-auto w-full">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 border-l-4 border-green-700 pl-4">
            Moments of Service
          </h2>
          <p className="text-sm text-gray-500 tabular-nums">
            {GALLERY_PHOTOS.length} photos from community drives
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {GALLERY_PHOTOS.map((fileName, index) => {
            if (failedPhotos[fileName]) return null;
            const imgPath = `/images/${fileName}`;
            return (
              <button
                key={fileName}
                type="button"
                onClick={() => setSelectedPhoto(imgPath)}
                aria-label={`View gallery photo ${index + 1}`}
                className="group relative overflow-hidden rounded-xl border border-gray-200 shadow-sm aspect-[4/3] cursor-pointer bg-stone-100 text-left focus:outline-none focus:ring-2 focus:ring-green-700"
              >
                <img
                  src={imgPath}
                  alt={`ASP Samarpan Moment ${index + 1}`}
                  loading="lazy"
                  onError={() =>
                    setFailedPhotos((prev) => ({ ...prev, [fileName]: true }))
                  }
                  className="w-full h-full object-cover object-[50%_20%]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                  <i
                    className="fas fa-search-plus text-white text-xl opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {selectedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image lightbox"
          className="fixed inset-0 bg-black/85 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-w-4xl max-h-[90vh] flex flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Close lightbox"
              className="absolute -top-11 right-0 text-white text-3xl font-bold hover:text-green-400 focus:outline-none focus:ring-2 focus:ring-green-400 rounded px-2 transition-colors cursor-pointer"
            >
              &times;
            </button>
            <img
              src={selectedPhoto}
              alt="Enlarged gallery photo"
              className="max-w-full max-h-[85vh] object-contain rounded-lg shadow-2xl border border-white/20"
            />
          </div>
        </div>
      )}
    </>
  );
}
