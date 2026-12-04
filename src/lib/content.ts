import { getCollection } from 'astro:content';

export async function getPublishedPosts() {
	const posts = await getCollection('blog', ({ data }) => import.meta.env.DEV || !data.draft);
	return posts.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export async function getWorks() {
	const works = await getCollection('works');
	return works.sort((a, b) => b.data.publishedAt.valueOf() - a.data.publishedAt.valueOf());
}

export function getReadingTime(body: string) {
	const codeBlocks = [...body.matchAll(/```[\w-]*\n([\s\S]*?)```/g)].map((match) => match[1]);
	const prose = body.replace(/```[\w-]*\n[\s\S]*?```/g, '').replace(/\s/g, '');
	const codeWords = codeBlocks.join(' ').trim().split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(prose.length / 500 + codeWords / 120));
}
