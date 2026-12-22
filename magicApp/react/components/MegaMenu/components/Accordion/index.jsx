import React, { useState, useRef, useEffect } from 'react'

import styles from './styles.css'

/**
 * Component to show the accordion element
 *
 * @component
 * const title: Accordion title
 * const desc: Accordion description
 * const allWaysVisible: Define if content still visible when accordion id closed
 */
const Accordion = ({
  title,
  desc,
  allWaysVisible,
  Trigger,
  Content,
  SeeAllContent,
}) => {
  const [openAccordion, setOpenAccordion] = useState(false)
  const contentRef = useRef(null)
  const [maxHeight, setMaxHeight] = useState('0px')

  useEffect(() => {
    if (openAccordion && contentRef.current) {
      setMaxHeight(`${contentRef.current.scrollHeight}px`)
    } else {
      setMaxHeight('0px')
    }
  }, [openAccordion])

  return (
    <li
      className={`
        ${styles.each_question}
        ${openAccordion ? styles.each_question_active : ''}
        ${allWaysVisible ? styles.each_question_allWaysVisible : ''}
      `}
    >
      <button onClick={() => setOpenAccordion(!openAccordion)}>
        {Trigger || <h6>{title}</h6>}
        {openAccordion ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M18.2 12.2H5.8V11.8H18.2V12.2Z"
              fill="black"
              stroke="#0B0C0C"
              strokeWidth="1.6"
            />
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path
              d="M13 11.8H18.2V12.2H13H12.2V13V18.2H11.8V13V12.2H11H5.8V11.8H11H11.8V11V5.8H12.2V11V11.8H13Z"
              fill="black"
              stroke="#0B0C0C"
              strokeWidth="1.6"
            />
          </svg>
        )}
      </button>

      <div
        ref={contentRef}
        className={styles.each_question_content}
        style={{
          maxHeight: openAccordion ? maxHeight : '0px',
          marginTop: openAccordion ? '32px' : '0px',
        }}
      >
        {Content || <p>{desc}</p>}

        {SeeAllContent}
      </div>
    </li>
  )
}

export default Accordion
