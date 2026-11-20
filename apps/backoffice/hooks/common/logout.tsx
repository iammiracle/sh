import { gql } from '@apollo/client'
import client from '@/config/apollo-client'

const LOGOUT = gql`
  mutation LOGOUT {
    logout {
      ok
    }
  }
`

/**
 * Clear the server-side HttpOnly cookies before dropping local UI state.
 */
export const handleLogout = async () => {
  try {
    await client.mutate({ mutation: LOGOUT })
  } finally {
    localStorage.clear()
    location.href = (process.env.NEXT_PUBLIC_AUTH_URL as string) + '/login'
  }
}
