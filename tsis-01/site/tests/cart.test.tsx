import { act, renderHook } from '@testing-library/react'
import { CartProvider, useCart } from '../src/projects/aura/context/CartContext'

const VERDE = { fragranceId: 'verde', name: 'VERDE', slug: 'verde' }
const NOIR = { fragranceId: 'noir', name: 'NOIR', slug: 'noir' }

const renderCart = () => renderHook(() => useCart(), { wrapper: CartProvider })

describe('AURA cart (FR-11)', () => {
  it('T-11: adding the same fragrance and size twice merges the quantity', () => {
    const { result } = renderCart()
    act(() => result.current.addLine({ ...VERDE, size: '50ml' }))
    act(() => result.current.addLine({ ...VERDE, size: '50ml' }, 2))

    expect(result.current.lines).toHaveLength(1)
    expect(result.current.lines[0].quantity).toBe(3)
    expect(result.current.count).toBe(3)
    expect(result.current.subtotal).toBe(3 * 125)
  })

  it('T-12: quantity below 1 removes the line; subtotal uses PRICE_TABLE', () => {
    const { result } = renderCart()
    act(() => result.current.addLine({ ...VERDE, size: '30ml' }, 2))
    act(() => result.current.addLine({ ...NOIR, size: '100ml' }))
    expect(result.current.subtotal).toBe(2 * 85 + 175)

    act(() => result.current.setQuantity('verde', '30ml', 0))
    expect(result.current.lines.map((l) => l.fragranceId)).toEqual(['noir'])
    expect(result.current.subtotal).toBe(175)

    act(() => result.current.removeLine('noir', '100ml'))
    expect(result.current.lines).toEqual([])
    expect(result.current.subtotal).toBe(0)
  })

  it('T-13: the cart is saved to localStorage and restored; bad stored data gives an empty cart', () => {
    const first = renderCart()
    act(() => first.result.current.addLine({ ...NOIR, size: '50ml' }))
    expect(JSON.parse(window.localStorage.getItem('aura-cart') ?? '[]')).toEqual([
      { ...NOIR, size: '50ml', quantity: 1 },
    ])
    first.unmount()

    const second = renderCart()
    expect(second.result.current.lines).toEqual([{ ...NOIR, size: '50ml', quantity: 1 }])
    second.unmount()

    window.localStorage.setItem('aura-cart', '{"not":"an array"}')
    expect(renderCart().result.current.lines).toEqual([])

    window.localStorage.setItem('aura-cart', 'not json')
    expect(renderCart().result.current.lines).toEqual([])
  })
})
