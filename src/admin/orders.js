import { loadJson, saveJson } from '../lib/storage'

const ORDERS_KEY = 'northloom_orders_v1'

export function loadOrders() {
  const orders = loadJson(ORDERS_KEY, [])
  return Array.isArray(orders) ? orders : []
}

export function saveOrder(order) {
  const next = [order, ...loadOrders()].slice(0, 50)
  saveJson(ORDERS_KEY, next)
}

export function clearOrders() {
  saveJson(ORDERS_KEY, [])
}

