import React, { useCallback, useEffect, useRef, useState } from 'react'

import styles from '../styles.css'
import { IconChevronRight } from './icons/IconChevronRight'

export function InfoCardsSlider({ children }) {
  const trackRef = useRef(null)
  const [canPrev, setCanPrev] = useState(false)
  const [canNext, setCanNext] = useState(false)
  const [thumb, setThumb] = useState({ width: 100, left: 0 })

  const update = useCallback(() => {
    const track = trackRef.current

    if (!track) return

    if (track.scrollWidth) {
      setThumb({
        width: (track.clientWidth / track.scrollWidth) * 100,
        left: (track.scrollLeft / track.scrollWidth) * 100,
      })
    }

    setCanPrev(track.scrollLeft > 1)
    setCanNext(track.scrollLeft + track.clientWidth < track.scrollWidth - 1)
  }, [])

  useEffect(() => {
    const track = trackRef.current

    if (!track) return undefined

    update()
    track.addEventListener('scroll', update)

    let observer = null

    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(update)
      observer.observe(track)
    } else {
      window.addEventListener('resize', update)
    }

    return () => {
      track.removeEventListener('scroll', update)
      if (observer) observer.disconnect()
      else window.removeEventListener('resize', update)
    }
  }, [update])

  const scrollByCards = (event, direction) => {
    // No mobile o conteúdo fica dentro de um wrapper que fecha o menu ao clicar
    event.stopPropagation()

    const track = trackRef.current

    if (!track) return

    track.scrollBy({
      left: direction * track.clientWidth * 0.8,
      behavior: 'smooth',
    })
  }

  return (
    <div className={styles.megaMenu__infoCards__slider}>
      <div ref={trackRef} className={styles.megaMenu__row__content__infoCards}>
        {children}
      </div>

      <div className={styles.megaMenu__infoCards__progress} aria-hidden="true">
        <span style={{ width: `${thumb.width}%`, left: `${thumb.left}%` }} />
      </div>

      {(canPrev || canNext) && (
        <>
          <button
            type="button"
            aria-label="Anterior"
            disabled={!canPrev}
            className={`${styles.megaMenu__infoCards__arrow} ${styles.megaMenu__infoCards__arrowPrev}`}
            onClick={(event) => scrollByCards(event, -1)}
          >
            <IconChevronRight />
          </button>

          <button
            type="button"
            aria-label="Próximo"
            disabled={!canNext}
            className={`${styles.megaMenu__infoCards__arrow} ${styles.megaMenu__infoCards__arrowNext}`}
            onClick={(event) => scrollByCards(event, 1)}
          >
            <IconChevronRight />
          </button>
        </>
      )}
    </div>
  )
}
