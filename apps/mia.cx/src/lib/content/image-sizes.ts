/** Every image in the vault, by its path from this file. Svartz's index lists them without their sizes. */
const VAULT = '../../../../../vaults';
const files = import.meta.glob<{ width: number; height: number }>(
    '../../../../../vaults/**/*.{webp,avif,png,jpg,jpeg,gif,svg}',
    { eager: true, query: '?size', import: 'default' },
);

/** A vault path as Svartz writes it in a URL. */
const urlOf = (path: string) => path.split('/').map(encodeURIComponent).join('/');

/** The width and height of each vault image, by its URL on the site, such as `/work/map.webp`. */
export const imageSizes = new Map(Object.entries(files).map(([path, size]) => [urlOf(path.slice(VAULT.length)), size]));
