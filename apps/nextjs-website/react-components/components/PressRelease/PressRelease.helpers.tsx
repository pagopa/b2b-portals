export interface RenderVideoProps {
  error: boolean;
  setError: React.Dispatch<React.SetStateAction<boolean>>;
  src: string;
}

export const renderVideo = ({ error, setError, src }: RenderVideoProps) => {
  const videoStyle: React.CSSProperties = {
    overflow: 'hidden',
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    objectPosition: 'center',
    borderRadius: '25px',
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
