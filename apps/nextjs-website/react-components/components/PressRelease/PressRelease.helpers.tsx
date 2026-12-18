import { useState } from 'react';

export const RenderVideo = ({ src }: { src: string }) => {
  const [error, setError] = useState(false);
  const videoStyle: React.CSSProperties = {
    overflow: 'hidden',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    borderRadius: '24px',
    marginBlock: '24px',
  };

  return error ? null : (
    <video
      onContextMenu={(e) => e.preventDefault()}
      playsInline
      muted
      controls
      style={videoStyle}
    >
      <source src={src} onError={() => setError(true)} />
    </video>
  );
};
