import { useContext } from 'react'
import { OrderContext } from './orderContextValue'

export function useOrderContext() {
  const context = useContext(OrderContext)

  if (!context) {
    throw new Error('useOrderContext must be used within an OrderProvider')
  }

  return context
}
