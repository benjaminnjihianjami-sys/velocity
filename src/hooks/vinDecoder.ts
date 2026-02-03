import type { CollectionBeforeValidateHook } from 'payload'
import axios from 'axios'

export const vinDecoder: CollectionBeforeValidateHook = async ({ data, req, operation }) => {
  // Only run on create or when VIN changes
  if (operation === 'create' || (operation === 'update' && data?.vin)) {
    const vin = data?.vin

    if (vin && vin.length === 17) {
      try {
        // Call NHTSA vPIC API
        const response = await axios.get(
          `https://vpic.nhtsa.dot.gov/api/vehicles/decodevin/${vin}?format=json`
        )

        if (response.data && response.data.Results) {
          const results = response.data.Results

          // Helper function to get value from results
          const getValue = (variableId: number): string | null => {
            const item = results.find((r: any) => r.VariableId === variableId)
            return item?.Value && item.Value !== 'Not Applicable' ? item.Value : null
          }

          // Map NHTSA data to our fields
          // Only populate if field is empty (don't override manual edits)
          if (!data.make) {
            const make = getValue(26) // Make
            if (make) data.make = make
          }

          if (!data.model) {
            const model = getValue(28) // Model
            if (model) data.model = model
          }

          if (!data.year) {
            const year = getValue(29) // Model Year
            if (year) data.year = parseInt(year, 10)
          }

          if (!data.trim) {
            const trim = getValue(109) // Trim
            if (trim) data.trim = trim
          }

          if (!data.bodyType) {
            const bodyClass = getValue(5) // Body Class
            if (bodyClass) {
              // Map NHTSA body classes to our bodyType options
              const bodyTypeMap: Record<string, string> = {
                'Sport Utility Vehicle (SUV)/Multi-Purpose Vehicle (MPV)': 'suv',
                'Sedan/Saloon': 'sedan',
                'Pickup': 'truck',
                'Coupe': 'coupe',
                'Convertible/Cabriolet': 'convertible',
                'Van': 'van',
                'Wagon': 'wagon',
                'Hatchback/Liftback/Notchback': 'hatchback',
              }

              // Try exact match first
              if (bodyTypeMap[bodyClass]) {
                data.bodyType = bodyTypeMap[bodyClass]
              } else {
                // Try partial match
                const lowerBodyClass = bodyClass.toLowerCase()
                if (lowerBodyClass.includes('suv')) data.bodyType = 'suv'
                else if (lowerBodyClass.includes('sedan')) data.bodyType = 'sedan'
                else if (lowerBodyClass.includes('pickup') || lowerBodyClass.includes('truck'))
                  data.bodyType = 'truck'
                else if (lowerBodyClass.includes('coupe')) data.bodyType = 'coupe'
                else if (lowerBodyClass.includes('convertible')) data.bodyType = 'convertible'
                else if (lowerBodyClass.includes('van')) data.bodyType = 'van'
                else if (lowerBodyClass.includes('wagon')) data.bodyType = 'wagon'
                else if (lowerBodyClass.includes('hatchback')) data.bodyType = 'hatchback'
              }
            }
          }

          // Auto-generate stock number if not provided
          if (!data.stockNumber && data.year && data.make) {
            const timestamp = Date.now().toString().slice(-6)
            data.stockNumber = `${data.year}${data.make.substring(0, 3).toUpperCase()}${timestamp}`
          }

          req.payload.logger.info(`VIN decoded successfully for ${vin}`)
        }
      } catch (error) {
        // Log error but don't fail the operation
        req.payload.logger.error(`Failed to decode VIN ${vin}: ${error}`)
        // Allow manual entry if API fails
      }
    }
  }

  return data
}
