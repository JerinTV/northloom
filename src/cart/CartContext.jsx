/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useReducer } from 'react'
import { BRAND, PRODUCTS } from '../data/catalog'
import { loadJson, saveJson } from '../lib/storage'

const CART_STORAGE_KEY = 'northloom_cart_v1'
const DISCOUNT_STORAGE_KEY = 'northloom_discount_v1'

function toKey(productId, variant, size) {
  return `${productId}::${variant}::${size}`
}

function fromKey(key) {
  const [productId, variant, size] = String(key).split('::')
  return { productId, variant, size }
}

function getProduct(productId) {
  return PRODUCTS.find((p) => p.id === productId) || null
}

function initialState() {
  return {
    items: loadJson(CART_STORAGE_KEY, {}),
    discountCode: loadJson(DISCOUNT_STORAGE_KEY, ''),
    lastEvent: null,
  }
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const { productId, variant, size, quantity } = action.payload
      const key = toKey(productId, variant, size)
      const currentQty = Number(state.items[key] || 0)
      const nextQty = Math.min(99, currentQty + Number(quantity || 1))
      return {
        ...state,
        items: { ...state.items, [key]: nextQty },
        lastEvent: { type: 'added', productId, at: Date.now() },
      }
    }
    case 'SET_QTY': {
      const { key, quantity } = action.payload
      const qty = Number(quantity || 0)
      const nextItems = { ...state.items }
      if (qty <= 0) delete nextItems[key]
      else nextItems[key] = Math.min(99, qty)
      return { ...state, items: nextItems }
    }
    case 'REMOVE': {
      const { key } = action.payload
      const nextItems = { ...state.items }
      delete nextItems[key]
      return { ...state, items: nextItems }
    }
    case 'CLEAR': {
      return { ...state, items: {}, lastEvent: { type: 'cleared', at: Date.now() } }
    }
    case 'SET_DISCOUNT': {
      return { ...state, discountCode: String(action.payload.code || '').trim() }
    }
    default:
      return state
  }
}

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, undefined, initialState)

  useEffect(() => {
    saveJson(CART_STORAGE_KEY, state.items)
  }, [state.items])

  useEffect(() => {
    saveJson(DISCOUNT_STORAGE_KEY, state.discountCode)
  }, [state.discountCode])

  const derived = useMemo(() => {
    const lines = Object.entries(state.items)
      .map(([key, quantity]) => {
        const { productId, variant, size } = fromKey(key)
        const product = getProduct(productId)
        if (!product) return null
        return {
          key,
          product,
          variant,
          size,
          quantity: Number(quantity || 0),
          lineTotal: Number(quantity || 0) * Number(product.price || 0),
        }
      })
      .filter(Boolean)

    const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0)
    const subtotal = lines.reduce((sum, l) => sum + l.lineTotal, 0)

    const rawCode = String(state.discountCode || '').toUpperCase()
    const discount = BRAND.discountCodes[rawCode] || null
    let discountAmount = 0
    if (discount?.type === 'percent') {
      discountAmount = Math.round((subtotal * discount.value) / 100)
    }

    const afterDiscount = Math.max(0, subtotal - discountAmount)
    const shipping =
      afterDiscount >= BRAND.freeShippingThreshold || afterDiscount === 0
        ? 0
        : BRAND.shippingFlatRate

    const total = afterDiscount + shipping

    return {
      lines,
      itemCount,
      subtotal,
      discountCode: state.discountCode,
      discountAmount,
      shipping,
      total,
      isValidDiscount: Boolean(discount),
      normalizedDiscountCode: rawCode,
      lastEvent: state.lastEvent,
    }
  }, [state.items, state.discountCode, state.lastEvent])

  const api = useMemo(() => {
    return {
      ...derived,
      addItem(productId, { variant, size, quantity } = {}) {
        const product = PRODUCTS.find((p) => p.id === productId)
        const nextVariant = variant || product?.variants?.[0] || 'Default'
        const nextSize = size || product?.sizes?.[0] || 'One size'
        dispatch({
          type: 'ADD',
          payload: {
            productId,
            variant: nextVariant,
            size: nextSize,
            quantity: quantity ?? 1,
          },
        })
      },
      setQty(key, quantity) {
        dispatch({ type: 'SET_QTY', payload: { key, quantity } })
      },
      remove(key) {
        dispatch({ type: 'REMOVE', payload: { key } })
      },
      clear() {
        dispatch({ type: 'CLEAR' })
      },
      setDiscount(code) {
        dispatch({ type: 'SET_DISCOUNT', payload: { code } })
      },
    }
  }, [derived])

  return <CartContext.Provider value={api}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
