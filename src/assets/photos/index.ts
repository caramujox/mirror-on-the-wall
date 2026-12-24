import type { ImageMetadata } from 'astro';

/**
 * Espaços de foto do site. Para trocar um bloco cinza pela foto real,
 * basta salvar o arquivo nesta pasta com o nome do espaço (ex.: home-portrait.jpg).
 * Formatos aceitos: jpg, jpeg, png, webp, avif.
 */
export type PhotoSlot = 'home-portrait' | 'personal-wide' | 'personal-left' | 'personal-right';

const files = import.meta.glob<{ default: ImageMetadata }>('./*.{jpg,jpeg,png,webp,avif}', { eager: true });

export function photo(slot: PhotoSlot | string): ImageMetadata | undefined {
  const match = Object.entries(files).find(([path]) => path.replace(/^\.\//, '').replace(/\.[^.]+$/, '') === slot);
  return match?.[1].default;
}
