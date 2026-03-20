import { useState } from 'react';
import type { Product, Style } from '../types';

const STYLE_COLORS: Record<Style, string> = {
  classic: '#6b5b95',
  minimal: '#88b04b',
  casual:  '#f7786b',
  formal:  '#34568b',
};

interface Props {
  product: Product;
}

export function ImageCard({ product }: Props) {
  const [imgError, setImgError] = useState(false);

  return (
    <div style={styles.card}>
      <div style={styles.imageWrap}>
        {imgError ? (
          <div style={styles.imgFallback}>No image</div>
        ) : (
          <img
            src={`/images/${product.row_id}.jpg`}
            alt={product.name}
            style={styles.img}
            loading="lazy"
            onError={() => setImgError(true)}
          />
        )}
        <span
          style={{
            ...styles.styleBadge,
            background: STYLE_COLORS[product.style],
          }}
        >
          {product.style}
        </span>
      </div>
      <div style={styles.info}>
        <div style={styles.name} title={product.name}>
          {product.name}
        </div>
        <div style={styles.meta}>
          <span style={styles.occasion}>{product.Occasion}</span>
          <span style={styles.price}>₹{product.price?.toLocaleString()}</span>
        </div>
        <div style={styles.probs}>
          {(['classic', 'minimal', 'casual', 'formal'] as Style[]).map((s) => (
            <span key={s} style={styles.probItem}>
              <span
                style={{
                  ...styles.probBar,
                  width: `${product[`prob_${s}`] * 100}%`,
                  background: STYLE_COLORS[s],
                  opacity: product.style === s ? 1 : 0.35,
                }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  card: {
    background: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)',
    display: 'flex',
    flexDirection: 'column',
    transition: 'box-shadow 0.15s',
  },
  imageWrap: {
    position: 'relative',
    aspectRatio: '3/4',
    background: '#f0f0f0',
    overflow: 'hidden',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  imgFallback: {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#aaa',
    fontSize: 12,
  },
  styleBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    color: '#fff',
    fontSize: 10,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.06em',
    padding: '3px 7px',
    borderRadius: 12,
  },
  info: {
    padding: '10px 12px 12px',
    display: 'flex',
    flexDirection: 'column',
    gap: 6,
    flex: 1,
  },
  name: {
    fontSize: 12,
    fontWeight: 500,
    lineHeight: 1.35,
    color: '#222',
    display: '-webkit-box',
    WebkitLineClamp: 2,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
  },
  meta: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 4,
  },
  occasion: {
    fontSize: 10,
    color: '#888',
    fontWeight: 500,
    textTransform: 'uppercase',
    letterSpacing: '0.05em',
  },
  price: {
    fontSize: 11,
    fontWeight: 600,
    color: '#444',
  },
  probs: {
    display: 'flex',
    gap: 3,
    marginTop: 2,
  },
  probItem: {
    flex: 1,
    height: 3,
    background: '#eee',
    borderRadius: 2,
    overflow: 'hidden',
    display: 'block',
  },
  probBar: {
    height: '100%',
    borderRadius: 2,
    display: 'block',
    transition: 'width 0.3s',
  },
};
