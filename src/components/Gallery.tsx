"use client";

import React, { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Camera } from "lucide-react";

interface GalleryImage {
  src: string;
  alt: string;
  caption?: string;
  category?: string;
}

interface GalleryProps {
  images: GalleryImage[];
  title?: string;
  subtitle?: string;
}

export default function Gallery({ images, title, subtitle }: GalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const open = (index: number) => setSelectedIndex(index);
  const close = () => setSelectedIndex(null);

  const goPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === 0 ? images.length - 1 : selectedIndex - 1);
  };
  const goNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex === null) return;
    setSelectedIndex(selectedIndex === images.length - 1 ? 0 : selectedIndex + 1);
  };

  return (
    <>
      {(title || subtitle) && (
        <div className="text-center max-w-2xl mx-auto mb-10">
          {title && (
            <div className="inline-flex items-center gap-2 bg-[#e6f4f1] text-[#004d3d] px-3.5 py-1.5 rounded-full border border-emerald-100 text-xs font-black uppercase tracking-wider mb-3">
              <Camera className="w-3.5 h-3.5 text-emerald-600" />
              Bildgalleri
            </div>
          )}
          {title && <h2 className="text-3xl font-black text-[#004d3d] tracking-tight">{title}</h2>}
          {subtitle && <p className="text-sm text-slate-500 mt-2 font-medium">{subtitle}</p>}
        </div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => open(idx)}
            className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 aspect-square shadow-sm hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-emerald-400"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {img.caption && (
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent p-3 text-left opacity-0 group-hover:opacity-100 transition-opacity">
                <p className="text-[10px] text-white font-bold leading-tight">{img.caption}</p>
              </div>
            )}
            {img.category && (
              <span className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-[#004d3d] text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full shadow-sm">
                {img.category}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 md:p-8"
          onClick={close}
        >
          <button
            onClick={close}
            className="absolute top-4 right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Stäng"
          >
            <X className="w-6 h-6" />
          </button>

          <button
            onClick={goPrev}
            className="absolute left-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Föregående"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={goNext}
            className="absolute right-4 text-white/80 hover:text-white p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
            aria-label="Nästa"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="relative w-full max-w-4xl max-h-[80vh] aspect-[4/3]" onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[selectedIndex].src}
              alt={images[selectedIndex].alt}
              fill
              sizes="100vw"
              className="object-contain rounded-xl"
              priority
            />
            {images[selectedIndex].caption && (
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-4 rounded-b-xl">
                <p className="text-white text-sm font-medium text-center">{images[selectedIndex].caption}</p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
