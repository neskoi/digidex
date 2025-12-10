import { Container } from "./_components/container/Container";
import { DigimonsGrid } from "./_components/digimonsGrid/DigimonsGrid";
import { Pagination } from "./_components/pagination/Pagination";

type HomeProps = {
  searchParams: {
    page?: string;
    pageSize?: string;
  };
};

export default async function Home({ searchParams }: HomeProps) {
  const search = await searchParams
  const page = Number(search.page ?? '0');
  const pageSize = Number(search.pageSize ?? '20');

  const res = await fetch(
    `https://digi-api.com/api/v1/digimon?page=${page}&pageSize=${pageSize}`,
    {
      cache: 'force-cache',
    }
  );

  const digimons = await res.json();

  return (
    <Container title="digimons">
      <DigimonsGrid digimons={digimons.content} />
      <Pagination />
    </Container>
  );
}