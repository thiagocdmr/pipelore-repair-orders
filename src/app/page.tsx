import { RepairOrdersList } from '@/components/repair-orders-list'
import { db } from '@/db'
import { repairOrders } from '@/db/schema'
import { desc } from 'drizzle-orm'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const orders = await db.select().from(repairOrders).orderBy(desc(repairOrders.createdAt))

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Ordens de Serviço de Reparo
          </h1>
          <p className="text-gray-600">
            Sistema de gerenciamento de ordens de serviço - Pipelore
          </p>
        </header>

        <RepairOrdersList orders={orders} />
      </div>
    </main>
  )
}
