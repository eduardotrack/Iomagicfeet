import React from 'react'
import { Menu } from 'vtex.menu'

import { MegaMenuItem } from './MegaMenuItem'
import styles from '../styles.css'

export const mapItemToMenu = (item) => ({
  type: 'custom',
  itemProps: {
    type: 'internal',
    ...item,
  },
})

export function MegaMenu({ MenuItem, MenuItemNormal, items = [] }) {
  if (items.length === 0) return null

  const menuItems = items.map(mapItemToMenu)

  return (
    <div className={styles.megaMenu__container}>
      <Menu>
        {menuItems.map((item) => (
          <MegaMenuItem
            key={item.id}
            MenuItem={MenuItem}
            MenuItemNormal={MenuItemNormal}
            itemProps={item.itemProps}
          />
        ))}
      </Menu>
    </div>
  )
}

MegaMenu.getSchema = () => {
  return {
    title: 'MyMenu',
  }
}
