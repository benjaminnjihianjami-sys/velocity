import Link from 'next/link'
import Image from 'next/image'
import { Card, CardContent, CardFooter } from './ui/card'
import { Badge } from './ui/badge'
import { formatPrice, formatMileage } from '@/lib/utils'
import type { Vehicle, Media } from '@/payload-types'

interface VehicleCardProps {
  vehicle: Vehicle
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const firstImage = vehicle.gallery?.[0]?.image as Media | undefined
  const imageUrl = firstImage?.url || '/placeholder-car.jpg'
  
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
    <Link href={`/inventory/${vehicle.slug}`}>
      <Card className="hover:shadow-lg transition-shadow overflow-hidden">
        <div className="relative aspect-[4/3] bg-slate-100">
          {imageUrl && (
            <Image
              src={imageUrl}
              alt={`${vehicle.year} ${vehicle.make} ${vehicle.model}`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          )}
          <div className="absolute top-2 right-2">
            <Badge variant={statusVariant}>{statusLabel}</Badge>
          </div>
          {vehicle.featured && (
            <div className="absolute top-2 left-2">
              <Badge variant="default">Featured</Badge>
            </div>
          )}
        </div>
        
        <CardContent className="p-4">
          <h3 className="font-bold text-lg mb-2">
            {vehicle.year} {vehicle.make} {vehicle.model}
          </h3>
          {vehicle.trim && (
            <p className="text-sm text-slate-600 mb-2">{vehicle.trim}</p>
          )}
          <div className="flex items-center gap-4 text-sm text-slate-600">
            <span>{formatMileage(vehicle.mileage)} miles</span>
            {vehicle.bodyType && (
              <span className="capitalize">{vehicle.bodyType}</span>
            )}
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0">
          <p className="text-2xl font-bold text-slate-900">
            {formatPrice(vehicle.price)}
          </p>
        </CardFooter>
      </Card>
    </Link>
  )
}
