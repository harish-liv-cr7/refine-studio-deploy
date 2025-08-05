"use client"

import Image from "next/image"

export function GallerySection() {
  const galleryImages = [
    {
      src: "/chair.jpeg",
      alt: "Salon Chair",
      service: "Premium Styling Station"
    },
    {
      src: "/inside.jpeg",
      alt: "Salon Interior",
      service: "Elegant Atmosphere"
    },
    {
      src: "/outside.jpeg",
      alt: "Salon Exterior",
      service: "Refine Studio"
    }
  ]

  return (
    <div className="mt-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryImages.map((image, index) => (
          <div
            key={index}
            className="relative overflow-hidden rounded-[20px] group animate-fade-in"
            style={{animationDelay: `${index * 0.2}s`}}
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-[20px] shadow-[0_8px_30px_rgba(0,0,0,0.3)]">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              
              {/* Glass overlay on hover */}
              <div className="absolute inset-0 bg-[rgba(255,255,255,0.1)] backdrop-blur-[8px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-white font-semibold text-lg mb-2">{image.service}</h3>
                  <p className="text-[#B0B0B0] text-sm">Experience luxury</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

