import Image from 'next/image'
import styles from './DigimonGridItem.module.css'

interface DigimonGridItemProps {
  name: string,
  imageSrc: string,
  attribute: string,
  level: string,
}

export const DigimonGridItem = ({ attribute, imageSrc, level, name }: DigimonGridItemProps) => {
  return (
    <div className={styles.card}>
      <Image
        alt='digimon image'
        src={imageSrc}
        className={styles.image}
        width={100}
        height={100}
      />
      <p className={styles.name} title={name}>{name}</p>
      <p className={styles.level}>{level}</p>
      <p className={styles.attribute}>{attribute}</p>
    </div>
  )
}