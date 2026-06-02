import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import MenuCard from '../components/MenuCard'
import { useOrderContext } from '../context/useOrderContext'
import { menuList } from '../data/menuList'
import type { MenuItem } from '../types/menu'

type SelectedOrderItem = {
  menuItem: MenuItem
  quantity: number
}

type StoredSelectedItem = {
  menuId: number
  quantity: number
}

const SELECTED_ITEMS_STORAGE_KEY = 'cafe-order-management:selected-items'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isStoredSelectedItem(item: unknown): item is StoredSelectedItem {
  return (
    isRecord(item) &&
    typeof item.menuId === 'number' &&
    Number.isInteger(item.menuId) &&
    typeof item.quantity === 'number' &&
    Number.isInteger(item.quantity) &&
    item.quantity > 0
  )
}

function loadStoredSelectedItems() {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedItems = window.localStorage.getItem(SELECTED_ITEMS_STORAGE_KEY)

    if (!storedItems) {
      return []
    }

    const parsedItems: unknown = JSON.parse(storedItems)

    if (!Array.isArray(parsedItems)) {
      return []
    }

    return parsedItems.reduce<SelectedOrderItem[]>((selectedItems, item) => {
      if (!isStoredSelectedItem(item)) {
        return selectedItems
      }

      const menuItem = menuList.find((menu) => menu.id === item.menuId)
      const isAlreadySelected = selectedItems.some(
        (selectedItem) => selectedItem.menuItem.id === item.menuId,
      )

      if (!menuItem || isAlreadySelected) {
        return selectedItems
      }

      return [...selectedItems, { menuItem, quantity: item.quantity }]
    }, [])
  } catch {
    return []
  }
}

function saveSelectedItems(selectedItems: SelectedOrderItem[]) {
  if (typeof window === 'undefined') {
    return
  }

  const storedItems: StoredSelectedItem[] = selectedItems.map((item) => ({
    menuId: item.menuItem.id,
    quantity: item.quantity,
  }))

  try {
    window.localStorage.setItem(
      SELECTED_ITEMS_STORAGE_KEY,
      JSON.stringify(storedItems),
    )
  } catch {
    // Keep menu selection usable even when storage is unavailable or full.
  }
}

function MenuPage() {
  const [selectedItems, setSelectedItems] = useState<SelectedOrderItem[]>(() =>
    loadStoredSelectedItems(),
  )
  const { addOrder } = useOrderContext()
  const navigate = useNavigate()

  useEffect(() => {
    saveSelectedItems(selectedItems)
  }, [selectedItems])

  const totalPrice = selectedItems.reduce(
    (total, item) => total + item.menuItem.price * item.quantity,
    0,
  )

  const toggleMenu = (menuItem: MenuItem) => {
    setSelectedItems((prevItems) => {
      const exists = prevItems.some((item) => item.menuItem.id === menuItem.id)

      if (exists) {
        return prevItems.filter((item) => item.menuItem.id !== menuItem.id)
      }

      return [...prevItems, { menuItem, quantity: 1 }]
    })
  }

  const increaseQuantity = (menuId: number) => {
    setSelectedItems((prevItems) =>
      prevItems.map((item) =>
        item.menuItem.id === menuId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  const decreaseQuantity = (menuId: number) => {
    setSelectedItems((prevItems) =>
      prevItems.map((item) =>
        item.menuItem.id === menuId
          ? { ...item, quantity: Math.max(1, item.quantity - 1) }
          : item,
      ),
    )
  }

  const removeItem = (menuId: number) => {
    setSelectedItems((prevItems) =>
      prevItems.filter((item) => item.menuItem.id !== menuId),
    )
  }

  const handleOrder = () => {
    if (selectedItems.length === 0) {
      return
    }

    const order = addOrder(selectedItems)
    setSelectedItems([])
    saveSelectedItems([])
    navigate(`/order/${order.id}`)
  }

  return (
    <main className="page menu-page">
      <p className="page-kicker">Menu</p>
      <h1>메뉴 선택</h1>
      <p className="page-description">
        원하는 메뉴를 여러 개 선택하고 수량을 조정한 뒤 주문할 수 있습니다.
      </p>

      <section className="menu-grid" aria-label="메뉴 목록">
        {menuList.map((menuItem) => (
          <MenuCard
            key={menuItem.id}
            menuItem={menuItem}
            isSelected={selectedItems.some(
              (item) => item.menuItem.id === menuItem.id,
            )}
            onSelect={toggleMenu}
          />
        ))}
      </section>

      <section className="order-panel" aria-label="선택한 메뉴 목록">
        <div className="order-panel-header">
          <div>
            <span className="order-panel-label">선택한 메뉴</span>
            <strong>{selectedItems.length}개 메뉴</strong>
          </div>
          <span className="order-panel-total">
            {totalPrice.toLocaleString('ko-KR')}원
          </span>
        </div>

        {selectedItems.length > 0 ? (
          <ul className="selected-menu-list">
            {selectedItems.map((item) => (
              <li key={item.menuItem.id} className="selected-menu-item">
                <div>
                  <strong>{item.menuItem.name}</strong>
                  <span>{item.menuItem.price.toLocaleString('ko-KR')}원</span>
                </div>

                <div className="quantity-control">
                  <button
                    type="button"
                    className="quantity-button"
                    disabled={item.quantity === 1}
                    aria-label={`${item.menuItem.name} 수량 줄이기`}
                    onClick={() => decreaseQuantity(item.menuItem.id)}
                  >
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button
                    type="button"
                    className="quantity-button"
                    aria-label={`${item.menuItem.name} 수량 늘리기`}
                    onClick={() => increaseQuantity(item.menuItem.id)}
                  >
                    +
                  </button>
                  <button
                    type="button"
                    className="remove-button"
                    onClick={() => removeItem(item.menuItem.id)}
                  >
                    삭제
                  </button>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="empty-selected-menu">선택한 메뉴가 없습니다.</p>
        )}

        <button
          type="button"
          className="primary-button"
          disabled={selectedItems.length === 0}
          onClick={handleOrder}
        >
          주문하기
        </button>
      </section>
    </main>
  )
}

export default MenuPage
