// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
    site: 'https://resendecode.github.io',
    base: '/portfolio',
    i18n: {
        defaultLocale: 'fr',
        locales: ['fr', 'en'],
        routing: { prefixDefaultLocale: false },   // /portfolio/ = français, /portfolio/en/ = anglais
    },
});
