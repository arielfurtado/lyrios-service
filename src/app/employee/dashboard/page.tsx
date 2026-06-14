import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_NAME, getEmployeeIdFromCookie } from '@/lib/auth'

export default async function EmployeeDashboard() {
  const cookieStore = await cookies()
  const employeeId = getEmployeeIdFromCookie(cookieStore.get(COOKIE_NAME)?.value)

  if (employeeId) {
    redirect(`/employee/employees/${employeeId}`)
  }

  redirect('/login')
}
