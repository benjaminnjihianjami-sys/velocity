import config from '@/payload.config'
import { getPayload } from 'payload'
import React from 'react'

export default async function NotFound() {
  const payload = await getPayload({ config })
  return <div>Not Found</div>
}
