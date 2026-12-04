import { SITE_URL } from '../consts';

export function withBase(path: string) {
	const basePath = import.meta.env.BASE_URL.replace(/\/?$/, '/');
	return `${basePath}${path.replace(/^\/+/, '')}`;
}

export function absoluteSiteUrl(path: string) {
	return new URL(withBase(path), SITE_URL).href;
}
