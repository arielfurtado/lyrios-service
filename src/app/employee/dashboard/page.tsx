import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'
import { COOKIE_NAME, getEmployeeIdFromCookie } from '@/lib/auth'
import { getById } from '@/lib/mock-store'
import type { Employee } from '@/lib/types'
import { Header } from '@/components/layout/Header'
import { DashboardEmployee } from '@/components/employee/DashboardEmployee'

export default async function EmployeeDashboardPage() {
  const cookieStore = await cookies()
  const employeeId = getEmployeeIdFromCookie(cookieStore.get(COOKIE_NAME)?.value)

  if (!employeeId) {
    redirect('/login')
  }

  const employee = getById<Employee>('employees', employeeId)

  if (!employee) {
    redirect('/login')
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">My Dashboard</h1>
        <DashboardEmployee employee={employee} />
      </main>
    </div>
  )
}
