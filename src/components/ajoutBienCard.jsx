import { useState } from 'react'
import styles from '../styles/biens.module.css'

export default function AddPropertyModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    title: '',
    address: '',
    size: '',
    rooms: '',
    price: '',
    type: 'apartment',
    status: 'available'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
    onClose()
    // Réinitialiser le formulaire
    setFormData({
      title: '',
      address: '',
      size: '',
      rooms: '',
      price: '',
      type: 'apartment',
      status: 'available'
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
          <h2>Ajouter un nouveau bien</h2>
          <button className={styles.closeButton} onClick={onClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.propertyForm}>
          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Titre du bien *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Ex: Appartement en Centre-ville"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Adresse *</label>
              <input
                type="text"
                name="address"
                value={formData.address}
                onChange={handleChange}
                placeholder="Ex: Deux lions, Lomé"
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Surface *</label>
              <input
                type="text"
                name="size"
                value={formData.size}
                onChange={handleChange}
                placeholder="Ex: 75 m²"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Nombre de pièces *</label>
              <input
                type="text"
                name="rooms"
                value={formData.rooms}
                onChange={handleChange}
                placeholder="Ex: 3 pièces"
                required
              />
            </div>
          </div>

          <div className={styles.formRow}>
            <div className={styles.formGroup}>
              <label>Prix mensuel *</label>
              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                placeholder="Ex: 85 000 FCFA/mois"
                required
              />
            </div>

            <div className={styles.formGroup}>
              <label>Type de bien</label>
              <select name="type" value={formData.type} onChange={handleChange}>
                <option value="apartment">Appartement</option>
                <option value="house">Maison</option>
                <option value="studio">Studio</option>
                <option value="villa">Villa</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Statut</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="available">Disponible</option>
              <option value="occupied">Occupé</option>
              <option value="maintenance">En maintenance</option>
            </select>
          </div>

          <div className={styles.modalActions}>
            <button type="button" className={styles.cancelButton} onClick={onClose}>
              Annuler
            </button>
            <button type="submit" className={styles.saveButton}>
              Ajouter le bien
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}