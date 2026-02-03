'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import { useState, useEffect } from 'react'

interface FilterSidebarProps {
  makes: string[]
  currentParams: any
}

export function FilterSidebar({ makes, currentParams }: FilterSidebarProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  
  const [filters, setFilters] = useState({
    make: currentParams.make || '',
    bodyType: currentParams.bodyType || '',
    price_min: currentParams.price_min || '',
    price_max: currentParams.price_max || '',
    year_min: currentParams.year_min || '',
    year_max: currentParams.year_max || '',
  })

  const bodyTypes = [
    { value: 'suv', label: 'SUV' },
    { value: 'sedan', label: 'Sedan' },
    { value: 'truck', label: 'Truck' },
    { value: 'coupe', label: 'Coupe' },
    { value: 'convertible', label: 'Convertible' },
    { value: 'van', label: 'Van' },
    { value: 'wagon', label: 'Wagon' },
    { value: 'hatchback', label: 'Hatchback' },
  ]

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  const applyFilters = () => {
    const params = new URLSearchParams()
    
    Object.entries(filters).forEach(([key, value]) => {
      if (value) {
        params.set(key, value)
      }
    })

    router.push(`/inventory?${params.toString()}`)
  }

  const clearFilters = () => {
    setFilters({
      make: '',
      bodyType: '',
      price_min: '',
      price_max: '',
      year_min: '',
      year_max: '',
    })
    router.push('/inventory')
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Filter Vehicles</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Make Filter */}
        <div>
          <label className="block text-sm font-medium mb-2">Make</label>
          <select
            value={filters.make}
            onChange={(e) => handleFilterChange('make', e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          >
            <option value="">All Makes</option>
            {makes.map((make) => (
              <option key={make} value={make}>
                {make}
              </option>
            ))}
          </select>
        </div>

        {/* Body Type Filter */}
        <div>
          <label className="block text-sm font-medium mb-2">Body Type</label>
          <select
            value={filters.bodyType}
            onChange={(e) => handleFilterChange('bodyType', e.target.value)}
            className="w-full border rounded-md px-3 py-2"
          >
            <option value="">All Types</option>
            {bodyTypes.map((type) => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range */}
        <div>
          <label className="block text-sm font-medium mb-2">Price Range</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.price_min}
              onChange={(e) => handleFilterChange('price_min', e.target.value)}
              className="border rounded-md px-3 py-2"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.price_max}
              onChange={(e) => handleFilterChange('price_max', e.target.value)}
              className="border rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Year Range */}
        <div>
          <label className="block text-sm font-medium mb-2">Year</label>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              placeholder="Min"
              value={filters.year_min}
              onChange={(e) => handleFilterChange('year_min', e.target.value)}
              className="border rounded-md px-3 py-2"
            />
            <input
              type="number"
              placeholder="Max"
              value={filters.year_max}
              onChange={(e) => handleFilterChange('year_max', e.target.value)}
              className="border rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-2 pt-4">
          <Button onClick={applyFilters} className="w-full">
            Apply Filters
          </Button>
          <Button onClick={clearFilters} variant="outline" className="w-full">
            Clear All
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
