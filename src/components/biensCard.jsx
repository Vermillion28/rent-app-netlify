import styles from '../styles/bienCard.module.css'

export default function BiensCard({ property, onEdit, onView }) {
  const getStatusInfo = (status) => {
    switch (status) {
      case 'available':
        return { text: 'Disponible', class: styles.available }
      case 'occupied':
        return { text: 'Occupé', class: styles.occupied }
      case 'maintenance':
        return { text: 'Maintenance', class: styles.maintenance }
      default:
        return { text: 'Inconnu', class: styles.unknown }
    }
  }

  const statusInfo = getStatusInfo(property.status)

  return (
    <div className={styles.propertyCard}>
      <div className={styles.propertyImage}>
        <div className={`${styles.propertyStatus} ${statusInfo.class}`}>
          {statusInfo.text}
        </div>
      </div>
      <div className={styles.propertyDetails}>
        <h3>{property.title}</h3>
        <div className={styles.propertyAddress}>{property.address}</div>
        <div className={styles.propertySpecs}>
          <span>{property.size}</span>
          <span>{property.rooms}</span>
          <span>{property.price}</span>
        </div>
        <div className={styles.propertyActions}>
          <button className="btn btn-outline" onClick={onView}>
            Détails
          </button>
          <button className="btn btn-primary" onClick={onEdit}>
            Modifier
          </button>
        </div>
      </div>
    </div>
  )
}