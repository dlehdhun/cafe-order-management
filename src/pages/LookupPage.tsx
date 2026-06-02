import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useOrderContext } from '../context/useOrderContext'

function LookupPage() {
  const [orderNumber, setOrderNumber] = useState('')
  const [message, setMessage] = useState('')
  const { getOrderById } = useOrderContext()
  const navigate = useNavigate()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const trimmedOrderNumber = orderNumber.trim()
    const parsedOrderNumber = Number(trimmedOrderNumber)

    if (
      !trimmedOrderNumber ||
      !Number.isInteger(parsedOrderNumber) ||
      parsedOrderNumber < 1
    ) {
      setMessage('숫자로 된 주문번호를 입력해 주세요.')
      return
    }

    const order = getOrderById(parsedOrderNumber)

    if (!order) {
      setMessage('해당 주문번호의 주문을 찾을 수 없습니다.')
      return
    }

    navigate(`/order/${order.id}`)
  }

  return (
    <main className="page lookup-page">
      <p className="page-kicker">Lookup</p>
      <h1>주문번호 조회</h1>
      <p className="page-description">
        주문할 때 받은 대기번호를 입력하면 현재 주문 상태를 확인할 수 있습니다.
      </p>

      <form className="lookup-form" onSubmit={handleSubmit}>
        <label htmlFor="order-number">주문번호</label>
        <div className="lookup-form-row">
          <input
            id="order-number"
            type="text"
            inputMode="numeric"
            value={orderNumber}
            onChange={(event) => {
              setOrderNumber(event.target.value)
              setMessage('')
            }}
            placeholder="예: 1"
          />
          <button type="submit" className="primary-button">
            조회하기
          </button>
        </div>
        {message && <p className="lookup-message">{message}</p>}
      </form>
    </main>
  )
}

export default LookupPage
