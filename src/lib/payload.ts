import configPromise from '@/payload.config'
import { getPayloadHMR } from '@payloadcms/next/utilities'

export const getPayloadClient = async () => {
  const payload = await getPayloadHMR({
    config: configPromise,
  })

  return payload
}
