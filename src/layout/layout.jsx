import { useState } from 'react'
import Sidebar from '../components/sidebar'
import styles from '../styles/sidebar.module.css'

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className={styles.appContainer}>
      <Sidebar isOpen={isSidebarOpen} onToggle={() => setIsSidebarOpen(!isSidebarOpen)} />
      <main className={`${styles.mainContent} ${!isSidebarOpen ? styles.fullWidth : ''}`}>
        {children}
      </main>
    </div>
  )
}