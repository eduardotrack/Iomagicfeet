import React from 'react'

import styles from '../styles.css'

// Links simples (sem vtex.menu): o visual fica todo no CSS do mega menu
export function LinkList({ items = [], variant = 'column' }) {
  return (
    <ul className={`${styles.megaMenu__links} ${styles[`links_${variant}`]}`}>
      {items.map((item, index) => (
        <li key={index}>
          <a className={styles.megaMenu__linkItem} href={item.href}>
            {item.text || item.tagTitle}
          </a>
        </li>
      ))}
    </ul>
  )
}
