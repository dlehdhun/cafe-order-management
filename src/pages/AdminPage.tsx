import { Link } from 'react-router-dom'
import AdminOrderItem from '../components/AdminOrderItem'
import { useOrderContext } from '../context/useOrderContext'

function AdminPage() {
  const { orders, updateOrderStatus } = useOrderContext()

  return (
    <main className="page admin-page">
      <p className="page-kicker">Admin</p>
      <h1>관리자 주문 관리</h1>
      <p className="page-description">
        접수된 주문과 준비 상태를 한곳에서 확인하는 화면입니다.
      </p>

      {orders.length > 0 ? (
        <section className="admin-order-list" aria-label="전체 주문 목록">
          {orders.map((order) => (
            <AdminOrderItem
              key={order.id}
              order={order}
              onUpdateStatus={updateOrderStatus}
            />
          ))}
        </section>
      ) : (
        <section className="empty-state" aria-label="빈 주문 목록">
          <h2>접수된 주문이 없습니다</h2>
          <p>메뉴 화면에서 주문을 만들면 이곳에 표시됩니다.</p>
          <Link className="primary-link" to="/menu">
            메뉴 주문하기
          </Link>
        </section>
      )}
    </main>
  )
}

export default AdminPage
