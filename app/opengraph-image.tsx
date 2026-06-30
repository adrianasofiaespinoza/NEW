import { ImageResponse } from 'next/og';

export const alt = 'NEW — Moda atemporal';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OGImage() {
  return new ImageResponse(
    <div
      style={{
        background: '#F3F1EA',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 0,
      }}
    >
      {/* Línea superior decorativa */}
      <div style={{ width: 40, height: 1, background: '#3B4A3F', marginBottom: 40, display: 'flex' }} />

      {/* Logo */}
      <div
        style={{
          fontFamily: 'serif',
          fontSize: 128,
          fontWeight: 500,
          color: '#191B17',
          letterSpacing: '-0.04em',
          lineHeight: 1,
          display: 'flex',
        }}
      >
        NEW
      </div>

      {/* Tagline */}
      <div
        style={{
          fontSize: 18,
          color: '#3B4A3F',
          letterSpacing: '0.28em',
          textTransform: 'uppercase',
          marginTop: 28,
          display: 'flex',
        }}
      >
        Moda atemporal
      </div>

      {/* Línea inferior decorativa */}
      <div style={{ width: 40, height: 1, background: '#3B4A3F', marginTop: 40, display: 'flex' }} />

      {/* URL */}
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          fontSize: 13,
          color: '#9A9384',
          letterSpacing: '0.16em',
          display: 'flex',
        }}
      >
        new-store.com
      </div>
    </div>,
    { ...size }
  );
}
