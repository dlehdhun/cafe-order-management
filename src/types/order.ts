export type OrderStatus = '접수 완료' | '제조 중' | '픽업 가능' | '완료'

export type OrderItem = {
  menuId: number
  menuName: string
  unitPrice: number
  quantity: number
}

export type Order = {
  id: number
  items: OrderItem[]
  totalPrice: number
  status: OrderStatus
  createdAt: string
}
