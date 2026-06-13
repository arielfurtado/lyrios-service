import { Header } from '@/components/layout/Header'

export default function SupervisorDashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header titulo="Supervisor Dashboard" />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Supervisor</h1>
      </main>
    </div>
  )
}
