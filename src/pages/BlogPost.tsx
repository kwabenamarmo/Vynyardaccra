import { useParams, Link, Navigate } from "react-router-dom";
import Header from "@/components/Header";
import SEO from "@/components/SEO";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { blogPosts } from "@/data/blogPosts";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown from "react-markdown";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  // Get related posts (same category, excluding current)
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={`${post.title} | The Vynyard, Accra`}
        description={post.excerpt}
        path={`/blog/${post.slug}`}
        image={post.image}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: `https://thevynyardaccra.com${post.image}`,
          author: { "@type": "Organization", name: "The Vynyard, Accra" },
        }}
      />
      <Header />

      {/* Hero Image */}
      <section className="relative h-[50vh] md:h-[60vh] overflow-hidden">
        <img
          src={post.image}
          alt={post.title}
          className="w-full h-full object-cover grayscale"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-12 lg:p-16">
          <div className="container mx-auto max-w-4xl">
            <span className="inline-block bg-accent/90 text-accent-foreground text-[10px] tracking-wider uppercase px-3 py-1 rounded-sm font-medium mb-4">
              {post.category}
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-4">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-white/60 text-sm">
              <time>{new Date(post.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</time>
              <span>·</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Back Link */}
      <div className="container mx-auto max-w-4xl px-6 lg:px-12 pt-8">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Journal
        </Link>
      </div>

      {/* Content */}
      <article className="container mx-auto max-w-4xl px-6 lg:px-12 py-12 md:py-16">
        <div className="prose prose-lg max-w-none dark:prose-invert prose-headings:font-serif prose-headings:font-normal prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-p:text-muted-foreground prose-p:leading-relaxed prose-p:font-light prose-strong:text-foreground prose-a:text-accent prose-a:no-underline hover:prose-a:underline">
          {post.content.map((block, index) => (
            <ScrollReveal key={index} delay={index * 0.05}>
              <ReactMarkdown>{block}</ReactMarkdown>
            </ScrollReveal>
          ))}
        </div>
      </article>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-border py-16 md:py-24">
          <div className="container mx-auto px-6 lg:px-12">
            <ScrollReveal>
              <p className="text-accent text-xs tracking-[0.3em] uppercase mb-3 font-medium text-center">
                Continue Reading
              </p>
              <h2 className="text-3xl font-serif text-center mb-12">
                Related Stories
              </h2>
            </ScrollReveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {relatedPosts.map((related, index) => (
                <ScrollReveal key={related.slug} delay={index * 0.1}>
                  <Link
                    to={`/blog/${related.slug}`}
                    className="group block"
                  >
                    <div className="relative overflow-hidden rounded-sm mb-4 aspect-[16/10]">
                      <img
                        src={related.image}
                        alt={related.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <time>{new Date(related.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</time>
                      <span>·</span>
                      <span>{related.readTime}</span>
                    </div>
                    <h3 className="font-serif text-base leading-snug group-hover:text-accent transition-colors line-clamp-2">
                      {related.title}
                    </h3>
                  </Link>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
};

export default BlogPost;
