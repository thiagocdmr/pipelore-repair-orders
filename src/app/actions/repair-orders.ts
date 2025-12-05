'use server'

import { db } from '@/db'
import { repairOrders } from '@/db/schema'
import { repairOrderSchema } from '@/lib/validations'
import { eq } from 'drizzle-orm'
import { revalidatePath } from 'next/cache'

export async function createRepairOrder(formData: FormData) {
  try {
    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      location: formData.get('location') as string,
      priority: formData.get('priority') as string,
      status: (formData.get('status') as string) || 'OPEN',
      dueDate: formData.get('dueDate') as string,
    }

    const validated = repairOrderSchema.parse(data)

    await db.insert(repairOrders).values({
      ...validated,
      dueDate: new Date(validated.dueDate),
    })

    revalidatePath('/')
    return { success: true, message: 'Ordem de serviço criada com sucesso!' }
  } catch (error) {
    console.error('Error creating repair order:', error)
    return { success: false, message: 'Erro ao criar ordem de serviço' }
  }
}

export async function updateRepairOrder(id: string, formData: FormData) {
  try {
    const data = {
      title: formData.get('title') as string,
      description: formData.get('description') as string,
      location: formData.get('location') as string,
      priority: formData.get('priority') as string,
      status: formData.get('status') as string,
      dueDate: formData.get('dueDate') as string,
    }

    const validated = repairOrderSchema.parse(data)

    const updateData: any = {
      ...validated,
      dueDate: new Date(validated.dueDate),
      updatedAt: new Date(),
    }

    // If status is COMPLETED, set completedAt
    if (validated.status === 'COMPLETED') {
      updateData.completedAt = new Date()
    } else {
      updateData.completedAt = null
    }

    await db.update(repairOrders).set(updateData).where(eq(repairOrders.id, id))

    revalidatePath('/')
    return { success: true, message: 'Ordem de serviço atualizada com sucesso!' }
  } catch (error) {
    console.error('Error updating repair order:', error)
    return { success: false, message: 'Erro ao atualizar ordem de serviço' }
  }
}

export async function deleteRepairOrder(id: string) {
  try {
    await db.delete(repairOrders).where(eq(repairOrders.id, id))
    revalidatePath('/')
    return { success: true, message: 'Ordem de serviço excluída com sucesso!' }
  } catch (error) {
    console.error('Error deleting repair order:', error)
    return { success: false, message: 'Erro ao excluir ordem de serviço' }
  }
}
