import React from 'react'
import { Image } from 'vtex.store-image'
import { useResponsiveValue } from 'vtex.responsive-values'

import InfoCard from './InfoCard'
import { InfoCardsSlider } from './InfoCardsSlider'
import { useMenuContext } from './MegaMenuItem'
import styles from '../styles.css'
import { IconMagicFeet } from './icons/IconMagicFeet'
import { IconChevronRight2 } from './icons/IconChevronRight2'
import Accordion from './Accordion'
import { IconChevronDown } from './icons/IconChevronDown'
import { LinkList } from './LinkList'

const MIN_COLUMNS = 1
const MAX_COLUMNS = 5

function normalizeColumnCount(column) {
  const parsedColumn = Number(column)

  if (!parsedColumn || parsedColumn < MIN_COLUMNS) {
    return MIN_COLUMNS
  }

  if (parsedColumn > MAX_COLUMNS) {
    return MAX_COLUMNS
  }

  return parsedColumn
}

function groupItemsByColumn(items) {
  const columns = Array.from({ length: MAX_COLUMNS }, () => [])

  items.forEach((item) => {
    const columnIndex = normalizeColumnCount(item.column) - 1

    columns[columnIndex].push(item)
  })

  return columns
}

function normalizeCategoryName(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
}

export function MegaMenuContent() {
  const menuItem = useMenuContext()

  const bannerImage = menuItem && menuItem.banner ? menuItem.banner.image : null
  const imageSource = useResponsiveValue(bannerImage)
  const categoryName =
    menuItem && menuItem.__editorItemTitle
      ? normalizeCategoryName(menuItem.__editorItemTitle)
      : null

  if (!menuItem || !menuItem.items || menuItem.items.length === 0) return null

  const normalizedItems = menuItem.items.map((item) => ({
    ...item,
    title: item.__editorItemTitle,
  }))

  const groupedItems = groupItemsByColumn(normalizedItems)

  return (
    <div
      className={`${
        styles.megaMenu__content__wrapper
      } vtex-megamenu-category-${categoryName.replace(/\s+/g, '')}`}
    >
      {imageSource && menuItem.banner && (
        <div className={styles.megaMenu__content__rightContent}>
          <div className={styles.megaMenu__content__banner}>
            <a href={menuItem.banner.link && menuItem.banner.link.url}>
              <img
                className={styles.megaMenu__content__bannerImage}
                src={imageSource}
                alt={menuItem.banner.title || categoryName}
              />
            </a>

            {menuItem.banner.logo && (
              <img
                className={styles.megaMenu__content__bannerLogo}
                src={menuItem.banner.logo}
                alt=""
              />
            )}

            {menuItem.banner.title && (
              <span className={styles.megaMenu__content__bannerTitle}>
                {menuItem.banner.title}
              </span>
            )}
          </div>
        </div>
      )}

      <div className={styles.megaMenu__content__columns}>
        {groupedItems.map((columnItems, columnIndex) => {
          if (columnItems.length === 0) return null

          return (
            <div
              key={columnIndex}
              className={`${styles.megaMenu__content__columnGroup} ${styles.megaMenu__content__columnGroup}`}
            >
              {columnItems.map((item, index) => (
                <ColumnBuilder key={`${columnIndex}-${index}`} item={item} />
              ))}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export const ColumnBuilder = ({ item }) => {
  if (!item || !item.type) return null

  const columnTitle = item.title
  const columnGeneralLink = item.link
  const columnContent = buildColumnContent(item)

  return (
    <div
      className={`${
        styles.megaMenu__column
      } vtex-megamenu-subcategory-${normalizeCategoryName(columnTitle)} ${
        item.fullWidth ? styles.fullWidth : ''
      }`}
    >
      <span className={styles.megaMenu__column__title}>
        {columnTitle}

        {item.isMagic && (
          <IconMagicFeet className={styles.megaMenu__column__titleIcon} />
        )}
      </span>

      <div className={styles.megaMenu__column__content}>{columnContent}</div>

      {columnGeneralLink && (
        <a className={styles.megaMenu__column__link} href={columnGeneralLink}>
          {item.linkLabel || 'Ver todos'}
        </a>
      )}
    </div>
  )
}

export function buildColumnContent(item) {
  if (!item || !item.items || item.items.length === 0) return null

  if (item.type === 'menu') {
    return <LinkList items={item.items} />
  }

  if (item.type === 'tamanho') {
    return (
      <div className={styles.megaMenu__column__content__tamanho}>
        <LinkList items={item.items} variant="sizes" />
      </div>
    )
  }

  if (item.type === 'marcas') {
    return (
      <div className={styles.megaMenu__column__content__images}>
        {item.items.map((brand, index) => (
          <a
            key={index}
            className={styles.megaMenu__brand}
            href={brand.link && brand.link.url}
          >
            {brand.image ? (
              <img
                className={styles.megaMenu__brandImage}
                src={brand.image}
                alt={brand.altText || brand.__editorItemTitle}
                loading="lazy"
              />
            ) : (
              <span className={styles.megaMenu__brandName}>
                {brand.__editorItemTitle}
              </span>
            )}
          </a>
        ))}
      </div>
    )
  }

  if (item.type === 'button') {
    return (
      <div className={styles.megaMenu__column__content__buttons}>
        {item.items.map((buttonItem, index) => {
          const href =
            (buttonItem && buttonItem.link && buttonItem.link.url) ||
            (buttonItem && buttonItem.href) ||
            (buttonItem && buttonItem.url) ||
            null

          const title =
            (buttonItem && buttonItem.__editorItemTitle) ||
            (buttonItem && buttonItem.title) ||
            (buttonItem && buttonItem.text)

          if (!title && !(buttonItem && buttonItem.image)) {
            return null
          }

          const ButtonItemTag = href ? 'a' : 'div'

          return (
            <ButtonItemTag
              key={index}
              className={styles.megaMenu__column__content__buttonItem}
              href={href || undefined}
            >
              {buttonItem && buttonItem.image && (
                <Image src={buttonItem.image} />
              )}

              <span>{title}</span>
            </ButtonItemTag>
          )
        })}
      </div>
    )
  }

  if (item.type === 'infoCards') {
    return (
      <InfoCardsSlider>
        {item.items.map((infoCardProps, index) => (
          <InfoCard
            key={index}
            id={`megamenu-infocard-${index}`}
            textPosition={infoCardProps.textPosition || 'botton'}
            imageUrl={infoCardProps.imageUrl || infoCardProps.image}
            text={infoCardProps.text}
            url={infoCardProps.url}
          />
        ))}
      </InfoCardsSlider>
    )
  }

  if (item.type === 'accordion') {
    const menuItems = item.items.map(
      (
        {
          __editorItemTitle,
          title,
          logo,
          items: accordionItems,
          seeAllLabel,
          seeAllLink,
        },
        index
      ) => {
        const AccordionTrigger = (
          <div className={styles.megaMenu__content__accordion__trigger}>
            {logo && (
              <img className={styles.megaMenu__accordionLogo} src={logo} alt="" />
            )}
            {title || __editorItemTitle}

            <IconChevronDown size={logo ? 16 : 14} />
          </div>
        )

        const AccordionContent = <LinkList items={accordionItems} />

        const SeeAllContent = (
          <a
            className={styles.megaMenu__content__accordion__seeAll}
            href={seeAllLink}
          >
            <span>{seeAllLabel}</span>
            <IconChevronRight2 />
          </a>
        )

        return (
          <Accordion
            key={index}
            Trigger={AccordionTrigger}
            Content={AccordionContent}
            SeeAllContent={SeeAllContent}
          />
        )
      }
    )

    return (
      <div className={styles.megaMenu__column__content__accordion}>
        {menuItems}
      </div>
    )
  }

  return null
}
