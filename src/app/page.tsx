import { Container } from "./_components/container/Container";
import { DigimonGridItem } from "./_components/digimonGridItem/DigimonGridItem";
import { DigimonsGrid } from "./_components/digimonsGrid/DigimonsGrid";
import styles from "./page.module.css";

export default async function Home() {
  const data = await fetch('https://digi-api.com/api/v1/digimon?pageSize=20')
  const digimons = await data.json()


  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Container
          title="digimons"
        >
          <DigimonsGrid digimons={digimons.content}/>
        </Container>
      </main>
    </div>
  );
}
