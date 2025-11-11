import { useState, useEffect } from 'react'
import styles from '../styles/contrat.module.css'

export default function CreateLeaseModal({ isOpen, onClose, onSave }) {
  const [formData, setFormData] = useState({
    propertyId: '',
    tenantId: '',
    startDate: '',
    endDate: '',
    rentAmount: '',
    charges: '',
    deposit: '',
    paymentDay: '1',
    noticePeriod: '1',
    clauses: ''
  })

  const [properties, setProperties] = useState([])
  const [tenants, setTenants] = useState([])
  const [availableTenants, setAvailableTenants] = useState([])

  // Charger les données
  useEffect(() => {
    // Données mockées - à remplacer par des appels API
    setProperties([
      { id: 1, title: 'Appartement T3 Centre-ville', address: '12 Rue de la République, 75001 Paris', rent: 850 },
      { id: 2, title: 'Studio Proche Métro', address: '45 Avenue Victor Hugo, 69002 Lyon', rent: 550 },
      { id: 3, title: 'Maison avec Jardin', address: '8 Chemin des Roses, 31000 Toulouse', rent: 1200 }
    ])

    setTenants([
      { id: 1, name: 'Jean Dupont', email: 'jean.dupont@email.com' },
      { id: 2, name: 'Marie Durand', email: 'marie.durand@email.com' },
      { id: 3, name: 'Pierre Martin', email: 'pierre.martin@email.com' },
      { id: 4, name: 'Sophie Laurent', email: 'sophie.laurent@email.com' }
    ])
  }, [])

  // Filtrer les locataires disponibles quand un bien est sélectionné
  useEffect(() => {
    if (formData.propertyId) {
      // Logique pour filtrer les locataires disponibles
      // Pour l'instant, on montre tous les locataires
      setAvailableTenants(tenants)
    } else {
      setAvailableTenants([])
    }
  }, [formData.propertyId, tenants])

  // Calculer automatiquement le dépôt (3 mois de loyer)
  useEffect(() => {
    if (formData.rentAmount) {
      const rent = parseFloat(formData.rentAmount) || 0
      const depositAmount = (rent * 3).toFixed(2)
      setFormData(prev => ({ ...prev, deposit: depositAmount }))
    }
  }, [formData.rentAmount])

  // Pré-remplir le loyer quand un bien est sélectionné
  useEffect(() => {
    if (formData.propertyId) {
      const selectedProperty = properties.find(p => p.id === parseInt(formData.propertyId))
      if (selectedProperty) {
        setFormData(prev => ({ 
          ...prev, 
          rentAmount: selectedProperty.rent.toString() 
        }))
      }
    }
  }, [formData.propertyId, properties])

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Validation
    if (!formData.propertyId || !formData.tenantId || !formData.startDate || !formData.endDate) {
      alert('Veuillez remplir tous les champs obligatoires')
      return
    }

    const leaseData = {
      ...formData,
      id: Date.now(), // ID temporaire
      createdAt: new Date().toISOString(),
      status: 'draft'
    }

    onSave(leaseData)
    handleClose()
  }

  const handleClose = () => {
    setFormData({
      propertyId: '',
      tenantId: '',
      startDate: '',
      endDate: '',
      rentAmount: '',
      charges: '',
      deposit: '',
      paymentDay: '1',
      noticePeriod: '1',
      clauses: ''
    })
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>Nouveau Contrat de Location</h2>
          <button className={styles.closeButton} onClick={handleClose}>×</button>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <div className={styles.formGrid}>
            {/* Sélection du bien */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Bien immobilier *
                <select
                  name="propertyId"
                  value={formData.propertyId}
                  onChange={handleInputChange}
                  className={styles.select}
                  required
                >
                  <option value="">Sélectionner un bien</option>
                  {properties.map(property => (
                    <option key={property.id} value={property.id}>
                      {property.title} - {property.address}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            {/* Sélection du locataire */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Locataire *
                <select
                  name="tenantId"
                  value={formData.tenantId}
                  onChange={handleInputChange}
                  className={styles.select}
                  required
                  disabled={!formData.propertyId}
                >
                  <option value="">Sélectionner un locataire</option>
                  {availableTenants.map(tenant => (
                    <option key={tenant.id} value={tenant.id}>
                      {tenant.name} - {tenant.email}
                    </option>
                  ))}
                </select>
                {!formData.propertyId && (
                  <div className={styles.hint}>Veuillez d'abord sélectionner un bien</div>
                )}
              </label>
            </div>

            {/* Dates du contrat */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Date de début *
                <input
                  type="date"
                  name="startDate"
                  value={formData.startDate}
                  onChange={handleInputChange}
                  className={styles.input}
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </label>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Date de fin *
                <input
                  type="date"
                  name="endDate"
                  value={formData.endDate}
                  onChange={handleInputChange}
                  className={styles.input}
                  required
                  min={formData.startDate || new Date().toISOString().split('T')[0]}
                />
              </label>
            </div>

            {/* Informations financières */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Loyer mensuel (€) *
                <input
                  type="number"
                  name="rentAmount"
                  value={formData.rentAmount}
                  onChange={handleInputChange}
                  className={styles.input}
                  required
                  min="0"
                  step="0.01"
                />
              </label>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Charges mensuelles (€)
                <input
                  type="number"
                  name="charges"
                  value={formData.charges}
                  onChange={handleInputChange}
                  className={styles.input}
                  min="0"
                  step="0.01"
                  placeholder="0.00"
                />
              </label>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Dépôt de garantie (€)
                <input
                  type="number"
                  name="deposit"
                  value={formData.deposit}
                  onChange={handleInputChange}
                  className={styles.input}
                  min="0"
                  step="0.01"
                  readOnly
                />
                <div className={styles.hint}>3 mois de loyer (calcul automatique)</div>
              </label>
            </div>

            {/* Configuration du paiement */}
            <div className={styles.formGroup}>
              <label className={styles.label}>
                Jour de paiement *
                <select
                  name="paymentDay"
                  value={formData.paymentDay}
                  onChange={handleInputChange}
                  className={styles.select}
                  required
                >
                  {Array.from({ length: 31 }, (_, i) => i + 1).map(day => (
                    <option key={day} value={day}>
                      {day} {day === 1 ? 'er' : ''} du mois
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <div className={styles.formGroup}>
              <label className={styles.label}>
                Délai de préavis (mois)
                <select
                  name="noticePeriod"
                  value={formData.noticePeriod}
                  onChange={handleInputChange}
                  className={styles.select}
                >
                  <option value="1">1 mois</option>
                  <option value="2">2 mois</option>
                  <option value="3">3 mois</option>
                </select>
              </label>
            </div>
          </div>

          {/* Clauses particulières */}
          <div className={styles.formGroup}>
            <label className={styles.label}>
              Clauses particulières
              <textarea
                name="clauses"
                value={formData.clauses}
                onChange={handleInputChange}
                className={styles.textarea}
                placeholder="Ex: Animaux autorisés, Charges incluses, etc."
                rows="4"
              />
            </label>
          </div>

          {/* Résumé du contrat */}
          {formData.propertyId && formData.tenantId && (
            <div className={styles.contractSummary}>
              <h3>Résumé du contrat</h3>
              <div className={styles.summaryGrid}>
                <div className={styles.summaryItem}>
                  <span>Loyer total mensuel:</span>
                  <strong>
                    {(
                      parseFloat(formData.rentAmount || 0) + 
                      parseFloat(formData.charges || 0)
                    ).toFixed(2)} €
                  </strong>
                </div>
                <div className={styles.summaryItem}>
                  <span>Dépôt de garantie:</span>
                  <strong>{formData.deposit} €</strong>
                </div>
                <div className={styles.summaryItem}>
                  <span>Durée:</span>
                  <strong>
                    {formData.startDate && formData.endDate ? (
                      (() => {
                        const start = new Date(formData.startDate)
                        const end = new Date(formData.endDate)
                        const months = (end.getFullYear() - start.getFullYear()) * 12 + 
                                     (end.getMonth() - start.getMonth())
                        return `${months} mois`
                      })()
                    ) : '-'}
                  </strong>
                </div>
              </div>
            </div>
          )}

          {/* Actions */}
          <div className={styles.modalActions}>
            <button
              type="button"
              className={styles.cancelButton}
              onClick={handleClose}
            >
              Annuler
            </button>
            <button
              type="submit"
              className={styles.saveButton}
            >
              Créer le contrat
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}