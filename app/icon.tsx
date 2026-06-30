import { ImageResponse } from 'next/og';

export const size = { width: 32, height: 32 };
export const contentType = 'image/png';

export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        background: '#191B17',
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#EDEBE3',
        fontSize: 16,
        fontFamily: 'serif',
        fontWeight: 600,
        letterSpacing: '-0.02em',
      }}
    >
      N
    </div>,
    { ...size }
  );
}
