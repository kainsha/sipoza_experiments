import { useState, useEffect, useMemo } from 'react';
import type { Product, Style } from './types';
import { FilterBar } from './components/FilterBar';
import { ImageCard } from './components/ImageCard';

const PAGE_SIZE = 60;

export default function App() {
  const [data, setData] = useState<Product[]>([]);
  const [selectedOccasions, setSelectedOccasions] = useState<Set<string>>(new Set());
  const [selectedStyles, setSelectedStyles] = useState<Set<Style>>(new Set());
  const [page, setPage] = useState(1);

  useEffect(() => {
    fetch('/data.json').then((r) => r.json()).then(setData);
  }, []);

  const occasions = useMemo(
    () => [...new Set(data.map((p) => p.Occasion))].sort(),
    [data]
  );

  const filtered = useMemo(() => {
    return data.filter((p) => {
      if (selectedOccasions.size > 0 && !selectedOccasions.has(p.Occasion)) return false;
      if (selectedStyles.size > 0 && !selectedStyles.has(p.style)) return false;
      return true;
    });
  }, [data, selectedOccasions, selectedStyles]);

  // Reset to page 1 whenever filters change
  useEffect(() => { setPage(1); }, [selectedOccasions, selectedStyles]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function toggleOccasion(o: string) {
    setSelectedOccasions((prev) => {
      const next = new Set(prev);
      next.has(o) ? next.delete(o) : next.add(o);
      return next;
    });
  }

  function toggleStyle(s: Style) {
    setSelectedStyles((prev) => {
      const next = new Set(prev);
      next.has(s) ? next.delete(s) : next.add(s);
      return next;
    });
  }

  function reset() {
    setSelectedOccasions(new Set());
    setSelectedStyles(new Set());
  }

  return (
    <div style={styles.layout}>
      <FilterBar
        occasions={occasions}
        selectedOccasions={selectedOccasions}
        onToggleOccasion={toggleOccasion}
        selectedStyles={selectedStyles}
        onToggleStyle={toggleStyle}
        totalCount={data.length}
        filteredCount={filtered.length}
        onReset={reset}
      />

      <main style={styles.main}>
        <header style={styles.topBar}>
          <h1 style={styles.heading}>Myntra Fashion Subset</h1>
          <span style={styles.pageInfo}>
            {filtered.length === 0 ? 'No results' : `Page ${page} / ${totalPages}`}
          </span>
        </header>

        {visible.length === 0 ? (
          <div style={styles.empty}>No items match the selected filters.</div>
        ) : (
          <div style={styles.grid}>
            {visible.map((p) => <ImageCard key={p.row_id} product={p} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div style={styles.pagination}>
            <button
              style={styles.pageBtn}
              disabled={page === 1}
              onClick={() => setPage((p) => p - 1)}
            >
              ← Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2)
              .reduce<(number | '…')[]>((acc, p, i, arr) => {
                if (i > 0 && p - (arr[i - 1] as number) > 1) acc.push('…');
                acc.push(p);
                return acc;
              }, [])
              .map((p, i) =>
                p === '…' ? (
                  <span key={`ellipsis-${i}`} style={styles.ellipsis}>…</span>
                ) : (
                  <button
                    key={p}
                    style={{ ...styles.pageBtn, ...(p === page ? styles.pageBtnActive : {}) }}
                    onClick={() => setPage(p as number)}
                  >
                    {p}
                  </button>
                )
              )}
            <button
              style={styles.pageBtn}
              disabled={page === totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next →
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  layout: {
    display: 'flex',
    minHeight: '100vh',
    alignItems: 'flex-start',
  },
  main: {
    flex: 1,
    padding: '20px 24px',
    minWidth: 0,
  },
  topBar: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  heading: {
    fontSize: 20,
    fontWeight: 700,
    color: '#1a1a1a',
  },
  pageInfo: {
    fontSize: 13,
    color: '#888',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
    gap: 16,
  },
  empty: {
    padding: 60,
    textAlign: 'center',
    color: '#aaa',
    fontSize: 15,
  },
  pagination: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
    padding: '32px 0',
    flexWrap: 'wrap',
  },
  pageBtn: {
    border: '1px solid #ddd',
    background: '#fff',
    borderRadius: 6,
    padding: '6px 12px',
    cursor: 'pointer',
    fontSize: 13,
    color: '#444',
  },
  pageBtnActive: {
    background: '#1a1a1a',
    color: '#fff',
    borderColor: '#1a1a1a',
  },
  ellipsis: {
    color: '#aaa',
    fontSize: 13,
    padding: '0 4px',
  },
};
