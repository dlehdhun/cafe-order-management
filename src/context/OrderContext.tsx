import { useEffect, useRef, useState, type ReactNode } from 'react'
import { OrderContext, type OrderCreateItem } from './orderContextValue'
import type { Order, OrderStatus } from '../types/order'

type OrderProviderProps = {
  children: ReactNode
}

const ORDER_STORAGE_KEY = 'cafe-order-management:orders'
const ORDER_EXPIRATION_MS = 2 * 60 * 60 * 1000
const ORDER_CLEANUP_INTERVAL_MS = 60 * 1000
const orderStatuses: OrderStatus[] = [
  '접수 완료',
  '제조 중',
  '픽업 가능',
  '완료',
]

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isOrderStatus(status: unknown): status is OrderStatus {
  return orderStatuses.includes(status as OrderStatus)
}

function isOrderItem(item: unknown): item is Order['items'][number] {
  return (
    isRecord(item) &&
    typeof item.menuId === 'number' &&
    typeof item.menuName === 'string' &&
    typeof item.unitPrice === 'number' &&
    typeof item.quantity === 'number'
  )
}

function isOrder(order: unknown): order is Order {
  return (
    isRecord(order) &&
    typeof order.id === 'number' &&
    Array.isArray(order.items) &&
    order.items.every(isOrderItem) &&
    typeof order.totalPrice === 'number' &&
    isOrderStatus(order.status) &&
    typeof order.createdAt === 'string'
  )
}

function isActiveOrder(order: Order, now = Date.now()) {
  const createdTime = Date.parse(order.createdAt)

  if (Number.isNaN(createdTime)) {
    return false
  }

  return now - createdTime < ORDER_EXPIRATION_MS
}

function getActiveOrders(orders: Order[], now = Date.now()) {
  return orders.filter((order) => isActiveOrder(order, now))
}

function loadStoredOrders() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedOrders = window.localStorage.getItem(ORDER_STORAGE_KEY)

    if (!storedOrders) {
      return []
    }

    const parsedOrders: unknown = JSON.parse(storedOrders)

    if (!Array.isArray(parsedOrders)) {
      return []
    }

    return getActiveOrders(parsedOrders.filter(isOrder))
  } catch {
    return []
  }
}

function getNextOrderId(orders: Order[]) {
  return orders.reduce((maxId, order) => Math.max(maxId, order.id), 0) + 1
}

export function OrderProvider({ children }: OrderProviderProps) {
  const [orders, setOrders] = useState<Order[]>(() => loadStoredOrders())
  const nextOrderId = useRef(getNextOrderId(orders))

  useEffect(() => {
    nextOrderId.current = getNextOrderId(orders)
  }, [orders])

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDER_STORAGE_KEY, JSON.stringify(orders))
    } catch {
      // Keep the app usable even when storage is unavailable or full.
    }
  }, [orders])

  useEffect(() => {
    const cleanupExpiredOrders = () => {
      setOrders((prevOrders) => {
        const activeOrders = getActiveOrders(prevOrders)

        return activeOrders.length === prevOrders.length
          ? prevOrders
          : activeOrders
      })
    }

    const intervalId = window.setInterval(
      cleanupExpiredOrders,
      ORDER_CLEANUP_INTERVAL_MS,
    )

    return () => {
      window.clearInterval(intervalId)
    }
  }, [])

  const addOrder = (orderItems: OrderCreateItem[]) => {
    const items = orderItems.map(({ menuItem, quantity }) => ({
      menuId: menuItem.id,
      menuName: menuItem.name,
      unitPrice: menuItem.price,
      quantity,
    }))

    const order: Order = {
      id: nextOrderId.current,
      items,
      totalPrice: items.reduce(
        (total, item) => total + item.unitPrice * item.quantity,
        0,
      ),
      status: '접수 완료',
      createdAt: new Date().toISOString(),
    }

    nextOrderId.current += 1
    setOrders((prevOrders) => [...prevOrders, order])

    return order
  }

  const updateOrderStatus = (id: number, status: OrderStatus) => {
    setOrders((prevOrders) =>
      prevOrders.map((order) =>
        order.id === id
          ? {
              ...order,
              status,
            }
          : order,
      ),
    )
  }

  const getOrderById = (id: number) => {
    return orders.find((order) => order.id === id)
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        updateOrderStatus,
        getOrderById,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}
