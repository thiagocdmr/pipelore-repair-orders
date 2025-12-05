'use client'

import { RepairOrder } from '@/db/schema'
import { formatDate } from '@/lib/utils'
import { priorityColors, priorityLabels, statusColors, statusLabels } from '@/lib/validations'
import { Edit2, Plus, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { DeleteConfirmationModal } from './delete-confirmation-modal'
import { RepairOrderForm } from './repair-order-form'

interface RepairOrdersListProps {
  orders: RepairOrder[]
}

export function RepairOrdersList({ orders }: RepairOrdersListProps) {
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL')
  const [showForm, setShowForm] = useState(false)
  const [editingOrder, setEditingOrder] = useState<RepairOrder | undefined>()
  const [deletingOrder, setDeletingOrder] = useState<RepairOrder | undefined>()

  const filteredOrders =
    selectedStatus === 'ALL' ? orders : orders.filter((order) => order.status === selectedStatus)

  const handleEdit = (order: RepairOrder) => {
    setEditingOrder(order)
    setShowForm(true)
  }

  const handleCloseForm = () => {
    setShowForm(false)
    setEditingOrder(undefined)
  }

  const handleDelete = (order: RepairOrder) => {
    setDeletingOrder(order)
  }

  const isLate = (order: RepairOrder) => {
    if (order.status === 'COMPLETED' || order.status === 'CANCELLED') return false
    return new Date(order.dueDate) < new Date()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedStatus('ALL')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              selectedStatus === 'ALL'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            Todas ({orders.length})
          </button>
          {Object.entries(statusLabels).map(([value, label]) => {
            const count = orders.filter((o) => o.status === value).length
            return (
              <button
                key={value}
                onClick={() => setSelectedStatus(value)}
                className={`px-4 py-2 rounded-md font-medium transition-colors ${
                  selectedStatus === value
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {label} ({count})
              </button>
            )
          })}
        </div>

        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-md hover:bg-primary-700 transition-colors font-medium"
        >
          <Plus size={20} />
          Nova Ordem
        </button>
      </div>

      {filteredOrders.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg">
          <p className="text-gray-500 text-lg">Nenhuma ordem de serviço encontrada</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {filteredOrders.map((order) => (
            <div
              key={order.id}
              className={`bg-white border rounded-lg p-6 hover:shadow-md transition-shadow ${
                isLate(order) ? 'border-red-300 bg-red-50' : 'border-gray-200'
              }`}
            >
              <div className="flex justify-between items-start gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900 break-words">
                      {order.title}
                    </h3>
                    {isLate(order) && (
                      <span className="flex-shrink-0 px-2 py-1 text-xs font-semibold bg-red-600 text-white rounded">
                        ATRASADA
                      </span>
                    )}
                  </div>

                  <p className="text-gray-600 mb-3 break-words">{order.description}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        statusColors[order.status]
                      }`}
                    >
                      {statusLabels[order.status]} 
                    </span>
                    <span
                      className={`px-3 py-1 rounded-full text-sm font-medium ${
                        priorityColors[order.priority]
                      }`}
                    >
                      {priorityLabels[order.priority]}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Localização:</span> {order.location}
                    </div>
                    <div>
                      <span className="font-medium">Vencimento:</span> {formatDate(order.dueDate)}
                    </div>
                    {order.completedAt && (
                      <div>
                        <span className="font-medium">Concluída em:</span>{' '}
                        {formatDate(order.completedAt)}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex gap-2 flex-shrink-0">
                  <button
                    onClick={() => handleEdit(order)}
                    className="p-2 text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                    title="Editar"
                  >
                    <Edit2 size={20} />
                  </button>
                  <button
                    onClick={() => handleDelete(order)}
                    className="p-2 text-red-600 hover:bg-red-50 rounded-md transition-colors"
                    title="Excluir"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && <RepairOrderForm order={editingOrder} onClose={handleCloseForm} />}

      {deletingOrder && (
        <DeleteConfirmationModal
          orderId={deletingOrder.id}
          orderTitle={deletingOrder.title}
          onClose={() => setDeletingOrder(undefined)}
        />
      )}
    </div>
  )
}
