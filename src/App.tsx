import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import Header from './components/Header'
import AdminPage from './pages/AdminPage'
import ErrorPage from './pages/ErrorPage'
import HomePage from './pages/HomePage'
import LookupPage from './pages/LookupPage'
import MenuPage from './pages/MenuPage'
import OrderDetailPage from './pages/OrderDetailPage'

function App() {
  return (
    <div className="app-shell">
      <Header />

      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/menu" element={<MenuPage />} />
        <Route path="/lookup" element={<LookupPage />} />
        <Route path="/order/:id" element={<OrderDetailPage />} />
        <Route path="/admin" element={<AdminPage />} />
        <Route path="/error" element={<ErrorPage />} />
        <Route path="*" element={<Navigate to="/error" replace />} />
      </Routes>
    </div>
  )
}

export default App
