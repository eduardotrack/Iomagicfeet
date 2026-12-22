import React, {
  createContext,
  Fragment,
  useContext,
  useEffect,
  useState,
} from 'react'
import { Menu, MenuItem } from 'vtex.menu'
import { canUseDOM } from 'vtex.render-runtime'
import styles from '../stylesMobile.css'
import hamburgerStyles from '../hamburger.css'
import { useResponsiveValue } from 'vtex.responsive-values'
import { Image } from 'vtex.store-image'
import { buildColumnContent } from './MegaMenuContent'
import { LinkList } from './LinkList'
import { IconChevronRight } from './icons/IconChevronRight'
import { IconChevronRight2 } from './icons/IconChevronRight2'

export const mapItemToMenu = (item) => ({
  type: 'custom',
  itemProps: {
    type: 'internal',
    ...item,
  },
})

const getMobileOS = () => {
  if (!canUseDOM) return

  const ua = navigator?.userAgent
  if (/android/i.test(ua)) {
    return 'Android'
  } else if (
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator?.platform === 'MacIntel' && navigator?.maxTouchPoints > 1)
  ) {
    return 'iOS'
  }
  return 'Other'
}

function handleFooterExternalLinks(links) {
  if (!links) return null

  const parsedLinks = Object.keys(links).map((linkKey) => {
    const linkData = links[linkKey]

    if ('link' in linkData) {
      return linkData
    }

    const deviceType = getMobileOS()
    const linkByDevice =
      deviceType === 'Android' ? linkData.googlePlayLink : linkData.appStoreLink

    return {
      icon: linkData.icon,
      link: linkByDevice,
    }
  })

  return parsedLinks
}

function MobileFooter({ footerLinks }) {
  if (!footerLinks) return null

  return (
    <div className={styles.megaMenuMobile__footer}>
      {footerLinks.content && (
        <div className={styles.megaMenuMobile__footer__content}>
          <ul>
            {footerLinks.content.map((linkItem, index) => (
              <li key={index}>
                <a
                  href={linkItem.link}
                  target={linkItem.openNewTab ? '_blank' : '_self'}
                >
                  <img
                    src={linkItem.icon}
                    alt={`${linkItem.title} icon`}
                    loading="lazy"
                  />
                  {linkItem.title}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {footerLinks.bottom && (
        <div className={styles.megaMenuMobile__footer__bottomLinks}>
          {handleFooterExternalLinks(footerLinks.bottom)?.map(
            (linkItem, index) => (
              <a key={index} href={linkItem.link} target="_blank">
                <img
                  src={linkItem.icon}
                  alt="App icon"
                  loading="lazy"
                />
              </a>
            )
          )}
        </div>
      )}
    </div>
  )
}

const MegaMenuContext = createContext({})
const useMegaMenuContext = () => {
  const value = useContext(MegaMenuContext)

  return value
}

export function MegaMenuResponsive({
  // MobileLoginButton,
  items = [],
  footerLinks,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  if (items.length === 0) return null

  const menuItems = items.map(mapItemToMenu)

  function closeMainMenu() {
    setIsMenuOpen(false)
  }

  useEffect(() => {
    const event = new CustomEvent('menu:toggle', {
      detail: { open: isMenuOpen },
    })
    window.dispatchEvent(event)
  }, [isMenuOpen])

  return (
    <>
      <button
        onClick={() => setIsMenuOpen(!isMenuOpen)}
        className={hamburgerStyles.ham_responsive}
      >
        <div
          className={`
            ${hamburgerStyles.ham_responsive__ham}
            ${isMenuOpen ? hamburgerStyles.ham_responsive_active : ''}
          `}
        />
      </button>

      <div
        className={`${styles.megaMenuMobile__container} ${
          isMenuOpen && styles.isOpen
        }`}
      >
        {/* {MobileLoginButton && (
          <div
            className={styles.megaMenuMobile__MobileLoginButton}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <MobileLoginButton />
          </div>
        )} */}

        <div className={styles.megaMenuMobile__contentContainer}>
          <MegaMenuContext.Provider value={{ closeMainMenu, footerLinks }}>
            {isMenuOpen && (
              <Menu orientation="vertical">
                {menuItems.map((item) => (
                  <SubMenu key={item.id} itemProps={item.itemProps} />
                ))}
              </Menu>
            )}
          </MegaMenuContext.Provider>

          <MobileFooter footerLinks={footerLinks} />
        </div>
      </div>
    </>
  )
}

const SubMenu = ({ itemProps }) => {
  const [isOpen, setIsOpen] = useState(false)

  if (!itemProps) return null

  if (!itemProps.items || itemProps.items.length === 0) {
    return <MenuItem type="custom" itemProps={itemProps} />
  }

  return (
    <div>
      <button
        className={styles.megaMenuMobile__submenu__link}
        onClick={() => setIsOpen(!isOpen)}
      >
        {itemProps.text}

        <IconChevronRight size={24} />
      </button>

      <SubMenuItem
        closeMenu={() => setIsOpen((oldState) => !oldState)}
        itemProps={itemProps}
        isOpen={isOpen}
      />
    </div>
  )
}

const SubMenuItem = ({ itemProps, isOpen, closeMenu }) => {
  const subMenuBanner = useResponsiveValue(itemProps?.banner?.image)
  const isPhone = useResponsiveValue({
    phone: true,
    '(min-width: 640px)': false,
  })
  const megaMenuContext = useMegaMenuContext()

  if (!itemProps) return null

  if (!itemProps.items || itemProps.items.length === 0) {
    return null
  }

  const newItems = itemProps.items.map((i) => ({
    ...i,
    title: i.mobileTitle || i.__editorItemTitle,
  }))

  const subMenuTitle = itemProps.text
  const subMenuGeneralLink = itemProps.href
  const haveMultipleItems = newItems.length > 1

  // Vitrines (ex.: Mais Vendidos) aparecem abertas, uma abaixo da outra
  const isShowcase = newItems.every((item) => item.type === 'infoCards')

  const subMenuItems = isShowcase
    ? newItems.map((item, index) => (
        <div key={index} className={styles.megaMenuMobile__showcase}>
          <span className={styles.megaMenuMobile__showcase__title}>
            {item.title}
          </span>
          {buildColumnContent(
            item.mobileItems && item.mobileItems.length
              ? { ...item, items: item.mobileItems }
              : item
          )}
        </div>
      ))
    : haveMultipleItems
    ? newItems?.map((menuItemData, index) => (
        <SubMenuItemContent
          key={index}
          itemProps={menuItemData}
          parentName={subMenuTitle}
        />
      ))
    : buildColumnContent(newItems[0])

  return (
    <div
      className={`${styles.megaMenuMobile__submenu} ${
        isShowcase ? styles.submenuShowcase : ''
      } ${isOpen && styles.isOpen}`}
    >
      <div className={styles.megaMenuMobile__submenu__header}>
        <button
          className={styles.megaMenuMobile__submenu__goBackButton}
          onClick={closeMenu}
        >
          <IconChevronRight />
          {subMenuTitle}
        </button>
      </div>

      {subMenuBanner && isPhone && (
        <Image src={subMenuBanner} link={itemProps?.banner?.link} />
      )}

      <div
        className={`${styles.megaMenuMobile__submenu__content__wrapper} ${
          !haveMultipleItems && styles.megaMenuMobile__submenu__content__items
        }`}
      >
        {haveMultipleItems || isShowcase ? (
          subMenuItems
        ) : (
          <div onClick={() => megaMenuContext?.closeMainMenu?.()}>
            {subMenuItems}
          </div>
        )}
      </div>

      <div className={styles.megaMenuMobile__submenu__footer}>
        {subMenuBanner && !isPhone && (
          <Image src={subMenuBanner} link={itemProps?.banner?.link} />
        )}

        {subMenuGeneralLink && !isShowcase && (
          <a
            className={styles.megaMenuMobile__submenu__footer__link}
            href={subMenuGeneralLink}
          >
            Tudo em {subMenuTitle}
          </a>
        )}
      </div>

      {isShowcase && (
        <MobileFooter footerLinks={megaMenuContext.footerLinks} />
      )}
    </div>
  )
}

const SubMenuItemContent = ({ itemProps, parentName = '' }) => {
  const [isOpen, setIsOpen] = useState(false)
  const megaMenuContext = useMegaMenuContext()

  if (itemProps.title === 'Marcas') {
    // console.log('SubMenuItemContent::', { itemProps })
  }

  if (!itemProps) return null

  if (!itemProps.items || itemProps.items.length === 0) {
    return null
  }

  const subMenuTitle = itemProps.title
  const gobackbuttonText = `${parentName} / ${itemProps.title}`
  const subMenuGeneralLink = itemProps.link

  const isItemAccordion = itemProps.type === 'accordion'

  const columnContent = isItemAccordion
    ? accordionColumnMobile({ itemProps, parentName: gobackbuttonText })
    : buildColumnContent(itemProps)

  function closeMainMenu() {
    megaMenuContext?.closeMainMenu?.()
  }
  return (
    <>
      <button
        className={styles.megaMenuMobile__submenu__link}
        onClick={() => setIsOpen(!isOpen)}
      >
        {subMenuTitle}
        <IconChevronRight size={24} />
      </button>

      <div
        className={`${styles.megaMenuMobile__submenu__content} ${
          isOpen && styles.isOpen
        }`}
      >
        <div className={styles.megaMenuMobile__submenu__header}>
          <button
            className={styles.megaMenuMobile__submenu__goBackButton}
            onClick={() => setIsOpen(!isOpen)}
          >
            <IconChevronRight />
            {gobackbuttonText}
          </button>
        </div>

        <div
          className={`${styles.megaMenuMobile__submenu__content__items} ${
            isItemAccordion && styles.clickable
          }`}
        >
          {isItemAccordion ? (
            columnContent
          ) : (
            <div onClick={closeMainMenu}>{columnContent}</div>
          )}
        </div>

        <div className={styles.megaMenuMobile__submenu__footer}>
          {subMenuGeneralLink && (
            <a
              className={styles.megaMenuMobile__submenu__footer__link}
              href={subMenuGeneralLink}
            >
              {itemProps.linkLabel || `Tudo em ${subMenuTitle}`}
            </a>
          )}
        </div>
      </div>
    </>
  )
}

const accordionColumnMobile = ({ itemProps, parentName }) => {
  if (!itemProps) return null

  if (!itemProps.items || itemProps.items.length === 0) {
    return null
  }

  const accordionItems = itemProps.items.map((accordionItem, index) => {
    return (
      <AccordionColumnMobileContent
        key={index}
        accordionItem={accordionItem}
        parentName={parentName}
      />
    )
  })

  return (
    <div className={styles.megaMenuMobile__submenu__accordionContent}>
      {accordionItems}
    </div>
  )
}

const AccordionColumnMobileContent = ({ accordionItem, parentName }) => {
  const [isOpen, setIsOpen] = useState(false)
  const megaMenuContext = useMegaMenuContext()

  const subMenuTitle = accordionItem.__editorItemTitle
  const subMenuLogo = accordionItem.logo
  const gobackbuttonText = `${parentName} / ${accordionItem.__editorItemTitle}`
  const subMenuGeneralLink = accordionItem.link
  const seeAllContent = accordionItem.seeAllLabel && accordionItem.seeAllLink

  return (
    <Fragment>
      <button
        className={styles.megaMenuMobile__submenu__link}
        onClick={() => setIsOpen(!isOpen)}
      >
        {subMenuLogo && (
          <img src={subMenuLogo} alt={`${subMenuTitle} logo`} loading="lazy" />
        )}
        {subMenuTitle}
        <IconChevronRight />
      </button>

      <div
        className={`${styles.megaMenuMobile__submenu__content} ${
          isOpen && styles.isOpen
        }`}
      >
        <div className={styles.megaMenuMobile__submenu__header}>
          <button
            className={styles.megaMenuMobile__submenu__goBackButton}
            onClick={() => setIsOpen(!isOpen)}
          >
            <IconChevronRight />
            {gobackbuttonText}
          </button>
        </div>

        <div className={styles.megaMenuMobile__submenu__content__items}>
          <div onClick={() => megaMenuContext?.closeMainMenu?.()}>
            <LinkList items={accordionItem.items} />
          </div>
        </div>

        <div className={styles.megaMenuMobile__submenu__footer}>
          {subMenuGeneralLink && (
            <a
              className={styles.megaMenuMobile__submenu__footer__link}
              href={subMenuGeneralLink}
            >
              Tudo em {subMenuTitle}
            </a>
          )}

          {seeAllContent && (
            <a
              className={styles.megaMenuMobile__submenu__footer__link}
              href={accordionItem.seeAllLink}
            >
              <span>{accordionItem.seeAllLabel}</span>
              <IconChevronRight2 />
            </a>
          )}
        </div>
      </div>
    </Fragment>
  )
}

MegaMenuResponsive.getSchema = (props) => {
  return {
    title: 'MyMenu',
  }
}
