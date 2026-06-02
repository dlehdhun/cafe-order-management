import { useEffect } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import OrderStatus from '../components/OrderStatus'
import { useOrderContext } from '../context/useOrderContext'

function OrderDetailPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getOrderById } = useOrderContext()
  const orderId = Number(id)
  const order = Number.isInteger(orderId) ? getOrderById(orderId) : undefined

  useEffect(() => {
    if (!order) {
      navigate('/error', { replace: true })
    }
  }, [navigate, order])

  if (!order) {
    return null
  }

  const createdAt = new Intl.DateTimeFormat('ko-KR', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(order.createdAt))

  return (
    <main className="page order-detail-page">
      <p className="page-kicker">Order</p>
      <h1>주문 상세</h1>
      <p className="page-description">
        주문 번호로 메뉴와 현재 준비 상태를 확인할 수 있습니다.
      </p>

      <section className="order-detail-card" aria-label="주문 상세 정보">
        <div className="order-detail-summary">
          <div className="order-number">대기번호 {order.id}</div>
          <OrderStatus status={order.status} />
        </div>

        <section className="order-items-section" aria-label="주문 메뉴">
          <h2>주문 메뉴</h2>
          <ul className="order-item-list">
            {order.items.map((item) => (
              <li key={item.menuId} className="order-item-row">
                <div>
                  <strong>{item.menuName}</strong>
                  <span>수량 {item.quantity}개</span>
                </div>
                <div>
                  <span>{item.unitPrice.toLocaleString('ko-KR')}원</span>
                  <strong>
                    {(item.unitPrice * item.quantity).toLocaleString('ko-KR')}원
                  </strong>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="order-info-section" aria-label="주문 정보">
          <h2>주문 정보</h2>
          <dl className="order-detail-list">
            <div>
              <dt>주문 시간</dt>
              <dd>{createdAt}</dd>
            </div>
            <div>
              <dt>주문 상태</dt>
              <dd>
                <OrderStatus status={order.status} />
              </dd>
            </div>
            <div>
              <dt>총액</dt>
              <dd>{order.totalPrice.toLocaleString('ko-KR')}원</dd>
            </div>
          </dl>
        </section>
      </section>

      <div className="page-actions">
        <Link className="secondary-link" to="/menu">
          추가 주문하기
        </Link>
        <Link className="secondary-link" to="/lookup">
          주문 조회하기
        </Link>
        <Link className="primary-link" to="/admin">
          관리자 화면
        </Link>
      </div>
    </main>
  )
}

export default OrderDetailPage
