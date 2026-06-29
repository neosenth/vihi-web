import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import type { BlogPost, BlogFrontmatter } from "@/types/blog";

const blogsDirectory = path.join(process.cwd(), "content/blog");

/**
 * Get all blog posts from content/blog directory
 * Automatically scans folder and parses all .md files
 */
export function getAllBlogs(): BlogPost[] {
  // Check if directory exists
  if (!fs.existsSync(blogsDirectory)) {
    console.warn("Blog directory not found:", blogsDirectory);
    return [];
  }

  // Get all markdown files
  const fileNames = fs.readdirSync(blogsDirectory);
  const markdownFiles = fileNames.filter(
    (fileName) => fileName.endsWith(".md") && !fileName.startsWith("_")
  );

  // Parse each file
  const blogs = markdownFiles.map((fileName) => {
    // Get slug from filename (remove .md extension)
    const slug = fileName.replace(/\.md$/, "");

    // Read file contents
    const fullPath = path.join(blogsDirectory, fileName);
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
    } as BlogPost;
  });

  // Sort by date (newest first)
  return blogs.sort((a, b) => {
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

/**
 * Get only featured blog posts
 */
export function getFeaturedBlogs(): BlogPost[] {
  const allBlogs = getAllBlogs();
  return allBlogs.filter((blog) => blog.featured);
}

/**
 * Get blogs by category
 */
export function getBlogsByCategory(category: string): BlogPost[] {
  const allBlogs = getAllBlogs();
  return allBlogs.filter(
    (blog) => blog.category.toLowerCase() === category.toLowerCase()
  );
}

/**
 * Get blogs by tag
 */
export function getBlogsByTag(tag: string): BlogPost[] {
  const allBlogs = getAllBlogs();
  return allBlogs.filter((blog) =>
    blog.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
  );
}

/**
 * Get all unique categories
 */
export function getAllCategories(): string[] {
  const allBlogs = getAllBlogs();
  const categories = allBlogs.map((blog) => blog.category);
  return Array.from(new Set(categories));
}

/**
 * Get all unique tags
 */
export function getAllTags(): string[] {
  const allBlogs = getAllBlogs();
  const tags = allBlogs.flatMap((blog) => blog.tags);
  return Array.from(new Set(tags));
}