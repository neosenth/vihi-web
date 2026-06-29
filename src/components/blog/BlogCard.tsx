import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, User } from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/shared";
import type { BlogPost } from "@/types/blog";
import { format } from "date-fns";

interface BlogCardProps {
  blog: BlogPost;
  featured?: boolean;
  className?: string;
}

export function BlogCard({ blog, featured = false, className }: BlogCardProps) {
  const formattedDate = format(new Date(blog.date), "MMM dd, yyyy");

  return (
    <Link
      href={`/blog/${blog.slug}`}
      className={cn(
        "group block overflow-hidden rounded-xl border bg-card transition-all hover:shadow-lg",
        featured && "md:col-span-2 md:row-span-2",
        className
      )}
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <Image
          src={blog.image}
          alt={blog.title}
          fill
          className="object-cover grayscale transition duration-500 ease-out group-hover:scale-105 group-hover:grayscale-0"
          sizes={featured ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
        />
        {blog.featured && (
          <div className="absolute top-4 left-4">
            <Badge variant="default" className="bg-primary text-primary-foreground">
              Featured
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {/* Category */}
        <Badge variant="outline" className="mb-3">
          {blog.category}
        </Badge>

        {/* Title */}
        <h3
          className={cn(
            "font-bold tracking-tight line-clamp-2 group-hover:text-primary transition-colors",
            featured ? "text-2xl mb-3" : "text-xl mb-2"
          )}
        >
          {blog.title}
        </h3>

        {/* Description */}
        <p
          className={cn(
            "text-muted-foreground line-clamp-2",
            featured ? "text-base mb-4" : "text-sm mb-3"
          )}
        >
          {blog.description}
        </p>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <User className="h-4 w-4" />
            <span>{blog.author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="h-4 w-4" />
            <time dateTime={blog.date}>{formattedDate}</time>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-4 w-4" />
            <span>{blog.readingTime}</span>
          </div>
        </div>

        {/* Tags (only on featured) */}
        {featured && blog.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-4">
            {blog.tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant="secondary" size="sm">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
