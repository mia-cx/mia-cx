import { sveltekit } from '@sveltejs/kit/vite';
import { withSvartzHost } from '@svartz/vite/host';
import { imageSizeFromFile } from 'image-size/fromFile';
import Icons from 'unplugin-icons/vite';
import type { Plugin } from 'vite';
import { defineConfig } from 'vitest/config';

/** `import size from './picture.webp?size'` gives the image's `{ width, height }` in pixels. */
const imageSizes: Plugin = {
    name: 'image-sizes',
    enforce: 'pre',
    async load(id) {
        if (!id.endsWith('?size')) return;
        const { width, height } = await imageSizeFromFile(id.slice(0, -'?size'.length));
        return `export default ${JSON.stringify({ width, height })}`;
    },
};

// `svartz dev` and `svartz build` supply the vault modules and rebuild them when a note changes.
export default withSvartzHost(
    defineConfig({
        // Icons compile to inline SVG at build time, so nothing is fetched at runtime.
        plugins: [sveltekit(), Icons({ compiler: 'svelte' }), imageSizes],
        // The field ships as source; SvelteKit must compile it for SSR and prerendering too.
        ssr: { noExternal: ['@mia-cx/atmosphere', '@mia-cx/print', '@mia-cx/ui'] },
        test: { include: ['src/**/*.test.ts'] },
    }),
);
