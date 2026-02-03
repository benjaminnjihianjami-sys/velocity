import type { Vehicle } from '@/payload-types'
import { formatMileage } from '@/lib/utils'

interface SpecTableProps {
  vehicle: Vehicle
}

export function SpecTable({ vehicle }: SpecTableProps) {
  const specs = [
    { label: 'VIN', value: vehicle.vin },
    { label: 'Stock Number', value: vehicle.stockNumber },
    { label: 'Year', value: vehicle.year },
    { label: 'Make', value: vehicle.make },
    { label: 'Model', value: vehicle.model },
    { label: 'Trim', value: vehicle.trim || 'N/A' },
    { label: 'Body Type', value: vehicle.bodyType ? vehicle.bodyType.charAt(0).toUpperCase() + vehicle.bodyType.slice(1) : 'N/A' },
    { label: 'Mileage', value: `${formatMileage(vehicle.mileage)} miles` },
    { label: 'Status', value: vehicle.status.charAt(0).toUpperCase() + vehicle.status.slice(1) },
  ]

  return (
    <div className="border rounded-lg overflow-hidden">
      <table className="w-full">
        <tbody>
          {specs.map((spec, index) => (
            <tr
              key={spec.label}
              className={index % 2 === 0 ? 'bg-slate-50' : 'bg-white'}
            >
              <td className="px-4 py-3 font-medium text-slate-600 w-1/3">
                {spec.label}
              </td>
              <td className="px-4 py-3">{spec.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
