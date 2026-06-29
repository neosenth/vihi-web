import { marked } from "marked";
import type { Tokens } from "marked";
import hljs from "highlight.js";

// Configure marked with custom renderer for syntax highlighting (marked v17+)
marked.use({
  gfm: true,
  breaks: false,
  renderer: {
    code({ text, lang }: Tokens.Code) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return (
            '<pre><code class="hljs language-' +
            lang +
            '">' +
            hljs.highlight(text, { language: lang }).value +
            "</code></pre>"
          );
        } catch (err) {
          console.error(err);
        }
      }
      return (
        '<pre><code>' +
        (lang ? ` class="language-${lang}"` : "") +
        ">" +
        text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;") +
        "</code></pre>"
      );
    },
  },
});

/**
 * Convert markdown content to HTML
 */
export async function markdownToHtml(markdown: string): Promise<string> {
  const html = await marked.parse(markdown);
  return html;
}