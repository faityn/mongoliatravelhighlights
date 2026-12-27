"use client";

import { useEffect, useState } from "react";
import { X } from "lucide-react";
import { A11y, Keyboard, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

type GalleryImage = {
  image: string;
  name: string;
};

export default function TourGallery({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex !== null && !images[activeIndex]) {
      setActiveIndex(null);
    }
  }, [activeIndex, images]);

  if (images.length === 0) {
    return (
      <p className="mt-7 rounded-xl border border-white/10 bg-white/[.03] p-6 text-sm text-white/50">
        No destination gallery images have been added.
      </p>
    );
  }

  useEffect(() => {
    if (activeIndex === null) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setActiveIndex(null);
    }

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex]);

  return (
    <>
      <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => (
          <button
            key={`${image.image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Open image ${index + 1}: ${image.name}`}
            className="group relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-white/[.03] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#f3cc86]"
          >
            <img
              src={image.image}
              alt={image.name}
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-black/0 transition group-hover:bg-black/10" />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Destination photo gallery"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            onClick={() => setActiveIndex(null)}
            className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/60 text-white transition hover:bg-white/15"
          >
            <X size={22} />
          </button>
          <div className="w-full max-w-6xl" onClick={(event) => event.stopPropagation()}>
            <Swiper
              modules={[A11y, Keyboard, Navigation, Pagination]}
              initialSlide={activeIndex}
              navigation
              pagination={{ type: "fraction" }}
              keyboard={{ enabled: true }}
              loop={images.length > 1}
              className="tour-gallery-swiper"
            >
              {images.map((image, index) => (
                <SwiperSlide key={`${image.image}-${index}`}>
                  <div className="flex h-[78vh] flex-col items-center justify-center gap-3">
                    <img
                      src={image.image}
                      alt={image.name}
                      className="max-h-[70vh] max-w-full rounded-lg object-contain"
                    />
                    <p className="text-sm text-white/75">{image.name}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </div>
      )}
    </>
  );
}
