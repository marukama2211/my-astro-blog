import { getPostSearchIndex } from '../lib/search';

export async function GET() {
	const searchIndex = await getPostSearchIndex();
	return new Response(JSON.stringify(searchIndex), {
		headers: { 'Content-Type': 'application/json; charset=utf-8' },
	});
}
