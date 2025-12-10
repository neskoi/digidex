import { Container } from "./_components/container/Container";
import { DigimonGridItem } from "./_components/digimonGridItem/DigimonGridItem";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Container
          title="digimons"
        >
          <DigimonGridItem
            attribute="2"
            imageSrc="https://digi-api.com/images/digimon/w/Armadimon.png"
            level="3"
            name="Armadillomon Armadillomon"
          />
        </Container>
      </main>
    </div>
  );
}
