import { BASE_URL } from './axiosClient';

const apiOrigin = (() => {
  try {
    return new URL(BASE_URL).origin;
  } catch {
    return '';
  }
})();

export const PRODUCT_IMAGE_PLACEHOLDER = '/product-1.png';

export const resolveImageUrl = (value) => {
  if (typeof value !== 'string' || !value.trim()) return '';
  if (!apiOrigin) return value;

  try {
    return new URL(value.trim(), `${apiOrigin}/`).toString();
  } catch {
    return value;
  }
};
