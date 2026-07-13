/**
 * Custom next/image loader. Instead of proxying every image through this
 * server's /_next/image optimizer (whose server-side fetch to Cloudinary can
 * fail or time out), the browser loads images straight from the source.
 * Cloudinary URLs get resize/format/quality transforms injected so they are
 * still optimized per device — by Cloudinary's CDN, not by our server.
 */
export default function imageLoader({
  src,
  width,
  quality,
}: {
  src: string;
  width: number;
  quality?: number;
}): string {
  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    const q = quality ? `q_${quality}` : "q_auto";
    return src.replace("/upload/", `/upload/f_auto,${q},w_${width},c_limit/`);
  }
  // Other hosts (or local files) are served as-is.
  return src;
}
