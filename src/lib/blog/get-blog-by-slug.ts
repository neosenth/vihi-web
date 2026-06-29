import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogPost, BlogFrontmatter } from "@/types/blog";

const blogsDirectory = path.join(process.cwd(), "content/blog");

/**
 * Get a single blog post by slug
 */
export function getBlogBySlug(slug: string): BlogPost | null {
  try {
    const fullPath = path.join(blogsDirectory, `${slug}.md`);

    // Check if file exists
    if (!fs.existsSync(fullPath)) {
      console.warn(`Blog not found: ${slug}`);
      return null;
    }

    // Read file contents
    const fileContents = fs.readFileSync(fullPath, "utf8");

    // Parse frontmatter and content
    const { data, content } = matter(fileContents);
    const frontmatter = data as BlogFrontmatter;

    // Calculate reading time
    const stats = readingTime(content);

    // Return blog post object
    return {
      slug,
      title: frontmatter.title,
      description: frontmatter.description,
      author: frontmatter.author,
      authorRole: frontmatter.authorRole,
      date: frontmatter.date,
      image: frontmatter.image,
      category: frontmatter.category,
      tags: frontmatter.tags,
      featured: frontmatter.featured,
      content,
      readingTime: stats.text,
    };
  } catch (error) {
    console.error(`Error reading blog: ${slug}`, error);
    return null;
  }
}

/**
 * Get all blog slugs (for static generation)
 */
export function getAllBlogSlugs(): string[] {
  if (!fs.existsSync(blogsDirectory)) {
    return [];
  }

  const fileNames = fs.readdirSync(blogsDirectory);
  return fileNames
    .filter((fileName) => fileName.endsWith(".md") && !fileName.startsWith("_"))
    .map((fileName) => fileName.replace(/\.md$/, ""));
}