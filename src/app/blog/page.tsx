import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/shared";
import { BlogCard } from "@/components/blog";
import { getAllBlogs, getFeaturedBlogs } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "ViHi Blog — beauty, wellness, and at-home services. Tips, trends, and stories from trusted beauty pros.",
};

export default function BlogPage() {
  const featuredBlogs = getFeaturedBlogs();
  const allBlogs = getAllBlogs();
  const regularBlogs = allBlogs.filter((blog) => !blog.featured);

  return (
    <>
      <Section className="bg-muted/30 pt-24 pb-10 md:pt-28 md:pb-12 lg:pt-32 lg:pb-14" padding="none">
        <SectionHeader
          subtitle="Blog"
          title="Beauty, Wellness & At-Home Services"
          description="Tips, trends, and stories from trusted beauty and wellness pros on ViHi."
          className="mb-0"
        />
      </Section>

      <Section className="pt-10 pb-16 md:pt-12 md:pb-20 lg:pt-14 lg:pb-24" padding="none">
        {/* Featured Posts */}
        {featuredBlogs.length > 0 && (
          <div className="mb-12 md:mb-14">
            <h2 className="text-2xl font-bold mb-6">Featured Posts</h2>
            <div className="grid gap-6 md:grid-cols-2">
              {featuredBlogs.map((blog) => (
                <BlogCard key={blog.slug} blog={blog} featured />
              ))}
            </div>
          </div>
        )}

        {/* All Posts */}
        <div>
          <h2 className="text-2xl font-bold mb-6">All Posts</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {regularBlogs.map((blog) => (
              <BlogCard key={blog.slug} blog={blog} />
            ))}
          </div>
        </div>

        {/* Empty State */}
        {allBlogs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No blog posts yet. Check back soon!</p>
          </div>
        )}
      </Section>
    </>
  );
}
