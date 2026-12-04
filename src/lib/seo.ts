import { SITE_URL } from '../consts';

export function getSocialImageUrl(image?: string) {
	const imagePath = image?.includes('/@fs/') ? '/og-default.png' : image || '/og-default.png';
	return new URL(imagePath, SITE_URL).href;
}
