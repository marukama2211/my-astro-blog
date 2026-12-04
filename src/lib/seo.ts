import { absoluteSiteUrl } from './urls';

export function getSocialImageUrl(image?: string) {
	const imagePath = image?.includes('/@fs/') ? '/og-default.png' : image || '/og-default.png';
	if (/^https?:\/\//.test(imagePath)) return imagePath;
	return absoluteSiteUrl(imagePath);
}
