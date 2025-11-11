import styles from '../styles/locataires.module.css'

const PAYMENT_STATUS = {
  PAID: { text: 'Payé', class: styles.paid },
  PENDING: { text: 'En attente', class: styles.pending },
  OVERDUE: { text: 'En retard', class: styles.overdue }
}

export default function LocataireCard({
  locataire = {},
  onView = () => { },
  onEdit = () => { }
}) {
  const getPaymentStatusInfo = (status) => {
    return PAYMENT_STATUS[status?.toUpperCase()] || { text: 'Inconnu', class: styles.unknown }
  }

  const paymentStatus = getPaymentStatusInfo(locataire.paymentStatus)

  return (
    <div className={styles.locataireRow}>
      <div className={styles.locataireInfo}>
        <div className={styles.locataireAvatar}>
          {locataire.avatar || locataire.name?.charAt(0) || '?'}
        </div>
        <div>
          <div className={styles.locataireName}>{locataire.name || 'Non renseigné'}</div>
          <div className={styles.locataireEmail}>{locataire.email || 'Non renseigné'}</div>
        </div>
      </div>
      <div>{locataire.phone || '-'}</div>
      <div>{locataire.bienOccupé || '-'}</div>
      <div>
        <span className={`${styles.paymentStatus} ${paymentStatus.class}`}>
          {paymentStatus.text}
        </span>
      </div>
      <div className={styles.actions}>
        <button
          className="btn btn-text"
          onClick={onView}
          aria-label={`Voir les détails de ${locataire.name}`}
        >
          Voir
        </button>
        <button
          className="btn btn-text"
          onClick={onEdit}
          aria-label={`Modifier ${locataire.name}`}
        >
          Modifier
        </button>
      </div>
    </div>
  )
}