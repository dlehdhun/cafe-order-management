import type { MenuItem } from '../types/menu'

type MenuCardProps = {
  menuItem: MenuItem
  isSelected: boolean
  onSelect: (menuItem: MenuItem) => void
}

const categoryLabel: Record<MenuItem['category'], string> = {
  coffee: '커피',
  drink: '음료',
  dessert: '디저트',
}

function MenuCard({ menuItem, isSelected, onSelect }: MenuCardProps) {
  return (
    <button
      type="button"
      className={`menu-card menu-card-${menuItem.category}${
        isSelected ? ' is-selected' : ''
      }`}
      aria-pressed={isSelected}
      onClick={() => onSelect(menuItem)}
    >
      <span className="menu-card-category">
        {categoryLabel[menuItem.category]}
      </span>
      <strong>{menuItem.name}</strong>
      <span className="menu-card-price">
        {menuItem.price.toLocaleString('ko-KR')}원
      </span>
    </button>
  )
}

export default MenuCard
