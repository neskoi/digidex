import Image from 'next/image'
import styles from './DigimonGridItem.module.css'
import Link from 'next/link'

interface DigimonGridItemProps {
  name: string,
  imageSrc: string,
  id: number
}

export const DigimonGridItem = ({ imageSrc, name, id }: DigimonGridItemProps) => {
  return (
    <Link href={`/${id}/digimon`}>
      <div className={styles.card}>
        <Image
          alt='digimon image'
          src={imageSrc}
          className={styles.image}
          width={100}
          height={100}
        />
        <p className={styles.name} title={name}>{name}</p>
      </div>
    </Link>
  )
}