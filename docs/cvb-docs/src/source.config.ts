import { remarkImage } from 'fumadocs-core/mdx-plugins';
import { metaSchema, pageSchema } from 'fumadocs-core/source/schema';
import { remarkInstall } from 'fumadocs-docgen';
import { defineConfig, defineDocs, type DocsCollection } from 'fumadocs-mdx/config';
import lastModified from 'fumadocs-mdx/plugins/last-modified';

// You can customise Zod schemas for frontmatter and `meta.json` here
// see https://fumadocs.dev/docs/mdx/collections
export const docs: DocsCollection<typeof pageSchema, typeof metaSchema> = defineDocs({
  dir: 'content/docs',
  docs: {
    schema: pageSchema,
    postprocess: {
      includeProcessedMarkdown: true,
    },
  },
  meta: {
    schema: metaSchema,
  },
});

const remarkInstallOptions = {
  persist: {
    id: 'package-manager',
  },
};

export default defineConfig({
  plugins: [lastModified()],
  mdxOptions: {
    remarkPlugins: [[remarkInstall, remarkInstallOptions], remarkImage],
  },
});
