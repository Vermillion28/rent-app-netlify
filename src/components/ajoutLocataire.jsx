import { useState } from 'react'
import styles from '../styles/locataires.module.css'

export default function AddTenantModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
    onClose()
    // Réinitialiser le formulaire
    setFormData({
      name: '',
      email: '',
    })
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  if (!isOpen) return null

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modalContent}>
        <div className={styles.modalHeader}>
          <h2>Ajouter un nouveau locataire</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.tenantForm}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Nom complet *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Ex: Benimaru Hidan"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Ex: benimaru.hidan@email.com"
                required
              />
            </div>
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className={styles.saveButton}>
              Ajouter le locataire
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}