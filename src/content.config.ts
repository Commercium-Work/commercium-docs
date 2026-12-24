import { defineCollection, z } from 'astro:content';
import { docsLoader, i18nLoader } from '@astrojs/starlight/loaders';
import { docsSchema, i18nSchema } from '@astrojs/starlight/schema';

export const collections = {
  docs: defineCollection({
    loader: docsLoader(),
    schema: docsSchema({
      extend: z.object({
        /** Section slug matching the 10-part guide structure */
        section: z
          .enum([
            'getting-started',
            'products-and-stock',
            'orders-and-returns',
            'payment-shipping-tax',
            'customers-marketing-seo',
            'storefront-design',
            'reports-permissions-system',
            'addons-pos-b2b',
            'buyer-guide',
            'troubleshooting-faq',
          ])
          .optional(),
        /** Display order within section */
        order: z.number().int().positive().optional(),
        /** YouTube reference key (e.g. yt:EP05), resolved from youtube-playlists.json */
        video: z
          .string()
          .regex(/^yt:EP\d{2}$/, 'Use format yt:EPxx')
          .optional(),
        /** Which AI chat knowledge bases receive this entry */
        kb: z.array(z.enum(['support', 'sales'])).default([]),
        /** Stable KB row ID prefixed with doc: so D1-only rows are never overwritten */
        kb_id: z
          .string()
          .regex(/^doc:[a-z0-9-]+$/, 'kb_id must start with doc: and use lowercase kebab-case')
          .optional(),
        /** Category label shown in /owner/kb and /owner/support-kb */
        kb_category: z.string().optional(),
        /** Sample customer questions in Thai */
        questions: z.array(z.string().min(2)).default([]),
        /** Comma-separated search keywords */
        keywords: z.string().optional(),
        /** Concise Thai answer sent by AI chat (with doc & video links, never full page) */
        short_answer: z.string().max(450).optional(),
        /** Add-on slug required for this feature (empty when included in every store) */
        addon: z.string().default(''),
      }),
    }),
  }),
  i18n: defineCollection({
    loader: i18nLoader(),
    schema: i18nSchema(),
  }),
};
