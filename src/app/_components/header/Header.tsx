import styles from './Header.module.css'

export const Header = () => {
  return (
    <header className={styles.header}>
      <nav >
        <ul className={styles.navItems}>
          <li>Home</li>
          <li>About</li>
        </ul>
      </nav>
    </header>
  )
}