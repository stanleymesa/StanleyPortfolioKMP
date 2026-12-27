import { imageUrl } from '../app/images.ts';

interface ScreensProps {
  images: { name: string; description: string }[];
  shown: number;
}

/** Keeps every image in the page, so that a switch never waits for the network. */
export function Screens({ images, shown }: ScreensProps) {
  return images.map((image, index) => (
    <img
      key={image.name}
      src={imageUrl(image.name)}
      alt={image.description}
      className={index === shown ? 'screen' : 'screen is-hidden'}
      loading="lazy"
    />
  ));
}
