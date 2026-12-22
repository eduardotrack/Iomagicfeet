import React, { createContext, useContext } from 'react'

const MenusContext = createContext([])

export const useMenuContext = () => {
  const items = useContext(MenusContext)

  return items
}

export function MegaMenuItem({ MenuItem, MenuItemNormal, itemProps }) {
  if (!itemProps) return null

  if (!itemProps.items || itemProps.items.length === 0) {
    return <MenuItemNormal type="custom" itemProps={itemProps} />
  }

  return (
    <MenusContext.Provider value={itemProps}>
      <MenuItem itemProps={itemProps} />
    </MenusContext.Provider>
  )
}
