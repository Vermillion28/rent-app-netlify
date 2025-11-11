import { useState } from 'react'
import Head from 'next/head'
import Link from 'next/link'
import styles from '../styles/home.module.css'
import Image from 'next/image'
import {Home, User2, ChartColumnDecreasing, FilePen, Euro, Wrench, Calendar, Bell  } from 'lucide-react'

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const features = [
    {
      icon: <Home/>,
      title: 'Gestion des Biens',
      description: 'Suivez et gérez facilement tous vos biens immobiliers en un seul endroit'
    },
    {
      icon: <User2/>,
      title: 'Gestion des Locataires',
      description: 'Centralisez les informations de vos locataires et leurs contrats'
    },
    {
      icon: <Euro/>,
      title: 'Suivi des Paiements',
      description: 'Visualisez les loyers payés et en attente en temps réel'
    },
    {
      icon: <Wrench/>,
      title: 'Maintenance',
      description: 'Gérez les demandes de réparation et l\'entretien de vos propriétés'
    },
    {
      icon: <ChartColumnDecreasing/>,
      title: 'Rapports Détaillés',
      description: 'Générez des rapports financiers et de performance de votre patrimoine'
    },
    {
      icon: <Bell/>,
      title: 'Alertes Intelligentes',
      description: 'Soyez alerté des paiements en retard et des échéances importantes'
    }
  ]

  return (
    <>
      <Head>
        <title>GestionLocative - Solution complète de gestion immobilière</title>
        <meta name="description" content="Simplifiez la gestion de votre patrimoine immobilier avec notre application complète" />
      </Head>

      <div className={styles.landingPage}>
        {/* Navigation */}
        <nav className={styles.navbar}>
          <div className={styles.navContainer}>
            <div className={styles.logo}>
              <span className={styles.logoIcon}><Home/></span>
              <span className={styles.logoText}>GestionLocative</span>
            </div>
            
            <div className={`${styles.navLinks} ${isMenuOpen ? styles.navLinksOpen : ''}`}>
              <a href="#features">Fonctionnalités</a>
              <a href="#about">À propos</a>
              <Link href="/dashboard" className={styles.getStartedBtn}>
                Commencer
              </Link>
            </div>

            <button 
              className={styles.menuToggle}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>

        {/* Hero Section */}
        <section className={styles.hero}>
          <div className={styles.heroContainer}>
            <div className={styles.heroContent}>
              <h1 className={styles.heroTitle}>
                Gérez votre patrimoine immobilier 
                <span className={styles.highlight}> en toute simplicité</span>
              </h1>
              <p className={styles.heroDescription}>
                GestionLocative révolutionne la gestion de vos biens immobiliers. 
                Centralisez locataires, loyers, maintenance et documents en un seul endroit. 
                Fini la paperasse, place à l'efficacité.
              </p>
              <div className={styles.heroButtons}>
                <Link href="/dashboard" className={styles.primaryButton}>
                  Commencer gratuitement
                </Link>
                <a href="#features" className={styles.secondaryButton}>
                  Découvrir les fonctionnalités
                </a>
              </div>
            </div>
            <div className={styles.heroImage}>
              <Image src="/immobilierDigital.jpeg" alt="Hero Image" width={500} height={500} />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className={styles.features}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <h2>Une solution complète pour les propriétaires</h2>
              <p>Tout ce dont vous avez besoin pour gérer efficacement votre patrimoine immobilier</p>
            </div>
            
            <div className={styles.featuresGrid}>
              {features.map((feature, index) => (
                <div key={index} className={styles.featureCard}>
                  <div className={styles.featureIcon}>{feature.icon}</div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className={styles.cta}>
          <div className={styles.container}>
            <div className={styles.ctaContent}>
              <h2>Prêt à simplifier votre gestion locative ?</h2>
              <p>Rejoignez des centaines de propriétaires qui font confiance à GestionLocative</p>
              <Link href="/dashboard" className={styles.ctaButton}>
                Commencer maintenant
              </Link>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer}>
          <div className={styles.container}>
            <div className={styles.footerContent}>
              <div className={styles.footerSection}>
                <div className={styles.logo}>
                  <span className={styles.logoIcon}><Home/></span>
                  <span className={styles.logoText}>GestionLocative</span>
                </div>
                <p>La solution tout-en-un pour la gestion de votre patrimoine immobilier.</p>
              </div>
              
              <div className={styles.footerSection}>
                <h4>Navigation</h4>
                <Link href="/dashboard">Tableau de bord</Link>
                <a href="#features">Fonctionnalités</a>
                <a href="#about">À propos</a>
              </div>
              
              <div className={styles.footerSection}>
                <h4>Légal</h4>
                <a href="#">Confidentialité</a>
                <a href="#">Conditions d'utilisation</a>
                <a href="#">Mentions légales</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  )
}