import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { useParams } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import { fetchPostBySlug } from "../lib/wordpress";
import ReviewsAndMap from "../components/ReviewsAndMap";
import "../styles/wordpress-content.css";
import { Heart, Award, Target } from "lucide-react";

interface WordPressPost {
  title: {
    rendered: string;
  };
  content: {
    rendered: string;
  };
}

function useScrollAnimation(threshold = 0.3) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true);
      },
      { threshold }
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<WordPressPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const expertiseSection = useScrollAnimation(0.15);

  useEffect(() => {
    if (!slug) return;

    setLoading(true);
    setNotFound(false);

    fetchPostBySlug(slug)
      .then((data) => {
        if (!data) {
          setNotFound(true);
          setPost(null);
        } else {
          setPost(data);
        }
      })
      .catch((error) => {
        console.error("Failed to load post:", error);
        setNotFound(true);
        setPost(null);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [slug]);

  return (
    <div className="relative min-h-screen bg-white text-slate-800">
      <Navigation />

      <main className="relative">
        {loading ? (
          <div className="max-w-4xl mx-auto px-6 py-20">
            <p className="text-slate-500 text-lg">Loading…</p>
          </div>
        ) : notFound || !post ? (
          <div className="max-w-4xl mx-auto px-6 py-20">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8">
              <h1 className="text-2xl font-bold text-slate-900 mb-3">
                Post not found
              </h1>
              <p className="text-slate-600">
                The article could not be loaded.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* HERO */}
            <section className="relative w-full overflow-hidden min-h-[390px] md:min-h-[400px] lg:min-h-[430px]">
  <img
    src="/blog_head.svg"
    alt=""
    aria-hidden="true"
    className="absolute top-0 left-0 w-full h-auto pointer-events-none select-none"
  />

  <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/10 to-white/55 pointer-events-none" />

  <div className="absolute inset-x-0 bottom-10 md:bottom-12 lg:bottom-14 z-10">
    <div className="max-w-4xl mx-auto px-6">
      <h1
        className="blog-post-title text-left"
        dangerouslySetInnerHTML={{ __html: post.title.rendered }}
      />
    </div>
  </div>
</section>
            <div className="max-w-4xl mx-auto px-6">
              <article className="blog-post-shell pb-16 relative z-20">
                <div
                  className="wp-content"
                  dangerouslySetInnerHTML={{
                    __html: post.content.rendered,
                  }}
                />
              </article>
            </div>
          </>
        )}

        <section
          ref={expertiseSection.ref}
          className="relative py-28 overflow-hidden bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 w-full"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-slate-900/60" />

          <div
            className="absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
              backgroundSize: "32px 32px",
            }}
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-3 gap-0 md:divide-x md:divide-blue-700/50">
              {[
                {
                  icon: Heart,
                  title: "Stručnjaci smo za unapređenje zdravlja i njegu tijela",
                  desc: "Pružamo profesionalan pristup zdravlju i dobrobiti s fokusom na trajne rezultate",
                  num: "6000+ klijenata",
                },
                {
                  icon: Award,
                  title: "godina iskustva",
                  desc: "Iz područja masaža, sporta i estetike s dokazanim rezultatima",
                  num: "25+",
                },
                {
                  icon: Target,
                  title: "Individualan pristup",
                  desc: "Za svakog klijenta prema željama i potrebama, s motivacijom i podrškom za ostvarenje postavljenih ciljeva",
                  num: "100%",
                },
              ].map((item, i) => {
                const Icon = item.icon;

                return (
                  <div
                    key={i}
                    className={`text-center px-8 py-10 md:py-12 transition-all duration-700 ${
                      expertiseSection.isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-12"
                    }`}
                    style={{ transitionDelay: `${i * 150}ms` }}
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 mb-6 transition-all duration-500">
                      <Icon size={28} className="text-blue-400" />
                    </div>

                    <div
                      className={`text-4xl font-black bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent mb-4 transition-all duration-700 ${
                        expertiseSection.isVisible
                          ? "opacity-100 scale-100"
                          : "opacity-0 scale-50"
                      }`}
                      style={{ transitionDelay: `${i * 150 + 200}ms` }}
                    >
                      {item.num}
                    </div>

                    <h3 className="text-lg font-bold text-white mb-3">
                      {item.title}
                    </h3>

                    <p className="text-slate-400 leading-relaxed text-sm">
                      {item.desc}
                    </p>
                  </div>
                );
              })}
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
                d="M0,100 L0,0 C360,80 1080,80 1440,0 L1440,100 Z"
                fill="rgb(249 250 251)"
              />
            </svg>
          </div>
        </section>

        <ReviewsAndMap />
      </main>

      <Footer />
    </div>
  );
}