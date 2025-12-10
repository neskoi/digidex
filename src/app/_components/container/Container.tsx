import styles from './Container.module.css'

interface ContainerProps {
  title: string,
  children: React.ReactNode
}

export const Container = ({ title, children }: ContainerProps) => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>{title}</h1>
      <div className={styles.content}>
        {children}
      </div>
    </div>
  )
}