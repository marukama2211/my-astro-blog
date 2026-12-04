import { getPublishedPosts } from './content';

export async function getPostSearchIndex() {
	const posts = await getPublishedPosts();
	return posts.map((post) => {
		const cover = post.data.heroImage;
		const body = post.body ?? '';
		return {
			slug: post.id,
			title: post.data.title,
			description: post.data.description,
			category: post.data.category,
			tags: post.data.tags,
			publishedAt: post.data.publishedAt.toISOString(),
			cover: typeof cover === 'string' ? cover : cover?.src,
			headings: body
				.split('\n')
				.filter((line) => /^#{1,6}\s/.test(line))
				.map((line) => line.replace(/^#{1,6}\s+/, '').replace(/\s+#+$/, '')),
			text: body
				.replace(/```[\s\S]*?```/g, ' ')
				.replace(/!\[([^\]]*)\]\([^)]+\)/g, '$1')
				.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
				.replace(/<[^>]*>/g, ' ')
				.replace(/[`*_>#|~]/g, ' ')
				.replace(/\s+/g, ' ')
				.trim(),
		};
	});
}
