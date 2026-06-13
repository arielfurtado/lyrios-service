import { Header } from '@/components/layout/Header'

export default function FuncionarioDashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      <Header titulo="Funcionário Dashboard" />
      <main className="flex-1 p-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Funcionário</h1>
      </main>
    </div>
  )
}
