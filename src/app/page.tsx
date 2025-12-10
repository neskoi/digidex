import { Container } from "./_components/container/Container";
import { DigimonsGrid } from "./_components/digimonsGrid/DigimonsGrid";

export default async function Home() {
  const data = await fetch('https://digi-api.com/api/v1/digimon?pageSize=20')
  const digimons = await data.json()

  return (
    <Container
      title="digimons"
    >
      <DigimonsGrid digimons={digimons.content} />
    </Container>
  );
}
