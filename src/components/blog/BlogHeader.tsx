import Image from "next/image";
import { Calendar, Clock, ArrowLeft, Tag } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";
import { Badge } from "@/components/shared";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/animations";
import type { BlogPost } from "@/types/blog";

interface BlogHeaderProps {
  blog: BlogPost;
}

export function BlogHeader({ blog }: BlogHeaderProps) {
  const formattedDate = format(new Date(blog.date), "MMMM dd, yyyy");

  return (
    <div className="from-muted/50 to-background relative bg-gradient-to-b">
      <div className="container mx-auto max-w-5xl px-4">
        {/* Back Button - FIXED SPACING */}
        <div className="pt-24 pb-4">
          {" "}
          {/* Changed from pt-8 to pt-24 */}
          <FadeIn delay={0.1}>
            <Link href="/blog">
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 transition-all duration-300 hover:gap-3"
              >
                <ArrowLeft className="h-4 w-4" />
                Back to Blog
              </Button>
            </Link>
          </FadeIn>
        </div>

        {/* Header Content */}
        <div className="py-12">
          {/* Category Badge */}
          <FadeIn delay={0.2}>
            <Badge variant="default" className="mb-6">
              {blog.category}
            </Badge>
          </FadeIn>

          {/* Title */}
          <FadeIn delay={0.3}>
            <h1 className="mb-6 text-4xl leading-tight font-bold tracking-tight text-balance md:text-5xl lg:text-6xl">
              {blog.title}
            </h1>
          </FadeIn>

          {/* Description */}
          <FadeIn delay={0.4}>
            <p className="text-muted-foreground mb-10 max-w-3xl text-xl leading-relaxed text-balance md:text-2xl">
              {blog.description}
            </p>
          </FadeIn>

          {/* Author & Meta Info */}
          <FadeIn delay={0.5}>
            <div className="text-muted-foreground mb-8 flex flex-wrap items-center gap-6 text-sm md:text-base">
              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="from-vihi-500 to-vihi-600 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br text-lg font-bold text-white shadow-lg">
                  {blog.author.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="text-foreground text-base font-semibold">
                    {blog.author}
                  </span>
                  <span className="text-muted-foreground text-sm">
                    {blog.authorRole}
                  </span>
                </div>
              </div>

              {/* Divider */}
              <div className="bg-border hidden h-8 w-px sm:block" />

              {/* Date */}
              <div className="flex items-center gap-2">
                <Calendar className="text-primary h-5 w-5" />
                <time dateTime={blog.date} className="text-foreground">
                  {formattedDate}
                </time>
              </div>

              {/* Reading Time */}
              <div className="flex items-center gap-2">
                <Clock className="text-primary h-5 w-5" />
                <span className="text-foreground">{blog.readingTime}</span>
              </div>
            </div>
          </FadeIn>

          {/* Tags */}
          {blog.tags.length > 0 && (
            <FadeIn delay={0.6}>
              <div className="mb-12 flex flex-wrap items-center gap-2">
                <Tag className="text-muted-foreground h-4 w-4" />
                {blog.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="font-normal">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </FadeIn>
          )}
        </div>

        {/* Featured Image */}
        <FadeIn delay={0.7}>
          <div className="group border-border bg-muted relative mb-16 aspect-[2/1] w-full overflow-hidden rounded-3xl border-2 shadow-2xl">
            <Image
              src={blog.image}
              alt={blog.title}
              fill
              className="object-cover grayscale transition duration-700 ease-out group-hover:scale-[1.02] group-hover:grayscale-0"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
            />
            {/* Gradient Overlay */}
            <div className="from-background/20 absolute inset-0 bg-gradient-to-t to-transparent" />
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
