import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <main className="page home-page">
      <p className="page-kicker">Cafe Order Queue</p>
      <h1>카페 주문 대기번호 관리</h1>
      <p className="page-description">
        손님은 메뉴를 주문하고 대기번호를 확인할 수 있고, 관리자는 주문 준비
        상태를 단계별로 관리할 수 있습니다.
      </p>
      <div className="page-actions">
        <Link className="primary-link" to="/menu">
          메뉴 주문하기
        </Link>
        <Link className="secondary-link" to="/lookup">
          주문 조회하기
        </Link>
      </div>
    </main>
  )
}

export default HomePage
