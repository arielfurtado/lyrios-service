import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { getRoleFromCookie, dashboardByRole } from '@/lib/auth'

export default async function Home() {
  const cookieStore = await cookies()
  const cookieValue = cookieStore.get('session')?.value
  const role = getRoleFromCookie(cookieValue)

  if (role) {
    redirect(dashboardByRole(role))
  } else {
    redirect('/login')
  }
}
