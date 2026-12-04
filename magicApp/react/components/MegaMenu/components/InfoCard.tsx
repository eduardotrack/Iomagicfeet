import React from 'react'

import styles from '../styles.css'

interface InfoCardProps {
  id: string
  textPosition?: 'botton' | 'top'
  imageUrl?: string
  text?: string
  url?: string
}

export function InfoCard({
  id,
  textPosition = 'botton',
  imageUrl,
  text,
  url,
}: InfoCardProps) {
  const contentLabel = text ?? 'Info card'
  const hasContent = Boolean(imageUrl ?? text)

  if (!hasContent) {
    return null
  }

  const containerClassName = [
    styles.megaMenu__infoCard,
    textPosition === 'top' ? styles.textTop : styles.textBotton,
  ]
    .filter(Boolean)
    .join(' ')

  const cardContent = (
    <>
      {imageUrl && (
        <img
          className={styles.megaMenu__infoCard__image}
          src={imageUrl}
          alt={contentLabel}
          loading="lazy"
        />
      )}

      <div className={styles.megaMenu__infoCard__content}>
        {text && (
          <span className={styles.megaMenu__infoCard__text}>{text}</span>
        )}
      </div>
    </>
  )

  if (url) {
    return (
      <a
        id={id}
        href={url}
        className={containerClassName}
        aria-label={contentLabel}
      >
        {cardContent}
      </a>
    )
  }

  return (
    <div id={id} className={containerClassName}>
      {cardContent}
    </div>
  )
}

export default InfoCard
