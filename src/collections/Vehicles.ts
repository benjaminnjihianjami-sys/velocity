import type { CollectionConfig } from 'payload'
import { vinDecoder } from '../hooks/vinDecoder'

export const Vehicles: CollectionConfig = {
  slug: 'vehicles',
  admin: {
    useAsTitle: 'stockNumber',
    defaultColumns: ['stockNumber', 'year', 'make', 'model', 'status', 'price'],
  },
  hooks: {
    beforeValidate: [vinDecoder],
  },
  fields: [
    {
      name: 'vin',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      label: 'VIN (Vehicle Identification Number)',
      admin: {
        description: 'Enter VIN to auto-populate vehicle details',
      },
    },
    {
      name: 'stockNumber',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Auto-generated or manual entry',
      },
    },
    {
      name: 'status',
      type: 'select',
      required: true,
      defaultValue: 'available',
      options: [
        { label: 'Available', value: 'available' },
        { label: 'Pending', value: 'pending' },
        { label: 'Sold', value: 'sold' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'price',
          type: 'number',
          required: true,
          min: 0,
          label: 'Price ($)',
        },
        {
          name: 'mileage',
          type: 'number',
          required: true,
          min: 0,
          label: 'Mileage (miles)',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'year',
          type: 'number',
          required: true,
          min: 1900,
          max: new Date().getFullYear() + 1,
          admin: {
            description: 'Auto-populated from VIN',
          },
        },
        {
          name: 'make',
          type: 'text',
          required: true,
          admin: {
            description: 'Auto-populated from VIN',
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'model',
          type: 'text',
          required: true,
          admin: {
            description: 'Auto-populated from VIN',
          },
        },
        {
          name: 'trim',
          type: 'text',
          admin: {
            description: 'Auto-populated from VIN (if available)',
          },
        },
      ],
    },
    {
      name: 'bodyType',
      type: 'select',
      options: [
        { label: 'SUV', value: 'suv' },
        { label: 'Sedan', value: 'sedan' },
        { label: 'Truck', value: 'truck' },
        { label: 'Coupe', value: 'coupe' },
        { label: 'Convertible', value: 'convertible' },
        { label: 'Van', value: 'van' },
        { label: 'Wagon', value: 'wagon' },
        { label: 'Hatchback', value: 'hatchback' },
      ],
      admin: {
        description: 'Auto-populated from VIN',
      },
    },
    {
      name: 'gallery',
      type: 'array',
      label: 'Photo Gallery',
      minRows: 1,
      maxRows: 20,
      fields: [
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          required: true,
        },
      ],
    },
    {
      name: 'features',
      type: 'array',
      label: 'Vehicle Features',
      fields: [
        {
          name: 'feature',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'description',
      type: 'richText',
      label: 'Vehicle Description',
    },
    {
      name: 'slug',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
      hooks: {
        beforeValidate: [
          ({ data, operation, value }) => {
            if (operation === 'create' || !value) {
              if (data?.year && data?.make && data?.model && data?.stockNumber) {
                return `${data.year}-${data.make}-${data.model}-${data.stockNumber}`
                  .toLowerCase()
                  .replace(/[^a-z0-9]+/g, '-')
                  .replace(/(^-|-$)/g, '')
              }
            }
            return value
          },
        ],
      },
    },
    {
      name: 'featured',
      type: 'checkbox',
      label: 'Featured Vehicle',
      defaultValue: false,
      admin: {
        position: 'sidebar',
        description: 'Show on homepage',
      },
    },
  ],
}
