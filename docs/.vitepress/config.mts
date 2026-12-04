import { defineConfig } from 'vitepress'
import { groups } from '../../scripts/packages.mjs'
import { productsFooter, productsNav } from '../../scripts/products.mjs'

export default defineConfig({
  title: 'Assert',
  description: 'Composable validation rules for PHP 8.3+: references between fields, negation done right, structured violations.',
  base: '/assert-docs/',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'Guide', link: '/guide/why' },
      { text: 'Rules', link: '/guide/rules' },
      { text: 'Recipes', link: '/guide/recipes' },
      { text: 'Comparison', link: '/guide/comparison' },
      { text: 'Packages', link: '/packages/' },
      productsNav('Assert'),
    ],
    sidebar: {
      '/guide/': [
        {
          text: 'Guide',
          items: [
            { text: 'Why Assert', link: '/guide/why' },
            { text: 'Getting started', link: '/guide/getting-started' },
            { text: 'Chains', link: '/guide/chains' },
            { text: 'Operands and references', link: '/guide/operands' },
            { text: 'Rules', link: '/guide/rules' },
            { text: 'Negation', link: '/guide/negation' },
            { text: 'Conditions', link: '/guide/conditions' },
            { text: 'Violations', link: '/guide/violations' },
            { text: 'Custom rules', link: '/guide/custom-rules' },
            { text: 'Compiling', link: '/guide/compiling' },
            { text: 'PHPStan', link: '/guide/phpstan' },
            { text: 'Recipes', link: '/guide/recipes' },
            { text: 'Comparison', link: '/guide/comparison' },
          ],
        },
      ],
      '/packages/': groups.map((group) => ({
        text: group.title,
        items: group.packages.map((pkg) => ({ text: pkg.name, link: `/packages/${pkg.slug}` })),
      })),
    },
    search: { provider: 'local' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/EugeneErg/Assert' }],
    editLink: {
      pattern: 'https://github.com/EugeneErg/assert-docs/edit/main/docs/:path',
    },
    footer: { message: `MIT licensed · Also: ${productsFooter('Assert')}` },
  },
})
