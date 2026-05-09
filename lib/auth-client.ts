import { signIn, signOut } from 'next-auth/react'
import { getServerSession } from 'next-auth/next'

export const getSession = async () => {
  return await getServerSession()
}

export { signIn, signOut, getSession }
