'use client'

import Image from 'next/image'
import { useState } from 'react'
import type { Vehicle, Media } from '@/payload-types'

interface VehicleGalleryProps {
  vehicle: Vehicle
}

export function VehicleGallery({ vehicle }: VehicleGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const images = vehicle.gallery?.map((item) => item.image as Media) || []

  if (images.length === 0) {
    return (
      <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
        <p className="text-slate-400">No images available</p>
      </div>
    )
  }

  const selectedImage = images[selectedIndex]

  return (
    <div className="space-y-4">
      {/* Main Image */}
      <div className="relative aspect-video bg-slate-100 rounded-lg overflow-hidden">
        <Image
          src={selectedImage.url || '/placeholder-car.jpg'}
          alt={selectedImage.alt || `${vehicle.year} ${vehicle.make} ${vehicle.model}`}
          fill
          className="object-cover"
          sizes="(max-width: 1200px) 100vw, 66vw"
          priority
        />
      </div>

      {/* Thumbnail Grid */}
      {images.length > 1 && (
        <div className="grid grid-cols-6 gap-2">
          {images.map((image, index) => (
            <button
              key={index}
              onClick={() => setSelectedIndex(index)}
              className={`relative aspect-video rounded-md overflow-hidden border-2 transition-all ${
                index === selectedIndex
                  ? 'border-blue-600 ring-2 ring-blue-200'
                  : 'border-transparent hover:border-slate-300'
              }`}
            >
              <Image
                src={image.url || '/placeholder-car.jpg'}
                alt={image.alt || `View ${index + 1}`}
                fill
                className="object-cover"
                sizes="150px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
