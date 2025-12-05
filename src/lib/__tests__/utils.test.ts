import { describe, it, expect } from 'vitest'
import { formatDate, formatDateTime, cn } from '../utils'

describe('formatDate', () => {
  it('should format date correctly', () => {
    const date = new Date('2024-12-25')
    const formatted = formatDate(date)
    expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}/)
  })

  it('should return "-" for null', () => {
    expect(formatDate(null)).toBe('-')
  })

  it('should return "-" for undefined', () => {
    expect(formatDate(undefined)).toBe('-')
  })
})

describe('formatDateTime', () => {
  it('should format datetime correctly', () => {
    const date = new Date('2024-12-25T10:30:00')
    const formatted = formatDateTime(date)
    expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}/)
    expect(formatted).toMatch(/\d{2}:\d{2}/)
  })

  it('should return "-" for null', () => {
    expect(formatDateTime(null)).toBe('-')
  })

  it('should return "-" for undefined', () => {
    expect(formatDateTime(undefined)).toBe('-')
  })
})

describe('cn', () => {
  it('should merge class names', () => {
    const result = cn('class1', 'class2')
    expect(result).toContain('class1')
    expect(result).toContain('class2')
  })

  it('should handle conditional classes', () => {
    const result = cn('base', false && 'conditional', 'always')
    expect(result).toContain('base')
    expect(result).toContain('always')
    expect(result).not.toContain('conditional')
  })

  it('should merge tailwind classes correctly', () => {
    const result = cn('px-2', 'px-4')
    expect(result).toBe('px-4')
  })
})
