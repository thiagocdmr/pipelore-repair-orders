import { describe, it, expect } from 'vitest'
import { repairOrderSchema } from '../validations'

describe('repairOrderSchema', () => {
  it('should validate a valid repair order', () => {
    const validData = {
      title: 'Reparo no elevador',
      description: 'Elevador parou de funcionar',
      location: 'Bloco A',
      priority: 'HIGH' as const,
      status: 'OPEN' as const,
      dueDate: '2024-12-31',
    }

    const result = repairOrderSchema.safeParse(validData)
    expect(result.success).toBe(true)
  })

  it('should reject empty title', () => {
    const invalidData = {
      title: '',
      description: 'Descrição válida',
      location: 'Bloco A',
      priority: 'HIGH' as const,
      status: 'OPEN' as const,
      dueDate: '2024-12-31',
    }

    const result = repairOrderSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject title longer than 255 characters', () => {
    const invalidData = {
      title: 'a'.repeat(256),
      description: 'Descrição válida',
      location: 'Bloco A',
      priority: 'HIGH' as const,
      status: 'OPEN' as const,
      dueDate: '2024-12-31',
    }

    const result = repairOrderSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject invalid priority', () => {
    const invalidData = {
      title: 'Título válido',
      description: 'Descrição válida',
      location: 'Bloco A',
      priority: 'INVALID',
      status: 'OPEN' as const,
      dueDate: '2024-12-31',
    }

    const result = repairOrderSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should reject missing dueDate', () => {
    const invalidData = {
      title: 'Título válido',
      description: 'Descrição válida',
      location: 'Bloco A',
      priority: 'HIGH' as const,
      status: 'OPEN' as const,
    }

    const result = repairOrderSchema.safeParse(invalidData)
    expect(result.success).toBe(false)
  })

  it('should use default status OPEN', () => {
    const dataWithoutStatus = {
      title: 'Título válido',
      description: 'Descrição válida',
      location: 'Bloco A',
      priority: 'HIGH' as const,
      dueDate: '2024-12-31',
    }

    const result = repairOrderSchema.parse(dataWithoutStatus)
    expect(result.status).toBe('OPEN')
  })
})
