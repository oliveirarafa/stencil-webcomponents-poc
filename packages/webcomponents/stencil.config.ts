import { resolve } from 'path'

import purgecss from '@fullhuman/postcss-purgecss'
import { angularOutputTarget } from '@stencil/angular-output-target'
import { Config } from '@stencil/core'
import { reactOutputTarget } from '@stencil/react-output-target'
import { sass } from '@stencil/sass'
import { vueOutputTarget } from '@stencil/vue-output-target'
import { postcss } from '@stencil-community/postcss'
import autoprefixer from 'autoprefixer'
import cssnano from 'cssnano'
import purgeReplace from 'postcss-replace'

import { generateMarkdown } from './custom-docs/output-docs'
import { angularValueAccessorBindings, vueComponentModels } from './src/value-accessors'

const componentCorePackage = `@govbr-ds/webcomponents`
const customElementsDir = 'dist/components'
const namespace = 'webcomponents'
const resolvePath = (path: string) => resolve(__dirname, path).replace(/\\/g, '/')

const purge = purgecss({
  content: ['../../packages/webcomponents/src/**/*.tsx', '../../packages/webcomponents/src/**/*.scss'],
  safelist: {
    deep: [/^deep-/],
    greedy: [/^greedy-/],
    standard: [':host', /^br-/, /^bg-/],
  },
  defaultExtractor: (content) => content.match(/[A-Za-z0-9-_:/]+/g) || [],
})

export const config: Config = {
  namespace,
  buildDist: true,
  buildEs5: 'prod',
  enableCache: true,
  preamble: 'Construído com @govbr-ds/webcomponents',
  sourceMap: true,
  taskQueue: 'async',
  watchIgnoredRegex: /.*\.(e2e\.ts|spec\.tsx)$/g,
  extras: {
    /**
     * Details: https://stenciljs.com/docs/config-extras
     */
    enableImportInjection: true,
    experimentalScopedSlotChanges: true,
    experimentalSlotFixes: true,
  },
  outputTargets: [
    {
      type: 'dist',
      copy: [{ src: '../README.md', warn: true }],
    },
    {
      type: 'dist-custom-elements',
      customElementsExportBehavior: 'single-export-module',
      dir: customElementsDir,
      externalRuntime: false,
      generateTypeDeclarations: true,
      minify: true,
    },
    {
      type: 'docs-custom',
      generator: generateMarkdown,
    },
    {
      type: 'docs-vscode',
      file: 'vscode-data.json',
    },
    {
      // https://stenciljs.com/docs/hydrate-app
      type: 'dist-hydrate-script',
      dir: 'dist/hydrate',
    },
    {
      type: 'www',
      serviceWorker: null,
      copy: [
        {
          src: '../../../node_modules/@govbr-ds/core/dist/core.min.css',
          dest: 'assets/core.min.css',
          warn: true,
        },
        {
          src: '../../../apps/site/docs/stencil-generated-docs',
          dest: 'assets/stencil-generated-docs',
          warn: false,
        },
        {
          src: 'pages',
          warn: true,
          keepDirStructure: true,
        },
        {
          src: 'assets',
          warn: true,
          keepDirStructure: true,
        },
      ],
    },
    angularOutputTarget({
      /* --------------------------- Angular output target -------------------------- */
      componentCorePackage,
      customElementsDir,
      directivesArrayFile: resolvePath('../angular/src/stencil-generated/index.ts'),
      directivesProxyFile: resolvePath('../angular/src/stencil-generated/components.ts'),
      inlineProperties: true,
      outputType: 'component', // Gera muitos wrappers de componentes vinculados a um único módulo Angular (abordagem lazy/hydrated)
      valueAccessorConfigs: angularValueAccessorBindings,
    }),
    angularOutputTarget({
      /* -------------------- Angular Standalone output target -------------------- */
      componentCorePackage,
      customElementsDir,
      directivesArrayFile: resolvePath('../angular/standalone/src/stencil-generated/index.ts'),
      directivesProxyFile: resolvePath('../angular/standalone/src/stencil-generated/components.ts'),
      outputType: 'standalone', // Gere um componente com a flag standalone definida como true.
      valueAccessorConfigs: angularValueAccessorBindings,
    }),
    reactOutputTarget({
      /* --------------------------- React output target -------------------------- */
      customElementsDir,
      outDir: resolvePath('../react/src/stencil-generated'),
    }),
    reactOutputTarget({
      /* ------------------------- React SSR output target ------------------------ */
      customElementsDir,
      hydrateModule: '@govbr-ds/webcomponents/dist/hydrate',
      outDir: resolvePath('../react/ssr/stencil-generated'),
    }),
    vueOutputTarget({
      /* ---------------------------- Vue output target --------------------------- */
      componentCorePackage,
      componentModels: vueComponentModels,
      customElementsDir,
      hydrateModule: '@govbr-ds/webcomponents/dist/hydrate',
      includeDefineCustomElements: false,
      includeImportCustomElements: true,
      includePolyfills: false,
      proxiesFile: resolvePath('../vue/src/stencil-generated/components.ts'),
    }),
  ],
  devServer: {
    openBrowser: false,
    port: 3333,
    reloadStrategy: 'pageReload',
  },
  plugins: [
    sass({
      includePaths: [resolvePath('../../node_modules')],
      injectGlobalPaths: [
        resolvePath(`../../node_modules/@govbr-ds/core/src/partial/scss/base`),
        resolvePath(`../../node_modules/@govbr-ds/core/src/partial/scss/utilities`),
      ],
      outputStyle: 'compressed',
      sourceMap: true,
      sourceMapContents: true,
      sourceMapEmbed: true,
      silenceDeprecations: ['import', 'mixed-decls', 'global-builtin', 'color-functions'],
    }),
    postcss({
      plugins: [
        autoprefixer(),
        // O Shadow DOM não respeita o estilo de 'html' e 'body', então substituímos por ':host'
        purgeReplace({ pattern: 'html', data: { replaceAll: ':host' } }),
        // Purge e cssnano se for build de produção
        ...(!process.argv.includes('--dev') ? [purge, cssnano()] : []),
      ],
    }),
  ],
  testing: {
    /**
     * O GitLab CI não permite sandbox, portanto estes parâmetros devem ser passados para o Chrome Headless
     * antes que ele possa executar seus testes
     */
    browserArgs: ['--no-sandbox', '--disable-setuid-sandbox'],
  },
}
