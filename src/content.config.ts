import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const postSchema = ({ image }: { image: any }) =>
	z.object({
		title: z.string(),
		description: z.string(),
		pubDate: z.coerce.date(),
		updatedDate: z.coerce.date().optional(),
		heroImage: image().optional(),
	});

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

const gezi = defineCollection({
	loader: glob({ base: './src/content/gezi', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

const kulturelMiras = defineCollection({
	loader: glob({ base: './src/content/kulturel-miras', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

const rehber = defineCollection({
	loader: glob({ base: './src/content/rehber', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

const okuryazarlik = defineCollection({
	loader: glob({ base: './src/content/okuryazarlik', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

const iliskiler = defineCollection({
	loader: glob({ base: './src/content/iliskiler', pattern: '**/*.{md,mdx}' }),
	schema: postSchema,
});

export const collections = {
	blog,
	gezi,
	'kulturel-miras': kulturelMiras,
	rehber,
	okuryazarlik,
	iliskiler,
};
