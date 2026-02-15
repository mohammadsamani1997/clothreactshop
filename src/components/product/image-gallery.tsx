"use client";

import Image from "next/image";
import { useState } from "react";

import type { ProductImage } from "@/types/product";

type ImageGalleryProps = {
  images: ProductImage[];
  title: string;
};

export function ImageGallery({ images, title }: ImageGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const selectedImage = images[selectedIndex] ?? images[0];

  return (
    <div className="space-y-3">
      <div className="relative aspect-square overflow-hidden rounded-2xl bg-zinc-100">
        <Image
          src={selectedImage.url}
          alt={selectedImage.alt ?? title}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
        />
      </div>
      <div className="grid grid-cols-4 gap-2">
        {images.map((image, index) => (
          <button
            key={`${image.url}-${index}`}
            type="button"
            onClick={() => setSelectedIndex(index)}
            className={`relative aspect-square overflow-hidden rounded-lg border ${
              selectedIndex === index ? "border-zinc-900" : "border-zinc-200"
            }`}
            aria-label={`نمایش تصویر ${index + 1}`}
          >
            <Image
              src={image.url}
              alt={image.alt ?? `${title} ${index + 1}`}
              fill
              className="object-cover"
              sizes="120px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
