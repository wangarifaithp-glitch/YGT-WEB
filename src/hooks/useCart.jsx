import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const STORAGE_KEY = 'yumberry-cart'

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [] } catch { return [] }
  })

  useEffect(() => localStorage.setItem(STORAGE_KEY, JSON.stringify(items)), [items])

  const addItem = (product, size = '500ml', quantity = 1, sample = null) => {
    setItems((current) => {
      const sampleId = sample?.id || 'default'
      const key = `${product.id}-${size}-${sampleId}`
      const found = current.find((item) => item.key === key)
      if (found) return current.map((item) => item.key === key ? { ...item, quantity: item.quantity + quantity } : item)
      return [...current, {
        key,
        id: product.id,
        name: product.name,
        image: sample?.image || product.image,
        size,
        quantity,
        price: product.prices[size],
        sampleId,
        sampleName: sample?.name || 'Standard presentation',
        presentation: sample?.presentation || 'Standard',
      }]
    })
  }

  const updateQuantity = (key, quantity) => setItems((current) =>
    quantity <= 0 ? current.filter((item) => item.key !== key) : current.map((item) => item.key === key ? { ...item, quantity } : item))
  const removeItem = (key) => setItems((current) => current.filter((item) => item.key !== key))
  const clearCart = () => setItems([])
  const value = useMemo(() => {
    const quantity = items.reduce((sum, item) => sum + item.quantity, 0)
    const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
    return { items, quantity, subtotal, addItem, updateQuantity, removeItem, clearCart }
  }, [items])
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used inside CartProvider')
  return context
}
