import { useState, useEffect } from 'react'
import Head from 'next/head'
import Header from '../components/header'
import LocataireCard from '../components/locataireCard'
import AddTenantModal from '../components/ajoutLocataire' // Import du modal
import styles from '../styles/locataires.module.css'
import Layout from '../layout/layout'
export default function Locataires() {
  const [locataires, setLocataires] = useState([])
  const [isModalOpen, setIsModalOpen] = useState(false) // État pour le modal

  useEffect(() => {
    setLocataires([
      {
        id: 1,
        name: 'Benimaru Hidan',
        email: 'benimaru.hidan@email.com',
        phone: '99 99 99 99',
        bienOccupé: 'Appartement en centre Ville',
        paymentStatus: 'paid',
        avatar: 'BH'
      },
      {
        id: 2,
        name: 'Yuki Hoshigaki',
        email: 'yuki.hoshigaki@email.com',
        phone: '88 88 88 88',
        bienOccupé: 'Studio Proche Métro',
        paymentStatus: 'pending',
        avatar: 'YH'
      },
      {
        id: 3,
        name: 'Jean Marie',
        email: 'jean.marie@email.com',
        phone: '77 77 77 77',
        bienOccupé: 'Maison avec Jardin',
        paymentStatus: 'overdue',
        avatar: 'JM'
      }
    ])
  }, [])

  const handleAddTenant = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSaveTenant = (tenantData) => {
    // Générer les initiales pour l'avatar
    const getInitials = (name) => {
      return name
        .split(' ')
        .map(word => word.charAt(0))
        .join('')
        .toUpperCase()
        .slice(0, 2)
    }

    // Créer le nouveau locataire
    const newTenant = {
      id: Date.now(), // ID temporaire
      ...tenantData,
      avatar: getInitials(tenantData.name)
    }
    
    // Ajouter le nouveau locataire à la liste
    setLocataires(prev => [...prev, newTenant])
    console.log('Nouveau locataire ajouté:', newTenant)
    
    // Ici, vous pourriez faire un appel API pour sauvegarder en base de données
  }

  return (
    <Layout>
      <Head>
        <title>Gestion des Locataires - GestionLocative</title>
      </Head>

      <div className={styles.locataires}>
        <Header 
          title="Gestion des Locataires" 
          buttonText="+ Ajouter un Locataire"
          onButtonClick={handleAddTenant}
        />

        <div className={styles.locatairesList}>
          <div className={styles.tableHeader}>
            <div>Locataire</div>
            <div>Téléphone</div>
            <div>Bien occupé</div>
            <div>Statut paiement</div>
            <div>Actions</div>
          </div>

          {locataires.map(locataire => (
            <LocataireCard
              key={locataire.id} 
              locataire={locataire}
              onView={() => console.log('Voir', locataire.id)}
              onEdit={() => console.log('Modifier', locataire.id)}
            />
          ))}
        </div>

        {/* Modal d'ajout */}
        <AddTenantModal 
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveTenant}
        />
      </div>
    </Layout>
  )
}