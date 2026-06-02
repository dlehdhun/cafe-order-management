import { createContext } from 'react'
import type { MenuItem } from '../types/menu'
import type { Order, OrderStatus } from '../types/order'

export type OrderCreateItem = {
  menuItem: MenuItem
  quantity: number
}

export type OrderContextValue = {
  orders: Order[]
  addOrder: (items: OrderCreateItem[]) => Order
  updateOrderStatus: (id: number, status: OrderStatus) => void
  getOrderById: (id: number) => Order | undefined
}

export const OrderContext = createContext<OrderContextValue | null>(null)
