import { useRef, useState, type ReactNode } from 'react'
import { OrderContext, type OrderCreateItem } from './orderContextValue'
import type { Order, OrderStatus } from '../types/order'

type OrderProviderProps = {
  children: ReactNode
}

export function OrderProvider({ children }: OrderProviderProps) {
  const [orders, setOrders] = useState<Order[]>([])
  const nextOrderId = useRef(1)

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
