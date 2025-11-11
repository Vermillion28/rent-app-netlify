import { useState, useEffect } from 'react'
import Head from 'next/head'
import Header from '../components/header'
import BiensCard from '../components/biensCard'
import AddPropertyModal from '../components/ajoutBienCard' // Import du modal
import Filter from '../components/filter'
import styles from '../styles/biens.module.css'
import Layout from '../layout/layout'

export default function Biens() {
  const [properties, setProperties] = useState([])
  const [filters, setFilters] = useState({
    status: 'all',
    type: 'all',
    search: ''
  })
  const [isModalOpen, setIsModalOpen] = useState(false)

  useEffect(() => {
    // Données mockées - à remplacer par un appel API
    setProperties([
      {
        id: 1,
        title: 'Appartement en Centre-ville',
        address: 'Deux lions',
        size: '75 m²',
        rooms: '3 pièces',
        price: '85 000 FCFA/mois',
        status: 'occupied',
        image: null
      },
      {
        id: 2,
        title: 'Studio Proche de la pharmacie',
        address: 'Lomé, deux lions',
        size: '30 m²',
        rooms: '1 pièce',
        price: '25 000 FCFA/mois',
        status: 'available',
        image: null
      },
      {
        id: 3,
        title: 'Maison avec Jardin',
        address: 'Bè-Kpota',
        size: '110 m²',
        rooms: '5 pièces',
        price: '120 000 FCFA/mois',
        status: 'maintenance',
        image: null
      }
    ])
  }, [])

  const filteredProperties = properties.filter(property => {
    if (filters.status !== 'all' && property.status !== filters.status) return false
    if (filters.search && !property.title.toLowerCase().includes(filters.search.toLowerCase())) return false
    return true
  })

  const handleAddProperty = () => {
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
  }

  const handleSaveProperty = (propertyData) => {
    // Générer un ID unique (en attendant l'API)
    const newProperty = {
      id: Date.now(), // ID temporaire
      ...propertyData,
      image: null
    }
    
    // Ajouter le nouveau bien à la liste
    setProperties(prev => [...prev, newProperty])
    console.log('Nouveau bien ajouté:', newProperty)
    
    // Ici, vous pourriez faire un appel API pour sauvegarder en base de données
  }

  return (
    <Layout>
      <Head>
        <title>Biens Immobiliers - GestionLocative</title>
      </Head>

      <div className={styles.properties}>
        <Header 
          title="Biens Immobiliers" 
          buttonText="+ Ajouter un Bien"
          onButtonClick={handleAddProperty}
        />

        {/* Filtres */}
        <Filter filters={filters} onFiltersChange={setFilters} />

        {/* Grille des biens */}
        <div className={styles.propertiesGrid}>
          {filteredProperties.map(property => (
            <BiensCard 
              key={property.id} 
              property={property}
              onEdit={() => console.log('Modifier', property.id)}
              onView={() => console.log('Voir', property.id)}
            />
          ))}
        </div>

        {filteredProperties.length === 0 && (
          <div className={styles.emptyState}>
            <p>Aucun bien ne correspond aux critères de recherche</p>
          </div>
        )}

        {/* Modal d'ajout */}
        <AddPropertyModal 
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          onSave={handleSaveProperty}
        />
      </div>
    </Layout>
  )
}