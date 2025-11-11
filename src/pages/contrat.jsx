import { useState, useEffect } from 'react'
import Head from 'next/head'
import Header from '../components/header'
import styles from '../styles/contrat.module.css'
import Layout from '../layout/layout'
import CreateLeaseModal from '../components/ajoutContrat'
import { View, FilePen, Download, RefreshCcw } from 'lucide-react'

export default function Leases() {
  const [leases, setLeases] = useState([])
  const [filters, setFilters] = useState({
    status: 'all',
    search: ''
  })

  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)

  useEffect(() => {
    // Données mockées
    setLeases([
      {
        id: 1,
        tenantName: 'Benimaru Hidan',
        property: 'Appartement à Deux Lions',
        startDate: '2023-09-01',
        endDate: '2024-08-31',
        rent: '85 000 FCFA',
        status: 'active',
        deposit: '85 000 FCFA',
        nextPayment: '2023-11-01'
      },
      {
        id: 2,
        tenantName: 'Yuki Hoshigaki',
        property: 'Studio Proche de la Pharmacie',
        startDate: '2023-10-01',
        endDate: '2024-09-30',
        rent: '25 000 FCFA',
        status: 'active',
        deposit: '25 000 FCFA',
        nextPayment: '2023-11-01'
      },
      {
        id: 3,
        tenantName: 'Yuki Hoshigaki',
        property: 'Maison avec Jardin',
        startDate: '2022-12-01',
        endDate: '2023-11-30',
        rent: '120 000 FCFA',
        status: 'expiring',
        deposit: '120 000 FCFA',
        nextPayment: '2023-11-01'
      },
    ])
  }, [])

  const handleAddLease = () => {
    setIsCreateModalOpen(true)
  }

  const handleSaveLease = (newLease) => {
    setLeases(prev => [...prev, { ...newLease, id: Date.now() }])
    setIsCreateModalOpen(false)
  }

  const filteredLeases = leases.filter(lease => {
    if (filters.status !== 'all' && lease.status !== filters.status) return false
    if (filters.search && !lease.tenantName.toLowerCase().includes(filters.search.toLowerCase()) && 
        !lease.property.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })

  const getStatusInfo = (status) => {
    switch (status) {
      case 'active':
        return { text: 'Actif', class: styles.statusActive }
      case 'expiring':
        return { text: 'Terminé', class: styles.statusExpiring }
      case 'terminated':
        return { text: 'Résilié', class: styles.statusTerminated }
      case 'draft':
        return { text: 'Brouillon', class: styles.statusDraft }
      default:
        return { text: 'Inconnu', class: styles.statusUnknown }
    }
  }

  const handleRenewLease = (leaseId) => {
    console.log('Renouveler le contrat', leaseId)
    // Logique de renouvellement
  }

  const handleTerminateLease = (leaseId) => {
    console.log('Résilier le contrat', leaseId)
    // Logique de résiliation
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR')
  }

  const getDaysUntilEnd = (endDate) => {
    const end = new Date(endDate)
    const today = new Date()
    const diffTime = end - today
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    return diffDays
  }

  return (
    <Layout>
      <Head>
        <title>Contrats de Location - GestionLocative</title>
      </Head>

      <div className={styles.leases}>
        <Header 
          title="Contrats de Location" 
          buttonText="+ Nouveau Contrat"
          onButtonClick={handleAddLease}
        />

        {/* Filtres */}
        <div className={styles.filters}>
          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Statut</label>
            <select 
              className={styles.filterSelect}
              value={filters.status}
              onChange={(e) => setFilters({...filters, status: e.target.value})}
            >
              <option value="all">Tous les statuts</option>
              <option value="active">Actifs</option>
              <option value="expiring">Terminés</option>
              <option value="terminated">Résiliés</option>
              <option value="draft">Brouillons</option>
            </select>
          </div>

          <div className={styles.filterGroup}>
            <label className={styles.filterLabel}>Recherche</label>
            <input 
              type="text" 
              className={styles.filterInput} 
              placeholder="Rechercher un locataire ou un bien..."
              value={filters.search}
              onChange={(e) => setFilters({...filters, search: e.target.value})}
            />
          </div>

          <button 
            className={styles.clearButton}
            onClick={() => setFilters({ status: 'all', search: '' })}
          >
            Effacer
          </button>
        </div>

        {/* Statistiques rapides */}
        <div className={styles.leaseStats}>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>{leases.filter(l => l.status === 'active').length}</div>
            <div className={styles.statLabel}>Contrats actifs</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>{leases.filter(l => l.status === 'expiring').length}</div>
            <div className={styles.statLabel}>À renouveler</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statNumber}>
              {leases.filter(l => new Date(l.nextPayment) <= new Date()).length}
            </div>
            <div className={styles.statLabel}>Loyers dus</div>
          </div>
        </div>

        {/* Liste des contrats */}
        <div className={styles.leasesList}>
          <div className={styles.tableHeader}>
            <div>Locataire & Bien</div>
            <div>Période</div>
            <div>Loyer</div>
            <div>Prochain paiement</div>
            <div>Statut</div>
            <div>Actions</div>
          </div>

          {filteredLeases.map(lease => {
            const statusInfo = getStatusInfo(lease.status)
            const daysUntilEnd = getDaysUntilEnd(lease.endDate)
            
            return (
              <div key={lease.id} className={styles.leaseRow}>
                <div className={styles.leaseInfo}>
                  <div className={styles.tenantName}>{lease.tenantName}</div>
                  <div className={styles.propertyName}>{lease.property}</div>
                </div>
                
                <div className={styles.leasePeriod}>
                  <div>Du {formatDate(lease.startDate)}</div>
                  <div>Au {formatDate(lease.endDate)}</div>
                  {lease.status === 'expiring' && (
                    <div className={styles.daysRemaining}>
                      {daysUntilEnd} jour{daysUntilEnd > 1 ? 's' : ''} restant{daysUntilEnd > 1 ? 's' : ''}
                    </div>
                  )}
                </div>
                
                <div className={styles.leaseRent}>
                  <div className={styles.rentAmount}>{lease.rent}</div>
                  <div className={styles.deposit}>Caution: {lease.deposit}</div>
                </div>
                
                <div className={styles.nextPayment}>
                  <div>{formatDate(lease.nextPayment)}</div>
                  <div className={styles.paymentStatus}>
                    {new Date(lease.nextPayment) <= new Date() ? (
                      <span className={styles.overdue}>En retard</span>
                    ) : (
                      <span className={styles.onTime}>À jour</span>
                    )}
                  </div>
                </div>
                
                <div>
                  <span className={`${styles.statusBadge} ${statusInfo.class}`}>
                    {statusInfo.text}
                  </span>
                </div>
                
                <div className={styles.leaseActions}>
                  <button 
                    className={styles.actionBtn}
                    onClick={() => console.log('Voir contrat', lease.id)}
                    title="Voir le contrat"
                  >
                    <View size={16} />
                  </button>
                  <button 
                    className={styles.actionBtn}
                    onClick={() => handleRenewLease(lease.id)}
                    title="Renouveler"
                    disabled={lease.status !== 'expiring'}
                  >
                    <RefreshCcw size={16} />
                  </button>
                  <button 
                    className={styles.actionBtn}
                    onClick={() => handleTerminateLease(lease.id)}
                    title="Résilier"
                    disabled={lease.status === 'terminated'}
                  >
                    <FilePen size={16} />
                  </button>
                  <button 
                    className={styles.actionBtn}
                    onClick={() => console.log('Télécharger', lease.id)}
                    title="Télécharger"
                  >
                    <Download size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>

        {filteredLeases.length === 0 && (
          <div className={styles.emptyState}>
            <div className={styles.emptyStateIcon}><FilePen size={24} /></div>
            <h3>Aucun contrat trouvé</h3>
            <p>Aucun contrat ne correspond à vos critères de recherche.</p>
            <button 
              className="btn btn-primary"
              onClick={() => setFilters({ status: 'all', search: '' })}
            >
              Voir tous les contrats
            </button>
          </div>
        )}

        <CreateLeaseModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSave={handleSaveLease}
        />
      </div>
    </Layout>
  )
}