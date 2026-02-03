import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { Button } from '@/components/ui/button'
import { VehicleCard } from '@/components/VehicleCard'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'

export default async function HomePage() {
  const payload = await getPayloadClient()

  // Fetch featured vehicles
  const featuredVehicles = await payload.find({
    collection: 'vehicles',
    where: {
      featured: {
        equals: true,
      },
      status: {
        equals: 'available',
      },
    },
    limit: 6,
  })

  // Fetch latest arrivals
  const latestVehicles = await payload.find({
    collection: 'vehicles',
    where: {
      status: {
        equals: 'available',
      },
    },
    sort: '-createdAt',
    limit: 8,
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-slate-900 to-slate-700 text-white py-20">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl">
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Find Your Perfect Vehicle
              </h1>
              <p className="text-xl mb-8 text-slate-200">
                Browse our extensive inventory of quality pre-owned and new vehicles. 
                Expert service, competitive pricing, and hassle-free financing.
              </p>
              <div className="flex gap-4">
                <Link href="/inventory">
                  <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                    Browse Inventory
                  </Button>
                </Link>
                <Link href="/contact">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Search by Body Type */}
        <section className="py-16 bg-slate-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 text-center">Search by Body Type</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { type: 'suv', label: 'SUV' },
                { type: 'sedan', label: 'Sedan' },
                { type: 'truck', label: 'Truck' },
                { type: 'coupe', label: 'Coupe' },
              ].map((category) => (
                <Link 
                  key={category.type}
                  href={`/inventory?bodyType=${category.type}`}
                  className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow text-center"
                >
                  <div className="text-4xl mb-2">🚗</div>
                  <h3 className="font-semibold">{category.label}</h3>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Vehicles */}
        {featuredVehicles.docs.length > 0 && (
          <section className="py-16">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold mb-8">Featured Vehicles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredVehicles.docs.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Latest Arrivals */}
        {latestVehicles.docs.length > 0 && (
          <section className="py-16 bg-slate-50">
            <div className="container mx-auto px-4">
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Latest Arrivals</h2>
                <Link href="/inventory">
                  <Button variant="outline">View All</Button>
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {latestVehicles.docs.map((vehicle) => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Call to Action */}
        <section className="py-16 bg-slate-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
            <p className="text-xl mb-8 text-slate-300">
              Visit our dealership or contact us today to find your perfect vehicle.
            </p>
            <Link href="/contact">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-slate-100">
                Contact Us Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
