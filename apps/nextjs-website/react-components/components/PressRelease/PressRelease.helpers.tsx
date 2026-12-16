import { Typography } from '@mui/material';

export interface RenderVideoProps {
  error: boolean;
  setError: React.Dispatch<React.SetStateAction<boolean>>;
  src: string;
  fallback: string;
}

export const renderVideo = ({
  error,
  setError,
  src,
  fallback,
}: RenderVideoProps) => {
  const videoStyle: React.CSSProperties = {
    overflow: 'hidden',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    borderRadius: '25px',
  };

  if (error) {
    return (
      <Typography variant='h6' color='background.paper' textAlign='center'>
        {fallback}
      </Typography>
    );
  }

  return (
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
