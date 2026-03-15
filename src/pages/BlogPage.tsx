import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchPosts } from "../lib/wordpress";

type Post = {
  id: number;
  slug: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  jetpack_featured_media_url?: string;
};

export default function BlogPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  // HERO animation state (same idea as your other pages)
  const [isVisible, setIsVisible] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setIsVisible(true);
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    fetchPosts()
      .then(setPosts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <Navigation />

      {/* BLOG HERO HEADER */}
      <section className="relative overflow-hidden pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-500 via-blue-800 to-slate-700" />

        <div
          className="absolute inset-0 opacity-35"
          style={{
            backgroundImage: `url('https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(1.07) saturate(1.06) grayscale(60%)",
          }}
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/15 via-transparent to-slate-800/45" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div
            className={`transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
            }`}
          >
            <h1
              className={`text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-[1.05] transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "300ms" }}
            >
              <span className="text-white">Blog</span>
            </h1>

            <p
              className={`text-xl md:text-2xl text-slate-300 leading-relaxed mb-4 max-w-2xl transition-all duration-1000 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              Savjeti, novosti i korisne informacije iz svijeta wellnessa, fitnessa i ljepote.
            </p>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 100"
            fill="none"
            preserveAspectRatio="none"
            className="w-full h-20"
          >
            <path
              d="M0,100 L0,50 C480,100 960,0 1440,50 L1440,100 Z"
              fill="#f8fafc"
            />
          </svg>
        </div>
      </section>

      {/* BLOG LIST */}
      <main className="max-w-6xl mx-auto px-6 pt-16">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pb-24">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="h-80 rounded-2xl bg-slate-100 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pb-24">
            {posts.map((post) => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="block group">
                <article className="overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm transition duration-200 hover:shadow-2xl">
                  {/* IMAGE */}
                  {post.jetpack_featured_media_url && (
                    <div className="overflow-hidden">
                      <img
                        src={post.jetpack_featured_media_url}
                        alt={post.title.rendered}
                        className="h-48 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  )}

                  {/* CONTENT */}
                  <div className="p-6">
                    <span className="inline-block mb-3 rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
                      Fitness
                    </span>

                    <h2
  className="text-lg font-bold mb-6"
  dangerouslySetInnerHTML={{ __html: post.title.rendered }}
/>

                    <div
                      className="prose prose-sm text-slate-600 line-clamp-3"
                      dangerouslySetInnerHTML={{ __html: post.excerpt.rendered }}
                    />

                    <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
                      <span>EsteFit</span>
                      <span className="font-medium text-blue-600">Pročitaj više →</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </>
  );
}
