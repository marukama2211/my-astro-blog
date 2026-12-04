import { getPublishedPosts } from '../lib/content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE } from '../consts';
import { withBase } from '../lib/urls';

export async function GET(context) {
	const posts = await getPublishedPosts();
	return rss({
		title: `${SITE_TITLE} Journal`,
		description: SITE_DESCRIPTION,
		site: new URL(withBase('/'), context.site).href,
		items: posts.map((post) => ({
			title: post.data.title,
			description: post.data.description,
			pubDate: post.data.publishedAt,
			link: withBase(`/blog/${post.id}/`),
			categories: [post.data.category, ...post.data.tags],
		})),
	});
}
