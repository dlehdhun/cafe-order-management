import { useState } from 'react'
import { Link } from 'react-router-dom'
import AdminOrderItem from '../components/AdminOrderItem'
import { useOrderContext } from '../context/useOrderContext'
import type { OrderStatus } from '../types/order'

type AdminFilter = 'active' | OrderStatus

type FilterOption = {
  value: AdminFilter
  label: string
}

const orderStatuses: OrderStatus[] = [
  '접수 완료',
  '제조 중',
  '픽업 가능',
  '완료',
]

const filterOptions: FilterOption[] = [
  { value: 'active', label: '전체 진행' },
  ...orderStatuses.map((status) => ({ value: status, label: status })),
]

function AdminPage() {
  const [selectedFilter, setSelectedFilter] = useState<AdminFilter>('active')
  const { orders, updateOrderStatus } = useOrderContext()
  const statusCounts = orderStatuses.reduce<Record<OrderStatus, number>>(
    (counts, status) => ({
      ...counts,
      [status]: orders.filter((order) => order.status === status).length,
    }),
    {
      '접수 완료': 0,
      '제조 중': 0,
      '픽업 가능': 0,
      완료: 0,
    },
  )
  const summaryItems = [
    { label: '전체', count: orders.length },
    ...orderStatuses.map((status) => ({
      label: status,
      count: statusCounts[status],
    })),
  ]
  const filteredOrders = orders
    .filter((order) =>
      selectedFilter === 'active'
        ? order.status !== '완료'
        : order.status === selectedFilter,
    )
    .toSorted(
      (firstOrder, secondOrder) =>
        Date.parse(secondOrder.createdAt) - Date.parse(firstOrder.createdAt),
    )
  const selectedFilterLabel =
    filterOptions.find((option) => option.value === selectedFilter)?.label ??
    '선택한 상태'
  const emptyTitle =
    orders.length === 0
      ? '접수된 주문이 없습니다'
      : `${selectedFilterLabel} 주문이 없습니다`
  const emptyDescription =
    orders.length === 0
      ? '메뉴 화면에서 주문을 만들면 이곳에 표시됩니다.'
      : '다른 상태 탭을 선택하거나 새 주문을 기다려 주세요.'

  return (
    <main className="page admin-page">
      <p className="page-kicker">Admin</p>
      <h1>관리자 주문 관리</h1>
      <p className="page-description">
        접수된 주문과 준비 상태를 한곳에서 확인하는 화면입니다.
      </p>

      <section className="admin-summary-grid" aria-label="주문 요약">
        {summaryItems.map((item) => (
          <article key={item.label} className="admin-summary-card">
            <span>{item.label}</span>
            <strong>{item.count}</strong>
          </article>
        ))}
      </section>

      <section className="admin-filter-section" aria-label="주문 상태 필터">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`admin-filter-tab${
              selectedFilter === option.value ? ' is-active' : ''
            }`}
            aria-pressed={selectedFilter === option.value}
            onClick={() => setSelectedFilter(option.value)}
          >
            {option.label}
          </button>
        ))}
      </section>

      {filteredOrders.length > 0 ? (
        <section className="admin-order-list" aria-label="필터된 주문 목록">
          {filteredOrders.map((order) => (
            <AdminOrderItem
              key={order.id}
              order={order}
              onUpdateStatus={updateOrderStatus}
            />
          ))}
        </section>
      ) : (
        <section className="empty-state" aria-label="빈 주문 목록">
          <h2>{emptyTitle}</h2>
          <p>{emptyDescription}</p>
          {orders.length === 0 && (
            <Link className="primary-link" to="/menu">
              메뉴 주문하기
            </Link>
          )}
        </section>
      )}
    </main>
  )
}

export default AdminPage
