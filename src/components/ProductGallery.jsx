import React from "react";

const ProductGallery = () => {
  const images = [
    {
      label: "Main photo",
      alt: "Pepperoni pizza package front",
      src: "https://via.placeholder.com/400x280?text=Main+Photo",
    },
    {
      label: "Side photo",
      alt: "Pepperoni pizza side view",
      src: "https://via.placeholder.com/400x280?text=Side+Photo",
    },
    {
      label: "Pallet photo",
      alt: "Pallet of pizza boxes",
      src: "https://via.placeholder.com/400x280?text=Pallet+Photo",
    },
  ];

  return (
    <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-sky-600">
            Product Photo Gallery
          </p>
          <h2 className="mt-1 text-xl font-semibold text-slate-900">
            Recognize packaging faster
          </h2>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {images.map((image) => (
          <div
            key={image.label}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 shadow-sm"
          >
            <img
              className="h-48 w-full object-cover"
              src={image.src}
              alt={image.alt}
            />
            <div className="p-4">
              <p className="text-sm font-semibold text-slate-900">
                {image.label}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductGallery;
