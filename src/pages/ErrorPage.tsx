import { Link } from 'react-router-dom'

function ErrorPage() {
  return (
    <main className="page error-page">
      <p className="page-kicker">Error</p>
      <h1>페이지를 찾을 수 없습니다</h1>
      <p className="page-description">
        요청한 주소가 없거나 아직 준비되지 않은 화면입니다.
      </p>
      <Link className="primary-link" to="/">
        홈으로 돌아가기
      </Link>
    </main>
  )
}

export default ErrorPage
