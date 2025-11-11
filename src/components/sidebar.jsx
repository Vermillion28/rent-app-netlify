import Link from 'next/link'
import { useRouter } from 'next/router'
import styles from '../styles/sidebar.module.css'
import { ChartColumnDecreasing, Home, FilePen, User2,File } from 'lucide-react'

const menuItems = [
  { href: '/dashboard', label: 'Tableau de Bord', icon: <ChartColumnDecreasing/> },
  { href: '/locataire', label: 'Locataires', icon: <User2/> },
  { href: '/biens', label: 'Biens Immobiliers', icon: <Home/> },
  { href: '/contrat', label: 'Contrats de Location', icon: <FilePen/> },
]

export default function Sidebar({ isOpen, onToggle }) {
  const router = useRouter()

  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <h1>GestionLocative</h1>
      </div>
      
      <nav className={styles.nav}>
        <ul className={styles.navMenu}>
          {menuItems.map((item) => (
            <li key={item.href}>
              <Link 
                href={item.href}
                className={`${styles.navItem} ${router.pathname === item.href ? styles.active : ''}`}
              >
                <span className={styles.navIcon}>{item.icon}</span>
                {isOpen && <span className={styles.navLabel}>{item.label}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}