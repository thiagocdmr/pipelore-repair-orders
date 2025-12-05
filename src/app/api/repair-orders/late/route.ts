import { db } from '@/db'
import { repairOrders } from '@/db/schema'
import { and, lt, ne } from 'drizzle-orm'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const now = new Date()
    
    const lateOrders = await db
      .select()
      .from(repairOrders)
      .where(
        and(
          lt(repairOrders.dueDate, now),
          ne(repairOrders.status, 'COMPLETED'),
          ne(repairOrders.status, 'CANCELLED')
        )
      )
      .orderBy(repairOrders.dueDate)

    return NextResponse.json(lateOrders)
  } catch (error) {
    console.error('Error fetching late repair orders:', error)
    return NextResponse.json(
      { error: 'Failed to fetch late repair orders' },
      { status: 500 }
    )
  }
}
