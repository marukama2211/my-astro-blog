import { getPublishedPosts } from '../lib/content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';

export async function GET(context) {
	const posts = await getPublishedPosts();
	return rss({
		title: `${SITE_TITLE} Journal`,
		description: SITE_DESCRIPTION,
		site: context.site,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: `/blog/${post.id}/`,
			categories: [post.data.category, ...post.data.tags],
		})),
	});
}
