import { getPayloadClient } from '@/lib/payload'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { VehicleCard } from '@/components/VehicleCard'
import { FilterSidebar } from '@/components/FilterSidebar'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Inventory - Velocity',
  description: 'Browse our complete inventory of quality vehicles',
}

interface SearchParams {
  make?: string
  bodyType?: string
  price_min?: string
  price_max?: string
  year_min?: string
  year_max?: string
}

export default async function InventoryPage({
  searchParams,
}: {
  searchParams: Promise<SearchParams>
}) {
  const params = await searchParams
  const payload = await getPayloadClient()

  // Build query filters
  const where: any = {
    status: {
      equals: 'available',
    },
  }

  if (params.make) {
    where.make = {
      equals: params.make,
    }
  }

  if (params.bodyType) {
    where.bodyType = {
      equals: params.bodyType,
    }
  }

  if (params.price_min || params.price_max) {
    where.price = {}
    if (params.price_min) {
      where.price.greater_than_equal = parseInt(params.price_min)
    }
    if (params.price_max) {
      where.price.less_than_equal = parseInt(params.price_max)
    }
  }

  if (params.year_min || params.year_max) {
    where.year = {}
    if (params.year_min) {
      where.year.greater_than_equal = parseInt(params.year_min)
    }
    if (params.year_max) {
      where.year.less_than_equal = parseInt(params.year_max)
    }
  }

  // Fetch vehicles
  const vehicles = await payload.find({
    collection: 'vehicles',
    where,
    limit: 50,
    sort: '-createdAt',
  })

  // Get unique makes for filter
  const allVehicles = await payload.find({
    collection: 'vehicles',
    where: {
      status: { equals: 'available' },
    },
    limit: 1000,
  })

  const uniqueMakes = Array.from(
    new Set(allVehicles.docs.map((v) => v.make))
  ).sort()

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">Our Inventory</h1>
            <p className="text-slate-600">
              {vehicles.totalDocs} vehicle{vehicles.totalDocs !== 1 ? 's' : ''} available
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <FilterSidebar makes={uniqueMakes} currentParams={params} />
            </aside>

            {/* Vehicle Grid */}
            <div className="lg:col-span-3">
              {vehicles.docs.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {vehicles.docs.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <p className="text-xl text-slate-600">
                    No vehicles match your search criteria.
                  </p>
                  <p className="text-slate-500 mt-2">
                    Try adjusting your filters or{' '}
                    <a href="/inventory" className="text-blue-600 hover:underline">
                      view all vehicles
                    </a>
                    .
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
