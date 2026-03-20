import type { Style } from '../types';

const STYLE_COLORS: Record<Style, string> = {
  classic: '#6b5b95',
  minimal: '#88b04b',
  casual:  '#f7786b',
  formal:  '#34568b',
};

const OCCASION_COLORS: Record<string, string> = {
  Casual:      '#f7786b',
  Daily:       '#88b04b',
  Festive:     '#e8a045',
  Ethnic:      '#c5a28e',
  Party:       '#ad5d8b',
  Traditional: '#b5651d',
  Western:     '#4a90d9',
  Sports:      '#2e8b57',
  Formal:      '#34568b',
  Fusion:      '#9b59b6',
  Work:        '#5d7a8a',
  Outdoor:     '#6aab5a',
  Maternity:   '#e8a4b8',
};

interface Props {
  occasions: string[];
  selectedOccasions: Set<string>;
  onToggleOccasion: (o: string) => void;
  selectedStyles: Set<Style>;
  onToggleStyle: (s: Style) => void;
  totalCount: number;
  filteredCount: number;
  onReset: () => void;
}

const STYLES: Style[] = ['classic', 'minimal', 'casual', 'formal'];

export function FilterBar({
  occasions,
  selectedOccasions,
  onToggleOccasion,
  selectedStyles,
  onToggleStyle,
  totalCount,
  filteredCount,
  onReset,
}: Props) {
  const hasFilter = selectedOccasions.size > 0 || selectedStyles.size > 0;

  return (
    <aside style={styles.sidebar}>
      <div style={styles.header}>
        <span style={styles.title}>Filters</span>
        {hasFilter && (
          <button style={styles.resetBtn} onClick={onReset}>Reset</button>
        )}
      </div>

      <div style={styles.count}>
        {filteredCount} / {totalCount} items
      </div>

      <section style={styles.section}>
        <div style={styles.sectionLabel}>Style</div>
        <div style={styles.chipGroup}>
          {STYLES.map((s) => {
            const active = selectedStyles.has(s);
            return (
              <button
                key={s}
                onClick={() => onToggleStyle(s)}
                style={{
                  ...styles.chip,
                  background: active ? STYLE_COLORS[s] : '#fff',
                  color: active ? '#fff' : '#444',
                  borderColor: STYLE_COLORS[s],
                }}
              >
                {s}
              </button>
            );
          })}
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.sectionLabel}>Occasion</div>
        <div style={styles.chipGroup}>
          {occasions.map((o) => {
            const active = selectedOccasions.has(o);
            const color = OCCASION_COLORS[o] ?? '#888';
            return (
              <button
                key={o}
                onClick={() => onToggleOccasion(o)}
                style={{
                  ...styles.chip,
                  background: active ? color : '#fff',
                  color: active ? '#fff' : '#444',
                  borderColor: color,
                }}
              >
                {o}
              </button>
            );
          })}
        </div>
      </section>
    </aside>
  );
}

const styles: Record<string, React.CSSProperties> = {
  sidebar: {
    width: 220,
    flexShrink: 0,
    background: '#fff',
    borderRight: '1px solid #e5e5e5',
    padding: '20px 16px',
    display: 'flex',
    flexDirection: 'column',
    gap: 20,
    overflowY: 'auto',
    position: 'sticky',
    top: 0,
    height: '100vh',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontWeight: 600,
    fontSize: 15,
    letterSpacing: '0.04em',
    textTransform: 'uppercase',
    color: '#888',
  },
  resetBtn: {
    border: 'none',
    background: 'none',
    color: '#888',
    cursor: 'pointer',
    fontSize: 12,
    textDecoration: 'underline',
    padding: 0,
  },
  count: {
    fontSize: 13,
    color: '#888',
    marginTop: -12,
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: 8,
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: 600,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
    color: '#aaa',
  },
  chipGroup: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: 6,
  },
  chip: {
    border: '1.5px solid',
    borderRadius: 20,
    padding: '4px 10px',
    fontSize: 12,
    cursor: 'pointer',
    fontWeight: 500,
    transition: 'all 0.15s',
    lineHeight: 1.4,
  },
};
