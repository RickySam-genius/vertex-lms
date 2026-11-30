import { createClient } from 'next-sanity'

import { apiVersion, dataset, projectId } from '../env'

// Public client for browser/Studio use
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true, // Set to false if statically generating pages, using ISR or tag-based revalidation
})

// Server-only client with token for authenticated reads
export const serverClient = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: false, // Server-side reads should not use CDN
  token: process.env.SANITY_API_TOKEN, // Read token from env
  perspective: 'published', // Only published documents
})
