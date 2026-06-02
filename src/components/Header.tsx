import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <NavLink className="brand-link" to="/">
          Cafe Order
        </NavLink>

        <nav className="header-nav" aria-label="주요 화면">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "is-active" : undefined)}
            end
          >
            홈
          </NavLink>
          <NavLink
            to="/menu"
            className={({ isActive }) => (isActive ? "is-active" : undefined)}
          >
            메뉴 주문
          </NavLink>
          <NavLink
            to="/lookup"
            className={({ isActive }) => (isActive ? "is-active" : undefined)}
          >
            주문 조회
          </NavLink>
          <NavLink
            to="/admin"
            className={({ isActive }) => (isActive ? "is-active" : undefined)}
          >
            관리자
          </NavLink>
        </nav>
      </div>
    </header>
  );
}

export default Header;
