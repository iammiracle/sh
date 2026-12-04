/**
 * ImageKit serves resized variants by appending a transformation such as
 * `/tr:w-40,h-40` to the delivery URL. Uploads stored locally (no ImageKit
 * configured) are served as-is, so only append the transformation when the
 * URL is an ImageKit delivery URL.
 */
export const imagekitTransform = (url: string, transform: string) =>
  url.includes('ik.imagekit.io') ? `${url}/${transform}` : url
