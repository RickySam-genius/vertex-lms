import { serverClient } from './client'
import type { QueryParams } from 'next-sanity'

/**
 * Server-only fetch wrapper using authenticated Sanity client
 * Use this in Server Components, API routes, and server actions
 * Never expose the token to the browser
 */
export async function sanityFetch<QueryResponse>({
  query,
  params = {},
  tags = [],
}: {
  query: string
  params?: QueryParams
  tags?: string[]
}): Promise<QueryResponse> {
  return serverClient.fetch<QueryResponse>(query, params, {
    next: {
      revalidate: process.env.NODE_ENV === 'development' ? 0 : 3600, // 1 hour in production
      tags,
    },
  })
}
