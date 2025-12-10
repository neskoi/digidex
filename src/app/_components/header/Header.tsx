import Link from 'next/link'
import styles from './Header.module.css'

export const Header = () => {
  return (
    <header className={styles.header}>
      <nav >
        <ul className={styles.navItems}>
          <li><Link href={'/'}>Home</Link></li>
          <li>About</li>
        </ul>
      </nav>
    </header>
  )
}