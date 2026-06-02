import type { OrderStatus as OrderStatusType } from '../types/order'

type OrderStatusProps = {
  status: OrderStatusType
}

const statusClassName: Record<OrderStatusType, string> = {
  '접수 완료': 'received',
  '제조 중': 'making',
  '픽업 가능': 'pickup',
  '완료': 'done',
}

function OrderStatus({ status }: OrderStatusProps) {
  return (
    <span className={`status-badge status-${statusClassName[status]}`}>
      {status}
    </span>
  )
}

export default OrderStatus
