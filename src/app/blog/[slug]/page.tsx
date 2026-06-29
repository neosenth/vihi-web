import { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogHeader, BlogContent, TableOfContents, ShareButtons } from "@/components/blog";
import { getBlogBySlug, getAllBlogSlugs, markdownToHtml } from "@/lib/blog";
import { Separator } from "@/components/ui/separator";

interface BlogPostPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    return {
      title: "Blog Not Found",
    };
  }

  return {
    title: blog.title,
    description: blog.description,
    authors: [{ name: blog.author }],
    openGraph: {
      title: blog.title,
      description: blog.description,
      type: "article",
      publishedTime: blog.date,
      authors: [blog.author],
      images: [
        {
          url: blog.image,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: blog.title,
      description: blog.description,
      images: [blog.image],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const blog = getBlogBySlug(slug);

  if (!blog) {
    notFound();
  }

  const htmlContent = await markdownToHtml(blog.content);

  return (
    <div className="min-h-screen">
      {/* Blog Header */}
      <BlogHeader blog={blog} />

      {/* Blog Content */}
      <div className="bg-background">
        <div className="container max-w-7xl mx-auto px-4 py-16">
          <div className="grid grid-cols-1 xl:grid-cols-[1fr_300px] gap-16">
            {/* Main Content */}
            <div className="max-w-4xl mx-auto xl:mx-0 w-full">
              <BlogContent content={htmlContent} />

              {/* Share Section */}
              <Separator className="my-16" />
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                <div>
                  <h3 className="font-semibold text-lg mb-2">Found this helpful?</h3>
                  <p className="text-muted-foreground text-sm">Share it with your network</p>
                </div>
                <ShareButtons blog={blog} />
              </div>
            </div>

            {/* Sidebar - Table of Contents */}
            <aside className="hidden xl:block">
              <TableOfContents content={htmlContent} />
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}