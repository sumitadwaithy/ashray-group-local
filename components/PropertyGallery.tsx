import React, { useState, useEffect } from "react";

interface Props {
  images: string[];
}

const PropertyGallery: React.FC<Props> = ({ images }) => {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);

  // AUTO SLIDE
  useEffect(() => {
    if (!images || images.length <= 1 || open) return;

    const interval = setInterval(() => {
      setActive(prev => (prev + 1) % images.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [images, open]);

  if (!images || images.length === 0) return null;

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      setZoom(z => Math.min(z + 0.15, 3));
    } else {
      setZoom(z => Math.max(z - 0.15, 1));
    }
  };

  return (
    <>
      {/* BIG IMAGE */}
      <div
        className="w-full h-[480px] rounded-xl overflow-hidden cursor-zoom-in bg-black"
        onClick={() => {
          setOpen(true);
          setZoom(1);
        }}
      >
        <img
          src={images[active] || "/placeholder.jpg"}
          alt="Property"
          className="w-full h-full object-cover transition-opacity duration-700"
        />
      </div>

      {/* THUMBNAILS */}
      <div className="grid grid-cols-6 gap-3 mt-4">
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            onClick={() => setActive(i)}
            className={`h-20 w-full object-cover rounded-lg cursor-pointer border-2 transition-all
              ${
                active === i
                  ? "border-red-600 scale-105"
                  : "border-transparent opacity-80 hover:opacity-100"
              }`}
          />
        ))}
      </div>

      {/* FULLSCREEN VIEWER - Extremly high Z to cover even fixed Navbar */}
      {open && (
        <div
          className="fixed inset-0 z-[7000] bg-black/95 flex items-center justify-center"
          onClick={() => setOpen(false)}
        >
          {/* INNER CONTENT (STOP PROPAGATION) */}
          <div
            className="relative flex items-center justify-center w-full h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* CLOSE */}
            <button
              className="absolute top-8 right-8 text-white hover:text-red-500 transition-colors z-[7010]"
              onClick={() => setOpen(false)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>

            {/* IMAGE */}
            <img
              src={images[active] || "/placeholder.jpg"}
              onWheel={handleWheel}
              style={{ transform: `scale(${zoom})` }}
              className="max-h-[85vh] max-w-[90vw] transition-transform duration-200 cursor-zoom-in object-contain shadow-2xl"
            />

            {/* PREV */}
            <button
              className="absolute left-8 bg-white/10 hover:bg-white/20 p-4 rounded-full text-white transition-all select-none"
              onClick={() => {
                setActive(prev => (prev - 1 + images.length) % images.length);
                setZoom(1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="15 18 9 12 15 6"></polyline></svg>
            </button>

            {/* NEXT */}
            <button
              className="absolute right-8 bg-white/10 hover:bg-white/20 p-4 rounded-full text-white transition-all select-none"
              onClick={() => {
                setActive(prev => (prev + 1) % images.length);
                setZoom(1);
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"></polyline></svg>
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyGallery;