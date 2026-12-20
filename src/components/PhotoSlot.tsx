import { useState, type CSSProperties } from 'react';

interface PhotoSlotProps {
  src: string;
  alt: string;
  position?: string;
  aspect?: string;
  radius?: string;
  alignItems?: CSSProperties['alignItems'];
  padding?: string;
}

export function PhotoSlot({
  src,
  alt,
  position = '50% 45%',
  aspect = '4 / 5',
  radius,
  alignItems = 'center',
  padding = '24px',
}: PhotoSlotProps) {
  const [errored, setErrored] = useState(false);

  return (
    <div
      data-picture-slot=""
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        aspectRatio: aspect,
        borderRadius: radius,
        background: 'linear-gradient(150deg, #DDE3D8 0%, #E6E0D5 100%)',
        color: '#3F5547',
        display: 'flex',
        alignItems,
        justifyContent: 'center',
        textAlign: 'center',
        padding,
      }}
    >
      {!errored ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setErrored(true)}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: position,
          }}
        />
      ) : (
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 10,
            maxWidth: 260,
          }}
        >
          <span
            style={{
              fontFamily: 'var(--serif)',
              fontSize: 22,
              fontWeight: 500,
              color: 'var(--teal)',
            }}
          >
            Qurbat-e-Dil
          </span>
          <span style={{ fontSize: 13, lineHeight: 1.5, color: 'var(--mute-ink)' }}>{alt}</span>
        </div>
      )}
    </div>
  );
}
