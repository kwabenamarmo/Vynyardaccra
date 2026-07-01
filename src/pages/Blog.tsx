import { useState } from "react";
import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { blogPosts, blogCategories } from "@/data/blogPosts";
import blogHero from "@/assets/blog-hero.webp";
import SEO from "@/components/SEO";

const Blog = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredPosts = activeCategory === "All"
    ? blogPosts
    : blogPosts.filter(post => post.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title="Journal | The Vynyard, Accra"
        description="News, guides, and stories from The Vynyard, Accra — insights on residential luxury living in Ghana's capital."
        path="/blog"
      />
      <Header />

      {/* Hero */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={blogHero} alt="Luxury lifestyle at The Vynyard" className="w-full h-full object-cover grayscale" />
          <div className="absolute inset-0 bg-secondary/75" />
        </div>
        <div className="container mx-auto px-6 lg:px-12 text-center relative z-10">
          <ScrollReveal>
            <p className="text-accent text-xs tracking-[0.3em] uppercase mb-4 font-medium">
              Blog
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white mb-6">
              Stories & Insights
            </h1>
            <p className="text-white/60 max-w-2xl mx-auto text-lg font-light leading-relaxed">
              Discover the best of Accra, Ghana, and luxury living through our curated collection of travel guides, cultural insights, and insider tips.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-border sticky top-[60px] bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="flex gap-2 overflow-x-auto py-4 scrollbar-hide">
            {blogCategories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs tracking-wider uppercase whitespace-nowrap rounded-sm transition-all duration-300 font-medium ${
                  activeCategory === category
                    ? "bg-accent text-accent-foreground"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.map((post, index) => (
              <ScrollReveal key={post.slug} delay={index % 3 * 0.1}>
                <Link
                  to={`/blog/${post.slug}`}
                  className="group block"
                >
                  <article className="h-full">
                    <div className="relative overflow-hidden rounded-sm mb-5 aspect-[16/10]">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      <span className="absolute top-4 left-4 bg-accent/90 text-accent-foreground text-[10px] tracking-wider uppercase px-3 py-1 rounded-sm font-medium">
                        {post.category}
                      </span>
                    </div>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <time>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </div>
                      <h2 className="text-lg font-serif leading-snug group-hover:text-accent transition-colors duration-300 line-clamp-2">
                        {post.title}
                      </h2>
                      <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3 font-light">
                        {post.excerpt}
                      </p>
                      <span className="inline-flex items-center text-xs tracking-wider uppercase text-accent font-medium group-hover:gap-2 gap-1 transition-all duration-300">
                        Read More
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </span>
                    </div>
                  </article>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg">No posts found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Blog;
