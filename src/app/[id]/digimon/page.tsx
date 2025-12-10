import { Container } from "@/app/_components/container/Container";
import { Digimon } from "@/app/_utils/types";
import styles from './page.module.css'
import Image from "next/image";
import { DigimonGridItem } from "@/app/_components/digimonGridItem/DigimonGridItem";
import Link from "next/link";

interface DigimonProps {
  params: {
    id: string
  }
}

export default async function DigimonPage({ params }: DigimonProps) {
  const { id } = await params ?? { id: null };

  const data = await fetch(`https://digi-api.com/api/v1/digimon/${id}`)
  const digimon: Digimon = await data.json()

  return (
    <Container
      title={digimon.name ?? 'Digimon'}
    >
      <div className={styles.digimonPage}>
        <div className={styles.group}>
          <Image
            src={digimon.images[0].href}
            alt={'digimon image'}
            height={100}
            width={100}
            className={styles.image}
          />
          <p className={styles.description}>
            {digimon.descriptions.find((digi) => digi.language === 'en_us')?.description || 'Nothing registered'}
          </p>
        </div>
        <div className={styles.group}>
          <div className={styles.data}>
            <p><b>Level:</b> {digimon.levels[0]?.level}</p>
            <p><b>Attribute:</b> {digimon.attributes[0]?.attribute}</p>
            <p><b>Fields:</b> {digimon.fields?.map((field, index) => <span key={index}>{field.field}{index !== digimon.fields.length - 1 ? ', ' : '.'}</span>)}</p>
          </div>
          <div >
            <p><b>Skills:</b></p>
            <div className={styles.skills}>
              {digimon.skills.map((skill, index) => <p key={index}>{skill.skill}</p>)}
            </div>
          </div>
        </div>
        <div className={styles.group}>
          <div style={{ width: '50%' }}>
            <p><b>Evolves from:</b></p>
            <div className={styles.preEvo}>
              {digimon.priorEvolutions.map((evo, index) =>
                <DigimonGridItem
                  id={evo.id}
                  imageSrc={evo.image}
                  name={evo.digimon}
                  key={index}
                />
              )}
            </div>
          </div>
          <div style={{ width: '50%' }}>
            <p><b>Evolves from:</b></p>
            <div className={styles.nextEvo}>
              {digimon.nextEvolutions.map((evo, index) =>
                <DigimonGridItem
                  id={evo.id}
                  imageSrc={evo.image}
                  name={evo.digimon}
                  key={index}
                />
              )}
            </div>
          </div>
        </div>
        <Link href={'/'}><button>Voltar</button></Link>
      </div>
    </Container>
  )
}