export const WP_BASE =
  "https://public-api.wordpress.com/wp/v2/sites/estetest1.wordpress.com";

export async function fetchPosts() {
  const res = await fetch(`${WP_BASE}/posts?order=desc`);

  if (!res.ok) {
    throw new Error("Failed to fetch posts");
  }

  return res.json();
}

export async function fetchPostBySlug(slug: string) {
  const res = await fetch(`${WP_BASE}/posts?slug=${encodeURIComponent(slug)}`);

  if (!res.ok) {
    throw new Error("Failed to fetch post");
  }

  const data = await res.json();
  return data[0] || null;
}