import type { CSSProperties } from 'react';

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
  position = '50% 50%',
  aspect = '4 / 5',
  radius,
  alignItems = 'center',
  padding = '24px',
}: PhotoSlotProps) {
  return (
    <div
      data-picture-slot=""
      style={{
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        aspectRatio: aspect,
        borderRadius: radius,
        background: '#DDE3D8',
        color: '#3F5547',
        display: 'flex',
        alignItems,
        justifyContent: 'center',
        textAlign: 'center',
        padding,
      }}
    >
      <img
        src={src}
        alt={alt}
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          objectPosition: position,
          transform: 'scale(1.12)',
        }}
      />
    </div>
  );
}
