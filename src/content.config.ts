import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			publishedAt: z.coerce.date(),
			updatedAt: z.coerce.date().optional(),
			draft: z.boolean().default(false),
			category: z.string().default('記録'),
			tags: z.array(z.string()).default([]),
			featured: z.boolean().default(false),
			heroImage: z.union([image(), z.url()]).optional(),
		}),
});

const works = defineCollection({
	loader: glob({ base: './src/content/works', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			category: z.string(),
			period: z.string(),
			role: z.string(),
			stack: z.array(z.string()).default([]),
			featured: z.boolean().default(false),
			publishedAt: z.coerce.date(),
			cover: z.union([image(), z.url()]).optional(),
			demoUrl: z.url().optional(),
			repoUrl: z.url().optional(),
		}),
});

export const collections = { blog, works };
