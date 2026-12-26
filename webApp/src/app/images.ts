const files = import.meta.glob<string>('../images/*.webp', { eager: true, import: 'default' });

/** The address of an image that the Kotlin texts name. */
export function imageUrl(name: string): string {
  const url = files[`../images/${name}.webp`];
  if (!url) throw new Error(`There is no image ${name}.webp`);
  return url;
}
