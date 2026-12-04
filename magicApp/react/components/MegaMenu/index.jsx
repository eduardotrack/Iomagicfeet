import React from 'react'
import { useResponsiveValue } from 'vtex.responsive-values'

import { schema } from './schema'
import { MegaMenu } from './components/MegaMenu'
import { MegaMenuResponsive } from './components/MegaMenuResponsive'

export const mapItemToMenu = (item) => ({
  type: 'custom',
  itemProps: {
    type: 'internal',
    ...item,
  },
})

export function MegaMenuWrapper(props) {
  const detectedMobile = useResponsiveValue({
    mobile: true,
    desktop: false,
  })

  if (!props || !props.items || props.items.length === 0) return null

  // FAQ rows are selected by viewport CSS, independently from runtime UA hints.
  const useMobile = props.faqViewport === 'mobile' ||
    (props.faqViewport !== 'desktop' && detectedMobile)

  const parsedItems = props.items.map((item) => ({
    ...item,
    text: item.__editorItemTitle,
  }))

  if (useMobile) {
    return <MegaMenuResponsive {...props} items={parsedItems} />
  }

  return <MegaMenu {...props} items={parsedItems} />
}

MegaMenuWrapper.schema = schema
