import { describe, it, expect, vi, beforeEach } from 'vitest'
import { GET } from '../route'

// Mock the database
vi.mock('@/db', () => ({
  db: {
    select: vi.fn(() => ({
      from: vi.fn(() => ({
        where: vi.fn(() => ({
          orderBy: vi.fn(() => Promise.resolve([])),
        })),
      })),
    })),
  },
}))

vi.mock('@/db/schema', () => ({
  repairOrders: {
    dueDate: 'dueDate',
    status: 'status',
  },
}))

describe('GET /api/repair-orders/late', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return late orders', async () => {
    const response = await GET()
    expect(response.status).toBe(200)
    
    const data = await response.json()
    expect(Array.isArray(data)).toBe(true)
  })

  it('should return JSON response', async () => {
    const response = await GET()
    const contentType = response.headers.get('content-type')
    expect(contentType).toContain('application/json')
  })
})
