import { useState } from 'react';

const FALLBACK = `${import.meta.env.BASE_URL}plant-placeholder.svg`;

// Pixabay serves the same photo at 640px wide, about a quarter of the file size
const toThumbnail = (url) => url.replace('_1280.', '_640.');

function PlantImage({ src, alt, width, height, className, large = false }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const wanted = large ? src : toThumbnail(src);

  return (
    <img
      className={className}
      src={failedSrc === wanted ? FALLBACK : wanted}
      alt={alt}
      width={width}
      height={height}
      loading={large ? 'eager' : 'lazy'}
      onError={() => setFailedSrc(wanted)}
    />
  );
}

export default PlantImage;
