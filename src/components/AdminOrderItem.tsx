import { Link } from 'react-router-dom'
import OrderStatus from './OrderStatus'
import type { Order, OrderStatus as OrderStatusType } from '../types/order'

type AdminOrderItemProps = {
  order: Order
  onUpdateStatus: (id: number, status: OrderStatusType) => void
}

const statusFlow: OrderStatusType[] = [
  '접수 완료',
  '제조 중',
  '픽업 가능',
  '완료',
]

function getNextStatus(status: OrderStatusType) {
  const currentIndex = statusFlow.indexOf(status)

  return statusFlow[currentIndex + 1]
}

function AdminOrderItem({ order, onUpdateStatus }: AdminOrderItemProps) {
  const nextStatus = getNextStatus(order.status)
  const firstMenuName = order.items[0]?.menuName ?? '주문 메뉴'
  const orderTitle =
    order.items.length > 1
      ? `${firstMenuName} 외 ${order.items.length - 1}개`
      : firstMenuName
  const createdAt = new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(order.createdAt))

  const handleStatusChange = () => {
    if (!nextStatus) {
      return
    }

    onUpdateStatus(order.id, nextStatus)
  }

  return (
    <article className="admin-order-item">
      <div className="admin-order-heading">
        <div>
          <span className="admin-order-number">대기번호 {order.id}</span>
          <h2>{orderTitle}</h2>
        </div>
        <OrderStatus status={order.status} />
      </div>

      <ul className="admin-order-menu-list" aria-label="주문 메뉴">
        {order.items.map((item) => (
          <li key={item.menuId}>
            <span>{item.menuName}</span>
            <strong>
              {item.quantity}개 ·{' '}
              {(item.unitPrice * item.quantity).toLocaleString('ko-KR')}원
            </strong>
          </li>
        ))}
      </ul>

      <dl className="admin-order-meta">
        <div>
          <dt>총액</dt>
          <dd>{order.totalPrice.toLocaleString('ko-KR')}원</dd>
        </div>
        <div>
          <dt>주문 시간</dt>
          <dd>{createdAt}</dd>
        </div>
      </dl>

      <div className="admin-order-actions">
        <Link className="secondary-link" to={`/order/${order.id}`}>
          상세 보기
        </Link>
        <button
          type="button"
          className="primary-button"
          disabled={!nextStatus}
          onClick={handleStatusChange}
        >
          {nextStatus ? `${nextStatus}으로 변경` : '변경 완료'}
        </button>
      </div>
    </article>
  )
}

export default AdminOrderItem
