import { Fragment } from 'react'
import { FAQ } from 'config/types'
import { Text } from 'components/global/text'
import styles from './FaqDetail.module.css'

export interface FaqDetailProps {
  faq: FAQ
}

export const FaqDetail = ({ faq }: FaqDetailProps) => (
  <details className={styles.details}>
    <summary className={styles.summary}>
      <span>{faq.Question}</span>
    </summary>
    <div className={styles.body}>
      {faq.Answer ? <Text>{faq.Answer}</Text> : <Fragment>{faq.AnswerWithoutParagraph}</Fragment>}
    </div>
  </details>
)
