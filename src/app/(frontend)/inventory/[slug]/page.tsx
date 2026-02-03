import { getPayloadClient } from '@/lib/payload'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { VehicleGallery } from '@/components/VehicleGallery'
import { SpecTable } from '@/components/SpecTable'
import { ContactForm } from '@/components/ContactForm'
import { Badge } from '@/components/ui/badge'
import { formatPrice, formatMileage } from '@/lib/utils'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

interface VehiclePageProps {
  params: Promise<{
    slug: string
  }>
}

export async function generateMetadata({ params }: VehiclePageProps): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayloadClient()

  const vehicles = await payload.find({
    collection: 'vehicles',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const vehicle = vehicles.docs[0]

  if (!vehicle) {
    return {
      title: 'Vehicle Not Found',
    }
  }

  return {
    title: `${vehicle.year} ${vehicle.make} ${vehicle.model} - Velocity`,
    description: `${vehicle.year} ${vehicle.make} ${vehicle.model} ${vehicle.trim || ''} - ${formatMileage(vehicle.mileage)} miles - ${formatPrice(vehicle.price)}`,
    openGraph: {
      title: `${vehicle.year} ${vehicle.make} ${vehicle.model}`,
      description: `${formatMileage(vehicle.mileage)} miles - ${formatPrice(vehicle.price)}`,
      images: vehicle.gallery?.[0]?.image
        ? [(vehicle.gallery[0].image as any).url]
        : [],
    },
  }
}

export default async function VehiclePage({ params }: VehiclePageProps) {
  const { slug } = await params
  const payload = await getPayloadClient()

  const vehicles = await payload.find({
    collection: 'vehicles',
    where: {
      slug: {
        equals: slug,
      },
    },
    limit: 1,
  })

  const vehicle = vehicles.docs[0]

  if (!vehicle) {
    notFound()
  }

  const statusVariant = {
    available: 'success',
    pending: 'warning',
    sold: 'destructive',
  }[vehicle.status] as 'success' | 'warning' | 'destructive'

  const statusLabel = {
    available: 'Available',
    pending: 'Pending',
    sold: 'Sold',
  }[vehicle.status]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header Section */}
          <div className="mb-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold mb-2">
                  {vehicle.year} {vehicle.make} {vehicle.model}
                </h1>
                {vehicle.trim && (
                  <p className="text-xl text-slate-600">{vehicle.trim}</p>
                )}
              </div>
              <Badge variant={statusVariant} className="text-lg px-4 py-2">
                {statusLabel}
              </Badge>
            </div>

            <div className="flex items-center gap-6 text-slate-600">
              <span className="text-3xl font-bold text-slate-900">
                {formatPrice(vehicle.price)}
              </span>
              <span>•</span>
              <span>{formatMileage(vehicle.mileage)} miles</span>
              <span>•</span>
              <span className="capitalize">{vehicle.bodyType}</span>
              <span>•</span>
              <span>Stock #{vehicle.stockNumber}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Gallery */}
              <VehicleGallery vehicle={vehicle} />

              {/* Description */}
              {vehicle.description && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Description</h2>
                  <div className="prose max-w-none">
                    {/* Render rich text content */}
                    <div dangerouslySetInnerHTML={{ __html: JSON.stringify(vehicle.description) }} />
                  </div>
                </div>
              )}

              {/* Features */}
              {vehicle.features && vehicle.features.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold mb-4">Features</h2>
                  <ul className="grid grid-cols-2 gap-2">
                    {vehicle.features.map((item, index) => (
                      <li key={index} className="flex items-center gap-2">
                        <span className="text-green-600">✓</span>
                        <span>{item.feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Specifications */}
              <div>
                <h2 className="text-2xl font-bold mb-4">Specifications</h2>
                <SpecTable vehicle={vehicle} />
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-20">
                <ContactForm vehicle={vehicle} />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
