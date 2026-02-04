import { imageUrl } from "@/redux/api/baseApi";

export const getImageUrl = (src: string | undefined | null): string => {
  // Handle empty, undefined, or null values
  if (!src || src.trim() === "") {
    return "https://placehold.co/600x400/e2e8f0/64748b?text=No+Image";
  }

  // If already a full URL, return as-is
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }

  // Ensure proper path formatting
  const basePath = imageUrl.endsWith("/") ? imageUrl.slice(0, -1) : imageUrl;
  const imagePath = src.startsWith("/") ? src : `/${src}`;

  return `${basePath}${imagePath}`;
};
