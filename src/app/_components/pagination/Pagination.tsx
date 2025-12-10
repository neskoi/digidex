'use client';
import styles from './Pagination.module.css'
import { useRouter, useSearchParams } from 'next/navigation';

export function Pagination() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get('page') ?? '1');

  function goToPage(newPage: number) {
    router.push(`/?page=${newPage}`);
  }

  return (
    <div className={styles.paginationContainer}>
      <button
        disabled={page <= 1}
        onClick={() => goToPage(page - 1)}
      >
        {'<'}
      </button>

      <span>{page}</span>

      <button onClick={() => goToPage(page + 1)}>
        {'>'}
      </button>
    </div>
  );
}