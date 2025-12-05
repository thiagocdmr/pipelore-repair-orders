'use client'

import { deleteRepairOrder } from '@/app/actions/repair-orders'
import { AlertTriangle } from 'lucide-react'
import { useState } from 'react'

interface DeleteConfirmationModalProps {
  orderId: string
  orderTitle: string
  onClose: () => void
}

export function DeleteConfirmationModal({
  orderId,
  orderTitle,
  onClose,
}: DeleteConfirmationModalProps) {
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      await deleteRepairOrder(orderId)
      onClose()
    } catch (error) {
      console.error('Error deleting order:', error)
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
            <AlertTriangle className="text-red-600" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Confirmar Exclusão</h3>
          </div>
        </div>

        <p className="text-gray-600 mb-6">
          Tem certeza que deseja excluir a ordem de serviço{' '}
          <span className="font-semibold">"{orderTitle}"</span>? Esta ação não pode ser desfeita.
        </p>

        <div className="flex gap-3">
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex-1 bg-red-600 text-white py-2 px-4 rounded-md hover:bg-red-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-medium"
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </button>
          <button
            onClick={onClose}
            disabled={isDeleting}
            className="flex-1 border border-gray-300 py-2 px-4 rounded-md hover:bg-gray-50 transition-colors font-medium"
          >
            Cancelar
          </button>
        </div>
      </div>
    </div>
  )
}
