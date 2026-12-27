import { imageUrl } from '../app/images.ts';
import { useTheme } from './Theme.tsx';

interface ScreensProps {
  images: { name: string; description: string }[];
  shown: number;
}

/**
 * Keeps every image in the page, so that a switch never waits for the network. Each one also has a picture of
 * the app in its own dark theme, with "-dark" after its name.
 */
export function Screens({ images, shown }: ScreensProps) {
  const { isDark } = useTheme();
  return images.map((image, index) => (
    <img
      key={image.name}
      src={imageUrl(isDark ? `${image.name}-dark` : image.name)}
      alt={image.description}
      className={index === shown ? 'screen' : 'screen is-hidden'}
      loading="lazy"
    />
  ));
}
