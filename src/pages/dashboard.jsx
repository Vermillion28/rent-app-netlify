import { useState, useEffect } from 'react'
import Head from 'next/head'
import Header from '../components/header'
import StatCard from '../components/statCard'
import styles from '../styles/dashboard.module.css'
import { ChartColumnDecreasing, Euro, FilePen, Wrench, Calendar  } from 'lucide-react'
import Layout from '../layout/layout'



export default function Dashboard() {
  const [stats, setStats] = useState([])
  const [activities, setActivities] = useState([])
  const [events, setEvents] = useState([])

  useEffect(() => {
    setStats([
      { title: 'Biens Immobiliers', value: '12', trend: '+2 ce mois', trendType: 'up' },
      { title: 'Locataires Actifs', value: '8', trend: '+1 ce mois', trendType: 'up' },
      { title: 'Loyers Perçus', value: '7,200€', trend: '-300€ ce mois', trendType: 'down' },
      { title: 'Contrats en Cours', value: '10', trend: 'Stable' },
    ])

    setActivities([
      { type: 'rent', title: 'Loyer perçu - Appartement T3', time: 'Il y a 2 heures' },
      { type: 'contract', title: 'Nouveau contrat signé', time: 'Hier, 14:30' },
      { type: 'maintenance', title: 'Demande de réparation signalée', time: '23 Oct, 09:15' },
    ])

    setEvents([
      { title: 'Échéance de loyer', date: '5 Novembre' },
      { title: 'Renouvellement de bail', date: '15 Novembre' },
      { title: 'Visite de contrôle', date: '20 Novembre' },
    ])
  }, [])

  const getActivityIcon = (type) => {
    switch (type) {
      case 'rent': return { icon: <Euro />, class: styles.rent };
      case 'contract': return { icon: <FilePen />, class: styles.contract };
      case 'maintenance': return { icon: <Wrench/>, class: styles.maintenance };
      default: return { icon: <ChartColumnDecreasing/>, class: styles.default };
    }
  }

  return (
    <Layout>
      <Head>
        <title>Tableau de Bord - GestionLocative</title>
      </Head>

      <div className={styles.dashboard}>
        <span><Header title="Tableau de Bord"  icon={<ChartColumnDecreasing />}/></span>

        {/* Statistics Cards */}
        <div className={styles.statsGrid}>
          {stats.map((stat, index) => (
            <StatCard key={index} title={stat.title} value={stat.value} trend={stat.trend} trendType={stat.trendType}
            />
          ))}
        </div>

        {/* Recent Activities and Upcoming Events */}
        <div className={styles.dashboardGrid}>
          <div className={styles.card}>
            <h2 className={styles.sectionTitle}>Activités Récentes</h2>
            {activities.map((activity, index) => {
              const activityIcon = getActivityIcon(activity.type)
              return (
                <div key={index} className={styles.activityItem}>
                  <div className={`${styles.activityIcon} ${activityIcon.class}`}>
                    {activityIcon.icon}
                  </div>
                  <div className={styles.activityDetails}>
                    <div className={styles.activityTitle}>{activity.title}</div>
                    <div className={styles.activityTime}>{activity.time}</div>
                  </div>
                </div>
              )
            })}
          </div>

          <div className={styles.card}>
            <h2 className={styles.sectionTitle}>Événements à Venir</h2>
            {events.map((event, index) => (
              <div key={index} className={styles.eventItem}>
                <div className={styles.eventIcon}><Calendar/></div>
                <div className={styles.eventDetails}>
                  <div className={styles.eventTitle}>{event.title}</div>
                  <div className={styles.eventDate}>{event.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  )
}